# Launch To-Do

## Before launch

- [ ] Optional: "Email us instead" button with the visitor's details pre-filled, shown if the booking form fails
- [x] Real FAQ answers: who supplies the alcohol, travel area and fees, how far ahead to book, deposit and cancellation terms, minimum hours, licensing and insurance, under-21 guests
- [x] Pricing or packages, even just "starting at $X" (in the FAQ: from $700)
- [x] Real testimonials with first name and event type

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

- [x] On fresh-start: `git merge -s ours master`, then `git checkout master && git merge --ff-only fresh-start` and push
- [x] After the deploy: `/package.json` and `/TODO.md` on the live site show the 404 page; images, styles and the form all work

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
- [x] Sharpen the page title and description around real searches
- [ ] Name the towns served in the page text
- [x] Structured data (JSON-LD): `LocalBusiness`
- [x] `sitemap.xml` and `robots.txt` (update `lastmod` in the sitemap after big content changes)
- [x] Verify the site in Google Search Console
- [ ] After launch: submit `sitemap.xml` in Search Console (Sitemaps → type `sitemap.xml`), then import into Bing Webmaster Tools from Search Console
- [ ] Consistent listings (same name, phone, area): Facebook, Instagram, The Knot, WeddingWire, Yelp, Bing Places, Apple Business Connect
- [ ] Links back from venues' and vendors' "preferred vendors" pages

## AI search (ChatGPT, Claude, Perplexity, Gemini)

- [x] Allow AI crawlers in `robots.txt`: `GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended` and others
- [ ] Cloudflare dashboard: make sure AI bot blocking is off (Security → Bots, and AI Crawl Control) so it doesn't override `robots.txt`
- [x] Plain, quotable facts on the page: who, what, where, starting price
- [x] FAQ written as real questions with direct answers
- [x] Menus and packages as text, not images
- [ ] Third-party mentions: reviews, wedding directories, local blogs, venue vendor lists
- [ ] Bing Places and Apple Business Connect
- [x] `llms.txt`
- [x] Add FAQ answers and starting price to `llms.txt` and the `LocalBusiness` data

## After launch

- [ ] Optional: Nancy's story in the About section (her first name is in the "Cheers!" sign-off)
- [ ] Check the link preview in [Facebook's Sharing Debugger](https://developers.facebook.com/tools/debug/) and by texting the link; use "Scrape Again" after changing the preview image
- [ ] Analytics: Plausible, Cloudflare Web Analytics or Google Analytics
- [ ] Watch Search Console for search terms and work them into the page
- [ ] New event photos each season
- [ ] Optional: separate pages for weddings, corporate events, etc.
