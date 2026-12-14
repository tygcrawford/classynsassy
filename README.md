# Classy 'n Sassy

Website for Classy 'n Sassy, a mobile bartending business in Sylva, NC, serving Western North Carolina.

**Live:** [classynsassywnc.com](https://classynsassywnc.com)

## Stack

- Plain HTML, with a small `main.js` for the menu, copy-to-clipboard and the booking form
- [Tailwind CSS 3](https://v3.tailwindcss.com/)
- Google Fonts: Inter, Playfair Display, WindSong (logo)
- Font Awesome 6
- [Formspree](https://formspree.io/) for the booking form
- Hosted on [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/) as static assets

## Project layout

```
public/               The website: the only folder that gets published
  index.html
  404.html
  assets/img/         Responsive WebP photos
  assets/icons/       App and home screen icons
  assets/og-image.jpg Link preview image
  scripts/main.js
  styles/site.css     Built by Tailwind (not in git)
src/styles/main.css   Tailwind source: edit this, not site.css
photos/               Full-size original photos (not in git)
formspree.json        Booking form fields and email notifications
wrangler.jsonc        Cloudflare config
TODO.md               Launch checklist
```

## Getting started

Requires Node.js 22.

```sh
npm install
npm run build
```

Then preview the site in one of two ways:

```sh
# Option 1: rebuild CSS as you edit, and serve the site
npm run dev                              # in one terminal
python3 -m http.server 8000 -d public    # in another, then open http://localhost:8000

# Option 2: serve the site the way Cloudflare does, including the 404 page
npx wrangler dev
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Rebuild `public/styles/site.css` on every change |
| `npm run build` | Build a minified `site.css` |
| `npm run deploy-forms` | Push `formspree.json` to Formspree (needs `FORMSPREE_DEPLOY_KEY` in `.env`) |

## Deploying

Cloudflare builds and deploys automatically on every push to `master`. `wrangler.jsonc` runs `npm run build` first and publishes only `public/`.

Cloudflare build settings:

- Root directory: `/`
- Build command: empty
- Deploy command: `npx wrangler deploy`

## Booking form

The form posts to Formspree, which emails each submission. Fields and rules are defined in `formspree.json`. After changing that file, run `npm run deploy-forms`. The deploy key lives in `.env`, which is never committed.

## Images

Photos are WebP files with location data and other metadata removed. Each has several sizes so the browser can pick the smallest one that looks sharp on the visitor's screen:

- Content photos: 480, 800 and 1200 px wide
- Hero: 768, 1280, 1920 and 2400 px wide

To add a photo, put the original in `photos/` and make the sizes with [cwebp](https://developers.google.com/speed/webp/docs/cwebp):

```sh
for w in 480 800 1200; do
  cwebp -q 72 -metadata none -resize $w 0 photos/IMG_1234.JPG -o public/assets/img/name-$w.webp
done
```

Then add it to the page with `srcset`, `sizes`, `width`, `height` and `loading="lazy"`, the same as the existing images.
