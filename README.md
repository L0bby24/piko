# Piko.

Piko is a manga site that helps you find something to read and takes you to a legal place to read it.

**Try Piko: https://l0bby24.github.io/piko/**

Piko lists 27 popular manga, and every one has a Read button:

- **Give My Regards to Black Jack** by Shuho Sato opens inside Piko (volume 1, 7 chapters).
- The other 26 open on VIZ, their official English publisher. Some chapters there may need a
  membership.

## What Piko can do

- **Find manga** by title or genre, with covers and stories from the [Kitsu](https://kitsu.app) API
- **Read your way:** right to left, left to right, or one long strip
- **Fit your screen:** two pages side by side on a computer, one on a phone, and a layout that grows
  up to 4K
- **Turn pages** with the arrow keys, taps or swipes
- **Remember your place:** progress, bookmarks and saved manga stay in your browser, with no account

## Built with

React, TypeScript, Vite, Tailwind CSS and React Router. Tests run on Vitest, and GitHub Actions
publishes Piko to GitHub Pages.

## Run Piko on your computer

You need [Node.js](https://nodejs.org) and [Yarn](https://classic.yarnpkg.com).

```bash
git clone https://github.com/L0bby24/piko.git
cd piko
yarn install
yarn dev
```

Then open http://localhost:5174.

| Command          | What it does                                     |
| ---------------- | ------------------------------------------------ |
| `yarn test`      | Runs the tests                                   |
| `yarn typecheck` | Checks the types                                 |
| `yarn build`     | Checks the types and builds the site into `dist` |

Every push to `main` tests, builds and publishes the site.

## How Piko works

| File                            | What it does                                                     |
| ------------------------------- | ---------------------------------------------------------------- |
| `src/catalog.ts`                | The list of manga, with their Kitsu numbers and official links   |
| `src/kitsu.ts`                  | Gets the covers, stories and genres from Kitsu                   |
| `src/blackJack.ts`              | Knows the chapters, and which pages face each other              |
| `src/library.ts`                | The rules for progress, bookmarks, saved manga and reading modes |
| `src/useLibrary.ts`             | Keeps all of that in the browser                                 |
| `src/pages/ReaderPage.tsx`      | The reader                                                       |
| `src/components/LayoutMenu.tsx` | The menu for choosing a reading mode                             |
| `scripts/prepare-manga.mjs`     | Turned the official PDF into web pages                           |

- **If Kitsu is down,** Piko still shows the full list and every Read button, without the covers and
  stories.
- **Some drawings cover two pages.** Piko pairs the right pages so they join up when you read from
  right to left.

## Credits

"Give My Regards to Black Jack", SHUHO SATO, is shared under the author's
[free use terms](https://densho810.com/free/). Manga details come from Kitsu. Covers belong to their
authors and publishers. Piko isn't connected to Kitsu, VIZ or any publisher.
