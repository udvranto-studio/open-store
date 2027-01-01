# open-store
An open-source software store where users can easily discover, explore, and download free open-source applications.

Open Store is a product of [UDVRANTO](https://www.udvranto.com/).

**Live site:** https://open-store-ten.vercel.app/


## Run the site

You need Node 22 or later. The site uses Next.js, React, TypeScript, Tailwind CSS and shadcn/ui, and has no backend. The first build downloads the Plus Jakarta Sans font from Google Fonts and saves it with the site.

```sh
npm install
npm run dev
```

Open http://localhost:3000. Pages update as you edit.

## Publish the site

```sh
npm run build
```

This writes the finished site to `out/`. Upload that folder to any static host. The site expects to sit at the root of its domain. Run `npm start` to check the build on your own computer first.

## Where things are

- `src/app` holds the pages and styles.
- `src/components` holds the React components. `src/components/ui` holds the shadcn/ui parts they are built from.
- `src/app/globals.css` holds the light and dark colours.
- `src/lib` holds the app data types, search and install commands.
- `data/apps.json` holds the apps. Each one needs `public/assets/icons/<id>.webp`, `public/assets/shots/<id>.webp` and a smaller `public/assets/shots/<id>-s.webp`.
- `data/switch.json` holds the “Replace an app” suggestions.

`npm run refresh` updates versions and release dates from Flathub. Check the changes before you commit them.

App names, icons and screenshots belong to their makers. Plus Jakarta Sans uses the SIL Open Font License.
