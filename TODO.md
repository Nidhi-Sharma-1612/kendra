# Gatlinburg Adventure Cabins: to-do

Last updated: 2026-12-23. Everything from Kendra's December change lists is done and live on kendra.weblaucher.com.

## Waiting on Kendra
- [ ] **Domain access** for agatlinburgcabin.com (she's arranging it; blocks launch).
- [ ] **Arrival instructions**: fill the 22 `[PLACEHOLDER]`s in `data/arrival.ts` (+ photos in `public/images/arrival/`). The page `/arrival-wf7k2m` is built, hidden and noindex.
- [ ] **Guest reviews** (she's sending them): add word for word to `data/reviews.ts`; never edit or invent.
- [ ] **Confirm** specials booking: midweek by phone/text only; week special booked online, then call.
- [ ] **Social links** (`data/site.ts` → `social`).
- [ ] **Akia `hotel_name`** for this site (`components/layout/AkiaChat.tsx` still says "Creekwalk Inn and Cabins").

## Our side
- [ ] **robots.txt** (`app/robots.ts`): point to the sitemap; don't list the arrival page.
- [ ] **SEO options** write-up we owe Kendra.

## Launch (after domain access)
- [ ] Decide hosting: stay on the current Coolify server, or move to Hostinger (needs a Node.js plan).
- [ ] Copy environment variables to the host (admin panel API URL/key, Resend).
- [ ] **Resend** for the contact form: verify the domain, add `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`. Without them the form runs in demo mode.
- [ ] Point agatlinburgcabin.com and www at the site (DNS).
- [ ] Set the GitHub variable `SITE_URL` to the new domain for the warm-rates workflow.
- [ ] Post-launch checks: old WordPress URLs redirect (`next.config.ts`), Book now → WebRez (cabin, dates, guests), contact form sends, live rates and search, admin "Refresh site", every page at 375 / 768 / 1024 / 1440.
- [ ] Ask Kendra to set the WebRez Home button to agatlinburgcabin.com (if it was pointed at the temporary domain).
- [ ] Send Kendra the arrival guide link once it's filled in, for her WebRez confirmation email.

## Vacay (same client)
- [ ] Same-day check-in in search suggestions: OK, or start suggestions from tomorrow? (Asked Kendra.)
- [ ] Valentine's special timing (admin Start/End date); no answer yet.
- [ ] Separate Akia form for her other locations; waiting on Kendra.
