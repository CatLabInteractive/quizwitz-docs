// The screenshots, one entry per image. To add an image, add an entry.
//
//   file       path under assets/images/ (the same path in every language)
//   path       page of the app (default: the quiz editor)
//   quiz       (data) => the quiz to open, see demoData() in api.mjs
//   width, height, scale   size of the browser window, and pixels per CSS pixel
//   wider      { lang: width } for languages whose site menu does not fit in `width`
//   act        (page) => clicks that bring the page in the right state
//   crop       (page) => { x, y, width, height } in CSS pixels (default: the window)
//   highlight  (page) => the element that gets an outline
//   arrow      (page) => the element that gets a red arrow on its left side
//   inside     draw the outline inside the element, for one at the edge of the window
//   color      color of the outline
//   keepMouse  leave the mouse where `act` put it, to show a hover
//
// Find elements by data-test, class or value, never by their text: the text
// is different in every language.
export const PURPLE = 'rgb(176, 60, 123)';
const PINK = 'rgb(255, 74, 118)';

const test = (page, name) => page.locator(`[data-test="${name}"]`);
const openPlayMenu = async (page) => { await test(page, 'play-menu').click(); };
const openSettings = async (page) => { await test(page, 'chrome-setup').click(); };
const playMenu = (page) => page.locator('.cdk-overlay-pane .mat-mdc-menu-panel').last();
const addRoundSetting = (page) => page.locator('app-round-settings-strip button:has(mat-icon:text-is("add"))').last();
const dialog = (page) => page.locator('mat-dialog-container');
const scrollTo = (selector, top) => (page) => page.evaluate(([s, t]) => window.scrollBy(0, document.querySelector(s).getBoundingClientRect().top - t), [selector, top]);

/** Box around elements, with some space around it. */
async function around(locators, { left = 0, right = left, top = left, bottom = top }) {
	const boxes = await Promise.all(locators.map((locator) => locator.boundingBox()));
	const x = Math.min(...boxes.map((b) => b.x)) - left;
	const y = Math.min(...boxes.map((b) => b.y)) - top;
	return { x, y, width: Math.max(...boxes.map((b) => b.x + b.width)) + right - x, height: Math.max(...boxes.map((b) => b.y + b.height)) + bottom - y };
}

const advancedSettings = (mode) => async (page) => {
	await openPlayMenu(page);
	await test(page, 'share').click();
	await dialog(page).waitFor();
	await page.waitForTimeout(800);
	await page.locator(`mat-radio-button[value="${mode}"] input`).check();
};

const editor = { width: 1400, height: 700, scale: 4 / 3 };
const tournamentQuiz = (options) => (data) => data.quiz({ name: data.text.tournament, ...options });
const emeraldQuiz = (options) => (data) => data.quiz({ name: data.text.emerald, roundName: data.text.round1, isEmerald: true, ...options });

export const shots = [
	{ file: 'quiz-playlinks.png', ...editor, height: 560, act: openPlayMenu, highlight: playMenu, color: PINK },
	{
		file: 'start-quizwitz-pro.png', ...editor, width: 1180, height: 640, wider: { bg: 1240 }, act: openPlayMenu,
		// The menu grows to the left when its labels are longer.
		crop: async (page) => { const { x } = await playMenu(page).boundingBox(); const { width } = page.viewportSize(); const left = Math.min(width - 760, x - 60); return { x: left, y: 0, width: width - left, height: 640 }; },
		highlight: (page) => test(page, 'play'),
	},
	{ file: 'open-quiz-options.png', ...editor, highlight: (page) => test(page, 'chrome-setup') },
	{ file: 'quiz-options.png', ...editor, height: 800, act: openSettings, highlight: (page) => page.locator('.setup-drawer-nav').last(), inside: true },
	{
		file: 'quiz-add-round.png', ...editor,
		act: (page) => page.locator('app-round-card button').first().click(),
		highlight: (page) => page.locator('button:has(+ [data-test="import-rounds"])').last(),
	},
	{ file: 'open-round-options.png', ...editor, highlight: addRoundSetting },
	// Taller than the others: the menu must fit below its button in every language.
	{ file: 'round-options.png', ...editor, height: 800, act: async (page) => { await scrollTo('app-round-card', 90)(page); await page.waitForTimeout(600); await addRoundSetting(page).click(); } },
	{
		file: 'question-attachments.png', ...editor,
		act: async (page) => { await page.locator('app-question-card button').first().click(); await page.waitForTimeout(500); await scrollTo('app-question-card', 125)(page); },
		highlight: (page) => page.locator('app-question-card button:has(mat-icon:text-is("tv"))').first(),
	},
	{ file: 'emerald/quiz-settings.png', width: 1260, height: 830, scale: 1.2, quiz: emeraldQuiz(), act: openSettings },
	{
		file: 'emerald/quiz-attachments.png', width: 1400, height: 1000, scale: 1.25, quiz: emeraldQuiz({ attachments: true }),
		act: async (page) => { await openSettings(page); await page.waitForTimeout(600); await test(page, 'setup-jump-branding').click(); },
		crop: (page) => around([page.locator('.setup-branding').last()], { left: 12, right: 8, top: 10 }),
	},
	{
		file: 'tutorials/tournament/tournament-start.png', width: 1180, height: 640, wider: { bg: 1240 }, scale: 1.25, quiz: tournamentQuiz({ quizmaster: false }),
		act: async (page) => { await openPlayMenu(page); await test(page, 'share').hover(); },
		crop: async (page) => { const box = await playMenu(page).boundingBox(); const { width } = page.viewportSize(); const left = Math.min(width - 465, box.x - 23); return { x: left, y: 68, width: width - left, height: Math.max(434, box.y + box.height + 16 - 68) }; },
		keepMouse: true,
	},
	{ file: 'tutorials/tournament/tournament-advanced-game-settings.png', width: 1200, height: 1900, scale: 1.15, quiz: tournamentQuiz(), act: advancedSettings('leaderboard'), crop: (page) => dialog(page).boundingBox() },
	{ file: 'tutorials/conference/advanced_game_settings.png', width: 1200, height: 1900, scale: 1.15, act: advancedSettings('presentation'), crop: (page) => dialog(page).boundingBox() },
	{
		file: 'start-quizwitz-live.png', path: '/collection', ready: 'app-entry-card', width: 1200, height: 1000, scale: 1.4,
		act: (page) => test(page, 'play-trigger').last().click(),
		crop: (page) => around([page.locator('app-entry-card').last(), page.locator('.cdk-overlay-pane').last()], { left: 13 }),
		arrow: (page) => test(page, 'play-live').last(),
	},
];
