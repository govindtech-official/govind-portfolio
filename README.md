# Govind Raj, portfolio

Live: https://govindtech-official.github.io/govind-portfolio/

My portfolio. It opens like a film, asks who is watching, and then shows four projects. Each project has its own page that explains it from start to end, with a link to the live site.

| Project | Live | Page |
| --- | --- | --- |
| Pearl Enclave | https://pearl-enclave.vercel.app | `#/pearl-enclave` |
| Bulk Order Desk | https://bulk-order-desk.humdono.workers.dev | `#/bulk-order-desk` |
| Sports World | https://sports-world-xe7d.onrender.com | `#/sports-world` |
| Eveora | https://eveora.vercel.app | `#/eveora` |

## Run it

Needs Node.js 18 or newer.

```bash
npm install
npm run dev
```

## Change the content

All the words are in two files. The components only lay them out.

| To change | Edit |
| --- | --- |
| Name, intro, contact, experience, skills, certificates | `src/data/portfolio.ts` |
| A project, or a new one | `src/data/projects.ts` |

A new project is one more object in `projects`. It then shows up on the home page, gets its own page and joins the trailer. Its pictures go in `public/assets/work/`: 1600 x 1000 for a laptop screen, 780 x 1688 for a phone.

For a new photo, replace `pic.png` (a cut-out with a transparent background) and run `npm run images`.

## How it is made

React, TypeScript and Vite. The styles are one plain file, `src/index.css`. Scrolling is smoothed by Lenis. Fonts are League Gothic and Archivo.

A push to `main` builds the site and puts it on GitHub Pages.

The site works with a keyboard, and it leaves out the movement for people who have turned animations off.
