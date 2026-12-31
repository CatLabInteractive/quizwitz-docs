// The one place that says which languages get screenshots.
//
// PUBLISHED: the app shows its interface in these languages (getLocale() in
// src/localesniffer.ts of quizwitz-social). Their images are committed.
// UNSUPPORTED: languages that the docs have, but for which the app falls back
// to English, so their pages keep the English images. It is empty now, because
// the app supports all languages of the docs. Put a new docs language here
// until the app supports it.
export const PUBLISHED = [
	'en', 'nl', 'fr', 'es', 'hi', 'it', 'pt',
	'bg', 'cs', 'da', 'de', 'el', 'fi', 'hu', 'ko', 'no', 'pl', 'sk', 'sv', 'tr', 'uk',
];
export const UNSUPPORTED = [];
