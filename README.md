# Hale Lite

A free two-page studio site. Home and a filterable work index, set in the same type and grid as the full 11-page [Hale Pro storefront](https://spacecoconutz.github.io/hale-studio/).

Live demo: [https://spacecoconutz.github.io/hale-studio/lite/](https://spacecoconutz.github.io/hale-studio/lite/)

Full 11-page Hale Pro demo: [https://spacecoconutz.github.io/hale-studio/demo/](https://spacecoconutz.github.io/hale-studio/demo/)

![Hale Lite home](assets/home.png)

![Hale Lite work index](assets/work.png)

## Setup

```bash
npm install && npm run dev
```

Node 20 or newer. The dev server prints a local URL, usually `http://localhost:4321`.

```bash
npm run build    # static site in dist/
npm run preview
```

Rebrand in `src/config/site.ts`: name, email, address, and `proUrl` (the Hale Pro sales page). Projects and drawings are in `src/data/` and `src/components/Plate.astro`.

`hello@example.com` is a placeholder. Change it before you publish.

## Hale Lite and Hale Pro

| | Hale Lite | Hale Pro |
| --- | --- | --- |
| Price | Free | $69 once |
| License | MIT | Commercial single-seat and agency license |
| Pages | 2 — Home, Work index | 11 — Home, Work index, two case-study layouts, Services, Studio, Journal, essay, Contact, 404, Style guide |
| Case studies | Plates on the index only | Monograph and split layouts, with specs, metrics, and next-project navigation |
| Journal, services, studio, contact | — | Included |
| Contact form | — | Formspree or mailto, with validation |
| Dark paper | Yes | Yes |
| Hosting | Static. Cloudflare, GitHub Pages, or Netlify | The same, and the zip includes a built `dist/` so you can upload without Node |

Hale Lite is the reading copy. Hale Pro is the site you ship to a client.
