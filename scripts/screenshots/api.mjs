// A stand-in for the QuizWitz API. The app runs for real, but every request
// it makes is answered here, so no account, database or production server is
// involved. The shape of the answers comes from the test fixtures in the
// quizwitz-social checkout, so they follow the API when it changes.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { demoTexts } from './demo-texts.mjs';

const API = 'http://localhost:8091';
const LOGO = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200" width="600" height="400"><rect width="300" height="200" fill="#fff"/><circle cx="105" cy="100" r="42" fill="#00a86b"/><circle cx="150" cy="100" r="42" fill="#00c9a7" opacity=".8"/><circle cx="195" cy="100" r="42" fill="#0077b6" opacity=".8"/></svg>';
const BACKGROUND = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff1b6b"/><stop offset="1" stop-color="#45caff"/></linearGradient></defs><rect width="1920" height="1080" fill="url(#g)"/></svg>';
const AVATAR = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#00a86b"/><circle cx="20" cy="15" r="7" fill="#fff"/><path d="M6 38a14 13 0 0 1 28 0z" fill="#fff"/></svg>';
const ENTRY_IMAGE = readFileSync(new URL('./entry.jpg', import.meta.url));

const LANGUAGES = { en: 'English', nl: 'Nederlands', fr: 'Français', de: 'Deutsch', es: 'Español', it: 'Italiano', pt: 'Português', hi: 'हिन्दी', bg: 'Български', cs: 'Čeština', da: 'Dansk', el: 'Ελληνικά', fi: 'Suomi', hu: 'Magyar', ko: '한국어', no: 'Norsk', pl: 'Polski', sk: 'Slovenčina', sv: 'Svenska', tr: 'Türkçe', uk: 'Українська' };
const FEATURES = ['BINGOS.CREATE', 'ENTRY.DUPLICATE', 'PACKS.CREATE', 'QUIZZES.CREATE', 'QUIZZES.PLAY', 'ROUNDS.CREATE', 'ROUNDS.PLAY', 'LIVE.CREATE'];
const CATEGORIES = [['Various', 'general'], ['Geography', 'geography'], ['Science & Technology', 'science']].map(([name, icon], i) => ({ id: i + 1, name, icon }));

const clone = (value) => JSON.parse(JSON.stringify(value));

/** Demo data in one language, in the shape the app expects. */
export function demoData(appDir, lang) {
	const fixture = (path) => JSON.parse(readFileSync(join(appDir, 'tests/fixtures/api', path), 'utf8')).body;
	const source = fixture('content-check/quiz-translated-sent-back-round.json').quiz;
	const text = demoTexts(lang);
	const publisher = { id: 1, name: text.profile, avatar: `${API}/demo/avatar.svg`, editable: true, score: 0, defaultTheme: null, url: '', viewPath: 'publishers/1/demo' };
	const image = `${API}/assets/images/default/entry.jpg`;
	const emerald = { ...clone(source.theme), id: 2, token: 'emerald', name: 'Emerald' };
	let id = 100;
	const uuid = () => `00000000-0000-4000-8000-${String(++id).padStart(12, '0')}`;

	function question() {
		const q = clone(source.rounds.items[0].questions.items[0]);
		q.id = q.entryId = q.original = ++id;
		Object.assign(q, { uuid: uuid(), original_language: lang, category: CATEGORIES[0] });
		const resource = q.resources[0];
		Object.assign(resource, { language: lang, name: text.question });
		resource.options.items.forEach((option, i) => Object.assign(option, { id: ++id, text: text.options[i] ?? '', correct: i === 0 }));
		return q;
	}

	function round(name) {
		const r = clone(source.rounds.items[0]);
		r.id = r.entryId = r.original = ++id;
		Object.assign(r, { uuid: uuid(), languages: [{ id: r.id, language: lang }], category: CATEGORIES[1], publisher, original_language: lang, randomQuestions: false, questions: { items: [question()] } });
		Object.assign(r.resources[0], { id: r.id, language: lang, name, image });
		delete r.resources[0].moderation;
		return r;
	}

	function quiz({ name = text.world, roundName = text.humanity, quizmaster = true, isEmerald = false, attachments = false } = {}) {
		const q = clone(source);
		Object.assign(q, { languages: [{ id: q.id, language: lang }], publisher, original_language: lang, rounds: { items: [round(roundName)] }, quizmaster, randomRounds: false });
		const resource = q.resources[0];
		Object.assign(resource, { language: lang, name, status: 'private', image });
		if (attachments) {
			const file = (fileId, fileName) => ({ items: [{ id: fileId, uuid: fileName, type: 'image', name: `${fileName}.svg`, url: `${API}/demo/${fileName}.svg`, attributes: {} }] });
			Object.assign(resource.attachments, { background: file(901, 'background'), logo: file(902, 'logo') });
		}
		if (isEmerald) q.theme = emerald;
		return q;
	}

	/** One quiz card for the "My collection" page. */
	function entry() {
		const e = clone(fixture('folders/collection-root.json').items[0]);
		delete e.mode;
		Object.assign(e, { id: 11, type: 'quiz', viewPath: 'quizzes/11/demo', name: text.live, status: 'private', public: false, language: lang, image, editable: true, category: CATEGORIES[0], translations: [{ language: lang, name: text.live, languageName: LANGUAGES[lang], id: 11 }] });
		Object.assign(e.publisher, { name: publisher.name, avatar: publisher.avatar });
		Object.assign(e.statistics, { rounds: 1, questions: 4, plays: 0 });
		return e;
	}

	const network = { id: 1, categories: { items: CATEGORIES }, effects: { items: [] }, themes: { items: [clone(source.theme), emerald] }, languages: { items: Object.entries(LANGUAGES).map(([locale, name], i) => ({ id: i + 1, locale, name })) } };
	const account = { ...publisher, birthday: '2020-01-01', age: 6, index: 0, features: { items: FEATURES }, licenses: { items: [{ level: 'PRO' }] }, limits: {}, privacy: {}, statistics: {}, activeSeats: 0, defaultSeats: 50, premium: true, network };
	const user = { id: 1, locale: lang, avatar: publisher.avatar, username: 'Demo', trid: 'demo', created_at: '2020-01-01', settings: {}, publishers: [1] };
	return { text, quiz, entry, network, account, user };
}

/** Answer everything the page asks from outside the dev server. Returns the calls nobody answered. */
export async function stubApi(context, base, data, quiz, textsLoaded) {
	const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
	const missed = [];
	const answers = [
		[/^\/users\/me$/, () => ({ user: data.user })],
		[/^\/publishers$/, () => ({ publishers: { items: [data.account] }, items: [data.account] })],
		[/^\/networks\/1$/, () => ({ network: data.network })],
		[/\/translated$/, () => ({ quiz })],
		[/notifications\/count/, () => ({ notifications: { count: 0 }, count: 0, unread: 0 })],
		[/\/revision$/, () => ({ revision: 0 })],
		[/\/lock$/, () => ({ lock: { id: 'demo' } })],
		[/\/folders$/, () => ({ folders: { items: [] }, items: [] })],
		[/entries|collection/, () => ({ items: [data.entry()], pagination: { cursors: [], page: 1, page_size: 20 } })],
	];
	const files = [
		[/avatar\.svg$/, 'image/svg+xml', AVATAR],
		[/logo\.svg$/, 'image/svg+xml', LOGO],
		[/background\.svg$/, 'image/svg+xml', BACKGROUND],
		[/default\/entry\.jpg$/, 'image/jpeg', ENTRY_IMAGE],
	];
	await context.route((url) => /^https?:/.test(url.protocol) && url.origin !== base, async (route) => {
		const request = route.request();
		const url = new URL(request.url());
		// Public files only: icons and theme files of the game client, and web fonts.
		if (request.method() === 'GET' && /^client\.quizwitz\.(local\.)?com$/.test(url.hostname)) {
			try {
				const response = await route.fetch({ url: `https://client.quizwitz.com${url.pathname}`, headers: {} });
				return await route.fulfill({ response, headers: { ...response.headers(), ...cors } });
			} catch { return route.abort(); }
		}
		if (request.method() === 'GET' && /^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) return route.continue();
		if (url.origin !== API) return route.abort();
		if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
		const file = files.find(([pattern]) => pattern.test(url.pathname));
		if (file) return route.fulfill({ headers: cors, contentType: file[1], body: file[2] });
		const answer = answers.find(([pattern]) => pattern.test(url.pathname));
		// The app translates some labels only once, when it opens the quiz.
		if (/\/translated$/.test(url.pathname)) await textsLoaded;
		if (!answer) missed.push(`${request.method()} ${url.pathname}`);
		return route.fulfill({ status: answer ? 200 : 404, headers: cors, contentType: 'application/json', body: JSON.stringify(answer ? answer[1]() : {}) });
	});
	return missed;
}
