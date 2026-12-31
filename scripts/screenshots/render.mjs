// Renders the app screenshots of the docs. See README.md in this folder.
import { spawn, execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { chromium } from 'playwright';
import sharp from 'sharp';
import { demoData, stubApi } from './api.mjs';
import { PUBLISHED, UNSUPPORTED } from './languages.mjs';
import { PURPLE, shots } from './shots.mjs';

const here = import.meta.dirname;
const docs = resolve(here, '../..');
const { values: args } = parseArgs({ options: {
	app: { type: 'string', default: process.env.QUIZWITZ_SOCIAL || resolve(docs, '../quizwitz-social') },
	lang: { type: 'string' },
	shot: { type: 'string' },
	port: { type: 'string', default: '4299' },
	jobs: { type: 'string', default: '5' },
} });

const appDir = resolve(args.app);
if (!existsSync(join(appDir, 'src/assets/i18n/original.json'))) {
	console.error(`No quizwitz-social checkout in ${appDir}. Pass it with --app <folder>.`);
	process.exit(1);
}
const langs = !args.lang ? PUBLISHED : args.lang === 'all' ? [...PUBLISHED, ...UNSUPPORTED] : args.lang.split(',');
const unknown = langs.filter((lang) => !PUBLISHED.includes(lang) && !UNSUPPORTED.includes(lang));
const selected = shots.filter(({ file }) => !args.shot || args.shot.split(',').some((part) => file.includes(part)));
if (unknown.length || !selected.length) {
	console.error(unknown.length ? `Unknown language: ${unknown}` : `No screenshot matches ${args.shot}`);
	process.exit(1);
}
const base = `http://localhost:${args.port}`;

/** English goes to assets/, a translation next to its pages, an unpublished language to out/. */
function target(lang, file) {
	if (lang === 'en') return join(docs, 'assets/images', file);
	if (PUBLISHED.includes(lang)) return join(docs, 'i18n', lang, 'assets/images', file);
	return join(here, 'out', lang, file);
}

/** Letters outside the web font come from the computer, and are empty boxes without one. */
function checkFonts() {
	for (const lang of langs.filter((l) => ['hi', 'ko'].includes(l))) {
		let fonts;
		try { fonts = execFileSync('fc-list', [`:lang=${lang}`, 'family'], { encoding: 'utf8' }); } catch { return; }
		if (!fonts.trim()) throw new Error(`No font for "${lang}" on this computer. Install the Noto fonts first.`);
	}
}

const reachable = async () => { try { return (await fetch(base)).ok; } catch { return false; } };

async function startApp() {
	if (await reachable()) { console.log(`Using the app that already runs on ${base}`); return () => {}; }
	console.log(`Starting the app from ${appDir} ...`);
	const server = spawn('npx', ['ng', 'serve', 'quizwitz', '--configuration=local', '--port', args.port], { cwd: appDir, detached: true, stdio: ['ignore', 'pipe', 'pipe'] });
	let log = '';
	for (const stream of [server.stdout, server.stderr]) stream.on('data', (chunk) => { log = (log + chunk).slice(-4000); });
	const stop = () => { try { process.kill(-server.pid); } catch { /* already gone */ } };
	process.on('exit', stop);
	for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => process.exit(1));
	for (let i = 0; i < 300; i++) {
		if (server.exitCode !== null) break;
		if (await reachable()) return stop;
		await new Promise((done) => setTimeout(done, 1000));
	}
	throw new Error(`The app did not start:\n${log}`);
}

/** Outline and arrow, drawn on top of the page so that they always follow the element. */
async function annotate(page, shot) {
	const draw = async (locator, kind) => {
		const box = await locator.boundingBox();
		await page.evaluate(({ box: b, kind: k, color, px, inside }) => {
			const el = document.createElement('div');
			if (k === 'outline') {
				const gap = inside ? -8 * px : 8 * px;
				el.style.cssText = `position:fixed;box-sizing:border-box;left:${b.x - gap}px;top:${b.y - gap}px;width:${b.width + 2 * gap}px;height:${b.height + 2 * gap}px;border:${6 * px}px solid ${color};border-radius:${14 * px}px`;
			} else {
				el.style.cssText = `position:fixed;left:${b.x - 96}px;top:${b.y + b.height / 2 - 16}px;width:88px;height:32px`;
				el.innerHTML = '<svg viewBox="0 0 88 32" width="88" height="32" fill="none" stroke="#f00" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16H82M66 4 83 16 66 28"/></svg>';
			}
			el.style.zIndex = '2147483647';
			el.style.pointerEvents = 'none';
			// Menus and dialogs are in the browser's top layer, so this must be too.
			el.setAttribute('popover', 'manual');
			el.style.margin = '0'; el.style.padding = '0'; el.style.background = 'none'; el.style.overflow = 'visible';
			if (k !== 'outline') el.style.border = '0';
			document.body.append(el);
			el.showPopover();
		}, { box, kind, color: shot.color ?? PURPLE, px: 1 / shot.scale, inside: Boolean(shot.inside) });
	};
	if (shot.highlight) await draw(shot.highlight(page), 'outline');
	if (shot.arrow) await draw(shot.arrow(page), 'arrow');
}

/** Visible texts that the app can translate, but that are still in English. */
async function englishTexts(page, lang) {
	if (lang === 'en') return [];
	const texts = JSON.parse(readFileSync(join(appDir, 'src/assets/i18n', `${lang}.json`)));
	const lower = (text) => text.trim().toLowerCase();
	const translated = new Set(Object.values(texts).map(lower));
	const english = new Set(Object.keys(texts).map(lower).filter((text) => !translated.has(text)));
	english.delete(lang); // the language code on the page
	const visible = await page.evaluate(() => {
		const found = [];
		const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
		while (walker.nextNode()) {
			const parent = walker.currentNode.parentElement;
			// The name of an icon is text too.
			if (walker.currentNode.data.trim() && parent.getClientRects().length && !parent.closest('mat-icon, script, style')) found.push(walker.currentNode.data.trim());
		}
		return found;
	});
	return [...new Set(visible.filter((text) => english.has(lower(text))))];
}

async function render(browser, lang, shot) {
	const data = demoData(appDir, lang);
	const context = await browser.newContext({ viewport: { width: shot.wider?.[lang] ?? shot.width, height: shot.height }, deviceScaleFactor: shot.scale, locale: 'en-US', serviceWorkers: 'block', reducedMotion: 'reduce' });
	try {
		await context.addInitScript(() => { try { localStorage.setItem('access_token', 'demo'); /* no first-visit hint */ localStorage.setItem('ai-assistant.opened', '1'); } catch { /* opaque page */ } });
		await context.addCookies([{ name: 'language', value: lang, url: base }]);
		const textsLoaded = context.waitForEvent('response', { predicate: (response) => response.url().includes(`/assets/i18n/${UNSUPPORTED.includes(lang) ? 'en' : lang}.json`), timeout: 45000 }).then((response) => response.finished()).then(() => new Promise((done) => { setTimeout(done, 300); })).catch(() => {});
		const missed = await stubApi(context, base, data, shot.quiz ? shot.quiz(data) : data.quiz(), textsLoaded);
		// The app shows English for these, so give it their texts under the English name.
		if (UNSUPPORTED.includes(lang)) {
			await context.route('**/assets/i18n/en.json*', (route) => route.fulfill({ contentType: 'application/json', body: readFileSync(join(appDir, 'src/assets/i18n', `${lang}.json`)) }));
		}
		const page = await context.newPage();
		await page.goto(base + (shot.path ?? '/quizzes/11/edit'));
		await page.locator(shot.ready ?? 'app-round-card').first().waitFor({ timeout: 45000 });
		const shown = await page.evaluate(() => document.documentElement.lang);
		if (PUBLISHED.includes(lang) && shown !== lang) throw new Error(`the app shows "${shown}", so it does not support "${lang}"`);
		await page.evaluate(() => document.fonts.ready);
		await page.waitForTimeout(1500);
		if (shot.act) await shot.act(page);
		if (!shot.keepMouse) await page.mouse.move(shot.width - 3, shot.height - 3);
		await page.waitForTimeout(1500);
		await annotate(page, shot);
		const broken = await page.evaluate(() => [...document.images].filter((img) => img.complete && !img.naturalWidth && img.getClientRects().length).map((img) => img.src));
		if (broken.length) throw new Error(`broken image: ${broken}`);
		const english = await englishTexts(page, lang);
		if (english.length) throw new Error(`these texts are still in English: ${english.join(', ')}`);
		const png = await page.screenshot({ clip: shot.crop ? await shot.crop(page) : undefined });
		const small = await sharp(png).png({ palette: true, quality: 90, effort: 10 }).toBuffer();
		const path = target(lang, shot.file);
		mkdirSync(dirname(path), { recursive: true });
		writeFileSync(path, small);
		if (missed.length) console.warn(`${lang} ${shot.file}: no answer for ${[...new Set(missed)].join(', ')}`);
		return small.length;
	} finally { await context.close(); }
}

checkFonts();
const stop = await startApp();
const browser = await chromium.launch();
const queue = langs.flatMap((lang) => selected.map((shot) => ({ lang, shot, tries: 0 })));
const total = queue.length;
const sizes = {};
let failed = 0;
await Promise.all(Array.from({ length: Number(args.jobs) }, async () => {
	for (let next = queue.shift(); next; next = queue.shift()) {
		const { lang, shot, tries } = next;
		try {
			const size = await render(browser, lang, shot);
			sizes[lang] = (sizes[lang] ?? 0) + size;
		} catch (error) {
			// A dev server that just started can reload the first pages it serves.
			if (tries === 0) { queue.push({ lang, shot, tries: 1 }); continue; }
			failed++;
			console.error(`FAILED ${lang} ${shot.file}: ${error.message.split('\n').slice(0, 4).join(' ')}`);
		}
	}
}));
await browser.close();
stop();
for (const [lang, size] of Object.entries(sizes)) console.log(`${lang}: ${Math.round(size / 1024)} kB`);
console.log(`${total - failed} of ${total} screenshots rendered.`);
process.exit(failed ? 1 : 0);
