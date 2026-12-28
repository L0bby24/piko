# Piko

Find manga and read it for free, legally. Piko lists 27 popular manga, each with a button to read it:

- **Give My Regards to Black Jack** by Shuho Sato opens right in Piko (volume 1, 7 chapters)
- The others open on VIZ, their official English publisher

## Features

- Search by title or genre, with covers and stories from the [Kitsu](https://kitsu.app) API
- A manga reader with three modes: right to left, left to right, or one long strip
- Two pages side by side on a computer, one on a phone
- Turn pages with the arrow keys, taps or swipes
- Reading progress, bookmarks and saved manga, kept in the browser without an account

Built with React, TypeScript, Vite and Tailwind CSS.

## Run it

```bash
yarn install
yarn dev
```

`yarn test` runs the tests. `yarn build` checks the types and builds the site into `dist`.

## How it works

- `src/catalog.ts` is the list of manga, with each one's Kitsu number and official link.
- `src/kitsu.ts` gets the covers, stories and genres from Kitsu. If Kitsu can't be reached, the list
  still works without them.
- `src/blackJack.ts` knows the chapters, and which pages face each other.
- `src/library.ts` holds the rules for progress, bookmarks and saved manga, and `src/useLibrary.ts`
  stores them in the browser.
- `src/pages/ReaderPage.tsx` is the reader.
- `scripts/prepare-manga.mjs` turned the official PDF into web pages.

## Credits

"Give My Regards to Black Jack", SHUHO SATO, is shared under the author's
[free use terms](https://densho810.com/free/). Manga details come from Kitsu. Covers belong to their
authors and publishers. Piko isn't connected to Kitsu, VIZ or any publisher.
