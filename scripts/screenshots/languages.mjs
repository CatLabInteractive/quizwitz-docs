// The one place that says which languages get screenshots.
//
// PUBLISHED: the app shows its interface in these languages (getLocale() in
// src/localesniffer.ts of quizwitz-social). Their images are committed.
// UNSUPPORTED: the docs have these languages, but the app still falls back to
// English, so their pages keep the English images. When the app supports one,
// move it to PUBLISHED and run the script again.
export const PUBLISHED = ['en', 'nl', 'fr', 'es', 'hi', 'it', 'pt'];
export const UNSUPPORTED = ['bg', 'cs', 'da', 'de', 'el', 'fi', 'hu', 'ko', 'no', 'pl', 'sk', 'sv', 'tr', 'uk'];
