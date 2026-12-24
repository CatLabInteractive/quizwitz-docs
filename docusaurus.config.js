// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'QuizWitz',
  tagline: 'Advanced documentation',
  // Pull request previews (.github/workflows/preview.yml) are served from
  // GitHub Pages under /quizwitz-docs/pr-<number>/ and kept out of search.
  url: process.env.DOCS_URL || 'https://docs.quizwitz.com',
  baseUrl: process.env.DOCS_BASE_URL || '/',
  noIndex: Boolean(process.env.DOCS_BASE_URL),
  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },
  favicon: 'img/favicon.ico',
  organizationName: 'catlabinteractive', // Usually your GitHub org/user name.
  projectName: 'quizwitz-docs', // Usually your repo name.

  staticDirectories: [ 'assets', 'static' ],

  i18n: {
    defaultLocale: 'en',
    locales: [
      'bg',
      'cs',
      'da',
      'de',
      'el',
      'en',
      'es',
      'fi',
      'fr',
      'hi',
      'hu',
      'it',
      'ko',
      'nl',
      'no',
      'pl',
      'pt',
      'sk',
      'sv',
      'tr',
      'uk'
    ],
    path: 'i18n',
  },

  presets: [
    [
      '@docusaurus/preset-classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          // Please change this to your repo.
          editUrl: ({locale, versionDocsDirPath, docPath}) => {
            // Translations live in this repo, next to the English source.
            if (locale !== 'en') {
              return `https://github.com/catlabinteractive/quizwitz-docs/edit/main/i18n/${locale}/docusaurus-plugin-content-docs/current/${docPath}`;
            }
            return `https://github.com/catlabinteractive/quizwitz-docs/edit/main/${versionDocsDirPath}/${docPath}`;
          },
        },
        // The blog lives on www.quizwitz.com/blog; the docs site has none.
        blog: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },

        googleTagManager: {
          containerId: 'GTM-TMC9N5KX',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      navbar: {
        title: 'QuizWitz',
        logo: {
          alt: 'QuizWitz Logo',
          src: 'img/quizwitz-logo.png',
        },
        items: [
          {
            to: 'docs/intro',
            position: 'left',
            label: 'About QuizWitz',
          },
          {
            to: 'docs/round-types/round-types',
            position: 'left',
            label: 'Round types',
            activeBaseRegex: `docs/round-types/.*`,
          },
          {
            to: 'docs/question-types/question-types',
            position: 'left',
            label: 'Question types',
            activeBaseRegex: `docs/question-types/.*`,
          },
          {
            to: 'docs/faq',
            position: 'left',
            label: 'FAQ',
          },

          {
            type: 'localeDropdown',
            position: 'right',
            queryString: '?persistLocale=true',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              {
                label: 'Getting started',
                to: '/docs/intro',
              },
              {
                label: 'Frequently Asked Questions',
                to: '/docs/faq',
              },
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'Discord',
                href: 'https://discord.gg/9HREQjG',
              },
              {
                label: 'Facebook',
                href: 'https://www.facebook.com/quizwitz',
              }
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: 'Website',
                to: 'https://www.quizwitz.com/',
              },
              {
                label: 'Blog',
                to: 'https://www.quizwitz.com/blog',
              },
            ],
          },
        ],
        copyright: `QuizWitz Documentation © 2021, ${new Date().getFullYear()} by CatLab Interactive is licensed under CC BY-NC-SA 4.0`,
      },
    })

};

// Docusaurus builds one language at a time and sets this variable. An image in
// i18n/<lang>/assets/ replaces the one with the same path in assets/. Without a
// translated image, the page shows the English one. See scripts/screenshots/.
// This must be a function: the file is loaded once, the function runs for every
// language.
module.exports = () => {
  const locale = process.env.DOCUSAURUS_CURRENT_LOCALE || config.i18n.defaultLocale;
  return {
    ...config,
    staticDirectories: [ `i18n/${locale}/assets`, ...config.staticDirectories ],
  };
};
