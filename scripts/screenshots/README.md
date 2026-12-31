# App screenshots

This script renders the app screenshots in the docs, in every language that the app supports. It opens the real QuizWitz Social app in a browser, with made-up demo data. It does not use an account, a database or the production API.

## Render the images

You need Node.js 22 and a checkout of `quizwitz-social` with its packages installed (`npm ci`). Check out the branch that you want in the pictures, usually `develop`.

```bash
cd scripts/screenshots
npm install
npx playwright install chromium
node render.mjs --app ../../../quizwitz-social
```

The script starts the app, renders all images, compresses them and stops the app. If the app already runs on port 4299, the script uses it.

| Option | Meaning |
| --- | --- |
| `--app <folder>` | The `quizwitz-social` checkout. The default is `../quizwitz-social` next to this repository, or `$QUIZWITZ_SOCIAL`. |
| `--lang nl,fr` | Only these languages. The default is all languages in `PUBLISHED`. `all` also renders the languages in `UNSUPPORTED`. |
| `--shot quiz-options` | Only the images with this text in their file name. |
| `--jobs 8` | Number of browser pages at the same time. The default is 5. |
| `--port 4300` | Port of the app. |

Look at every new image before you commit it.

## Where the images go

| Language | Folder |
| --- | --- |
| English | `assets/images/` |
| Languages in `PUBLISHED` | `i18n/<lang>/assets/images/` |
| Languages in `UNSUPPORTED` (none now) | `scripts/screenshots/out/<lang>/` (not in git) |

Pages in all languages use the same path, for example `/images/quiz-options.png`. The site build looks in `i18n/<lang>/assets/` first and then in `assets/`. A page without a translated image shows the English one.

## Add a language

The app supports all 20 languages of the docs, and all of them are in `PUBLISHED` in `languages.mjs`.

When the docs get a new language, add its demo texts to `demo-texts.mjs`. The app shows English for a language that `getLocale()` in `src/localesniffer.ts` of `quizwitz-social` does not list. Put such a language in `UNSUPPORTED`, so that its pages keep the English images.

When the app supports the language, put it in `PUBLISHED`. Then run the script with `--lang <lang>`. The script stops with an error if the app still shows English. It also reports a failed image when a text that the app can translate is still in English.

## Change or add an image

- `shots.mjs` lists the images: page, demo quiz, clicks, crop, outline and arrow.
- `demo-texts.mjs` has the texts of the demo quiz in all 20 languages and English.
- `api.mjs` answers the API calls of the app.

The outline and the arrow follow the element on the page, so they stay correct when a label is longer. Find elements by `data-test`, class or value, not by their text.

## Fonts

Hindi and Korean letters come from the fonts on your computer. Install the Noto fonts, including Noto Sans CJK, before you render these languages. The script stops when there is no font for them.

The script downloads two kinds of public files: web fonts from Google, and icons and theme files from `client.quizwitz.com`. It blocks all other requests to the internet.
