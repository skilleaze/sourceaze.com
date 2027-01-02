# Sourceaze SEO autopilot log

Each daily run reads seo/AUTOPILOT.md and this log, then adds three lines at the bottom.

## Needs Muneez

- Search Console and Bing Webmaster: sign in with the owner Google account in Chrome, then add sourceaze.com, verify, submit the three sitemaps (sitemap.xml, sitemap-cities.xml, sitemap-guides.xml) and request indexing for the main pages.
- Business listings: approve the list and the text (step 5 of the setup), then fill them in through the browser.
- Social autopilot: review the first week of posts before anything is posted (step 6 of the setup).
- Confirm the seven emirates delivery for Hatta, Kalba, Dibba, Khor Fakkan, Ruwais, Madinat Zayed and Al Dhaid before those cities open.
- Confirm the proof of the 10% saving before it is used in ads.

## Needs browser

- Search Console: add the URL property https://sourceaze.com/, verify (HTML file), submit sitemaps, request indexing for the main pages.
- Bing Webmaster Tools: import from Search Console, check sitemaps, then send changed addresses with IndexNow after each publish.
- Business listings: check each site, then create or claim it in the browser when Muneez is at the computer.

## Setup record, 26 Dec 2026

- Checked: the zip is for Sourceaze (sourceaze.com). Brand matches this project.
- Code: patch sourceaze-seo-ready.patch applied on branch seo-ready (commit 0fc2004), based on 9181aad. Build: node seo/build.mjs, 171 pages (8 cities, 18 services, hubs, locations, About).
- Added: robots.txt (search and AI crawlers allowed, /admin/ closed), llms.txt, About page (/about), sitemap.xml, Organization data on the homepage, BreadcrumbList on the four First guides.
- Left out on purpose: the three held guides (forex, study abroad, recruitment), held until their websites open. Later guides wait in seo/guides-later/.
- IndexNow key file created in the site root (its name is the key, public by design; not written here).
- Not done yet: Search Console, Bing, listings, social first week, daily schedule run.
- Website shows the company contact number on the homepage (already there). Rule: no phone or WhatsApp numbers in posts or ads.
- Facts page lists no social profile links, because none exist on the site yet. Add sameAs when profiles are confirmed.
- 26 Dec 2026 (Sat), daily run: health check OK. Live site, robots.txt, sitemap.xml, llms.txt and /about return 200. Build passes with 171 pages. Facts match on home, About, llms.txt and built pages (25 years, 3 to 5 quotes, 30 or 60 days, seven emirates, 10% as track record only).
- 26 Dec 2026: published the direct answer for /services/food-suppliers, now 57 words (was 14), from section 2 facts only, live and checked; sent to IndexNow (accepted). The other 17 service answers are still 6 to 14 words, to fix over the coming days.
- 26 Dec 2026: listing follow-up: none yet, waiting for Muneez's yes on the list (Needs Muneez). Search Console, Bing, IndexNow and the monthly AI test need the browser (Needs browser).

- 26 Dec 2026 (Sat), scheduled run 06:51 Dubai: health check OK. Live site, robots.txt, sitemap.xml, llms.txt and /about return 200; build passes with 171 pages; no repository changes from the build.
- 26 Dec 2026: published the direct answer for /services/restaurant-suppliers, now 56 words (replaces the 10-word lead), from section 2 facts only; commit 5de6e84; live and checked; sent to IndexNow (accepted).
- 26 Dec 2026: 16 service answers still use the short lead (to fix over the coming days). No listing follow-up yet, waiting for Muneez's yes (Needs Muneez). Search Console, Bing, IndexNow routine and the monthly AI test still need the browser (Needs browser).
- 28 Dec 2026 (Mon), scheduled run 06:51 Dubai: health check OK. Live site, robots.txt, sitemap.xml, llms.txt, /about and two service pages return 200; build passes with 171 pages.
- 28 Dec 2026: growth test not due (first group opened 26 Dec, so the earliest check is 9 Jan 2027) and it needs Search Console data (Needs browser). WAVE stays 1; nothing new opened.
- 28 Dec 2026: published the direct answer for /services/wholesale-food-suppliers (56 words, commit 04f6a6d) from section 2 facts only; live and checked; sent to IndexNow (accepted). 15 service answers still use the short lead.
- 29 Dec 2026 (Tue), scheduled run 06:51 Dubai: health check OK. Live site, robots.txt, sitemap.xml, llms.txt, /about and two service pages return 200; build passes with 171 pages; no repository changes from the build.
- 29 Dec 2026: Tuesday job blocked, no page changed. It needs Search Console views and clicks per page, which this run cannot reach (Needs browser). Nothing opened; WAVE stays 1.
- 29 Dec 2026: 15 service answers still use the short lead, not changed today. No listing follow-up yet, waiting for Muneez's yes (Needs Muneez).
- 29 Dec 2026: direct answers published for 10 service pages (vegetable, fruit, meat, chicken, seafood, rice, frozen food, dairy, beverage, food packaging), 54 to 60 words each, from section 2 facts only; commit 5d00d8d; live and checked; sent to IndexNow (accepted). 5 service answers still use the short lead (catering, cleaning, procurement, kitchen equipment, open a restaurant), for the next days.
- 30 Dec 2026 (Wed), scheduled run 06:51 Dubai: health check OK. Live site, robots.txt, sitemap.xml, llms.txt, /about and two service pages return 200 in under 0.5 s; build passes with 171 pages; no repository changes from the build.
- 30 Dec 2026, technical job: 0 broken internal links, no duplicate titles, descriptions or canonicals, one H1 per page, JSON-LD valid, all indexable pages in the sitemaps. Found, not changed (a template change would touch more than the 10-page daily limit, so it waits for later days): the 18 service pages have no Service data, 24 images have no width and height, and hero.jpg (705 KB) and market.jpg (491 KB) are large. Pages Google has not indexed need Search Console (Needs browser), so not checked today; no IndexNow sent, as no address changed.

- 31 Dec 2026 (Thu), scheduled run 06:51 Dubai: health check OK. Live site, robots.txt, sitemap.xml, llms.txt and /about return 200 in under 0.5 s; build passes with 171 pages; no repository changes from the build.
- 31 Dec 2026, Thursday guide job: no change needed. The four First guides are live, listed in the guides index and sitemap-guides.xml, and link to each other. Later guides stay closed until late January 2027 (a month after the First group); nothing opened.
- 31 Dec 2026: no new Needs Muneez or listing items. Search Console, Bing, IndexNow and the AI test still need the browser (Needs browser); the five short service answers wait for Saturday's AI-search job.
- 1 Jan 2027 (Fri), scheduled run 06:51 Dubai: health check OK. Live site, robots.txt, sitemap.xml, llms.txt, /about and two service pages return 200 in under 0.5 s; build passes with 171 pages; no repository changes from the build.
- 1 Jan 2027, Friday job: added one sourced local fact to the home page opening section (Dubai Municipality figure via Gulf News, 17 July 2026: 1,898 new food establishments in the first half of 2026, about 10 a day); commit e1b676f; live and checked on phone and desktop; sent to IndexNow (accepted). No second sourced fact found today, so food-suppliers and restaurant-suppliers wait for a later Friday. Needs Muneez unchanged; Needs browser items still open.
- 2 Jan 2027 (Sat), scheduled run 06:51 Dubai: health check OK. Live site, robots.txt, sitemap.xml, llms.txt, /about and /services/food-suppliers return 200 in under 0.5 s; build passes with 171 pages.
- 2 Jan 2027, Saturday AI-search job: direct answer published for /services/catering-supplies (63 words, commit 7f25f15) from section 2 facts only; live and checked; sent to IndexNow (accepted). Four service answers still use the short lead (kitchen equipment, cleaning, procurement, open a restaurant).
- 2 Jan 2027: no new Needs Muneez items. Listing follow-up still waiting for Muneez's yes; Search Console, Bing, IndexNow routine and the monthly AI test still need the browser (Needs browser).
