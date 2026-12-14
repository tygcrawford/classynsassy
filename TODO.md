# Launch To-Do

## Before launch

- [ ] Optional: "Email us instead" button with the visitor's details pre-filled, shown if the booking form fails
- [ ] Real FAQ answers: who supplies the alcohol, travel area and fees, how far ahead to book, deposit and cancellation terms, minimum hours, licensing and insurance, under-21 guests
- [ ] Pricing or packages, even just "starting at $X"
- [ ] Owner's name and story in the About section
- [ ] 3–5 real testimonials with first name and event type

## Launch (deploying fresh-start to master)

Cloudflare Workers dashboard → the `classynsassy` Worker → Settings → Build:

- [ ] Worker name matches `"name"` in `wrangler.jsonc` (`classynsassy`)
- [ ] Production branch: `master`
- [ ] Root directory: `/` (the repo root, not `public`)
- [ ] Build command: empty (`wrangler.jsonc` already runs `npm run build`)
- [ ] Deploy command: `npx wrangler deploy`
- [ ] No environment variables needed (the Formspree deploy key stays local in `.env`)
- [ ] Custom domain classynsassywnc.com attached under Settings → Domains & Routes

Git:

- [ ] On fresh-start: `git merge -s ours master`, then `git checkout master && git merge --ff-only fresh-start` and push
- [ ] After the deploy: `/package.json` and `/TODO.md` on the live site show the 404 page; images, styles and the form all work

## Polish and performance

- [x] Even gallery grid, responsive WebP images, hero preload
- [x] `dev` / `build` npm scripts
- [x] Favicon, app icons and web manifest
- [x] 404 page
- [x] Lighthouse 99–100 on mobile and desktop
- [ ] Optional: replace Font Awesome with inline SVG icons

## SEO

- [x] Link previews (Open Graph + Twitter card) and canonical URL
- [ ] Google Business Profile, filled out completely; ask happy clients for Google reviews
- [ ] Sharpen the page title and description around real searches
- [ ] Name the towns served in the page text
- [ ] Structured data (JSON-LD): `LocalBusiness` and `FAQPage`
- [ ] `sitemap.xml` and `robots.txt`
- [ ] Register in Google Search Console and Bing Webmaster Tools; submit the sitemap
- [ ] Consistent listings (same name, phone, area): Facebook, Instagram, The Knot, WeddingWire, Yelp, Bing Places, Apple Business Connect
- [ ] Links back from venues' and vendors' "preferred vendors" pages

## AI search (ChatGPT, Claude, Perplexity, Gemini)

- [ ] Allow AI crawlers in `robots.txt`: `GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`
- [ ] Plain, quotable facts on the page: who, what, where, starting price
- [ ] FAQ written as real questions with direct answers
- [ ] Menus and packages as text, not images
- [ ] Third-party mentions: reviews, wedding directories, local blogs, venue vendor lists
- [ ] Bing Places and Apple Business Connect
- [ ] Optional: `llms.txt`

## After launch

- [ ] Check the link preview in [Facebook's Sharing Debugger](https://developers.facebook.com/tools/debug/) and by texting the link; use "Scrape Again" after changing the preview image
- [ ] Analytics: Plausible, Cloudflare Web Analytics or Google Analytics
- [ ] Watch Search Console for search terms and work them into the page
- [ ] New event photos each season
- [ ] Optional: separate pages for weddings, corporate events, etc.
