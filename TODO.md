# Gatlinburg Adventure Cabins: to-do

Last updated: 2026-12-03

## Kendra's changes (message of 2026-12-03): sections 1–5 DONE locally on 2026-12-03 (not yet deployed)
Only the three "Questions for Kendra" below are still open.

### 1. Homepage hero (`components/home/Hero.tsx`)
- [ ] Small print at the top: **"Gatlinburg Adventure Cabins on Wildflower Wilderness Preserve"** (replaces "Wildflower Wilderness · near Gatlinburg, Tennessee").
- [ ] Headline: **"A Little Wild."** then, italic, **"Wonderfully Secluded."** (replaces "Stay among the *wildflowers.*").
- [ ] Tagline: "Twelve rustic cabins on a thirty-acre **river** preserve in the Smokies, designed and built for nature and romance."

### 2. Cabin names wording
- [ ] Homepage "Twelve hideaways" intro (`components/home/CabinsShowcase.tsx`): replace "…each named for a flower that grows on the mountain" with
  "Twelve rustic mountain hideaways, each with its own name inspired by the flowers, forests, and natural beauty of the Smokies."
- [ ] Same idea elsewhere (names are flowers *and* forest, e.g. Pine Needle): the "*each its own wildflower*" accent on the homepage and /cabins, and the Preserve page's "Every cabin is named *for a mountain plant*".

### 3. Policies and the same facts elsewhere
- [ ] **Mountain roads:** use Kendra's paragraph (2WD fine most of the year; 4WD and/or chains may be needed in rain, mud, ice or snow; guests responsible for a suitable vehicle).
  Update: `app/policies/page.tsx`, `data/site.ts`, cabin page Things to know, homepage Explore line, winter guide post.
- [ ] **Firewood:** "Please bring your own firewood" (not "ask us"). `app/policies/page.tsx`.
- [ ] **Age & guests:** primary renter 18+ (children are allowed); **studios have a strict 2-guest maximum regardless of age** (no couple + child); Mountain Laurel for families.
  Update: policies "Age & families", cabin page house rules ("Built for two adults" → strict 2 guests, any age), search guest note, /cabins notes.

### 4. Specials: only Kendra's three, nothing "waiting in the cabin"
- [ ] Replace `data/specials.ts` with:
  1. **Five Nights. One Beautiful Beginning.** Private elopement, $599 ceremony add-on, 5+ nights, log chapel at Creekwalk Inn at Whisperwood Farm; inquire via contact.
  2. **Midweek Mountain Escape.** $499 for 4 nights, Sun check-in → Thu check-out, January–June, holiday weeks excluded, **phone/text only, not bookable online**.
  3. **A Week Away in the Wilderness.** Stay 7, pay 6 (free night = lowest rate); holiday weeks, July and October excluded; can't combine.
- [ ] Remove the whole Add-ons section from /specials, and the hero line "we'll take care of the details".
- [ ] Remove add-on mentions elsewhere: homepage Celebrations ("We can arrange: roses…", "we'll have the cabin ready", "help set the scene"), romantic-weekend guide post paragraph, /specials meta description, contact form topic and footer label "Specials & add-ons" → "Specials".
- [ ] Homepage Celebrations section: re-point to the elopement special.

### 5. Drive times (`data/site.ts` → `nearby`)
- [ ] National Park **20–30 min**, Gatlinburg 25 min, Pigeon Forge 25 min, Knoxville airport **1.5 hr**.

### Questions for Kendra
- [ ] Elopement: a photo of the log chapel at Creekwalk Inn at Whisperwood Farm?
- [ ] Midweek $499: does it apply to every cabin, including Mountain Laurel?
- [ ] 7-for-6: does WebRez apply it automatically online, or do guests need to call?

## Vacay specials page (Kendra's answers, 2026-12-03)
Text lives in the admin panel (Specials → enhancements); the code defaults in
`vacaytothesmokies/components/specials/RoomEnhancements.tsx` only show when the admin field is empty. Change both.
- [ ] **Booked guests only, 72 hours ahead:** button "Order Room Enhancements" → make clear it's for guests with a booking
  (e.g. "Booked guests: order enhancements"), and say so in the intro text.
- [ ] **Small print:** "Please order at least 3 days prior to your arrival." and
  "A $25 delivery fee and applicable tax are due when you purchase the package." (replaces "…2 days…" and "…added at checkout").
- [ ] **Valentine's Day Special:** no answer yet. Suggest scheduling it (admin Start/End date, e.g. Jan 15 – Feb 14) and ask her to confirm.
- [ ] Photos: no answer; nothing to do.

## Later (agreed, not started)
- [ ] **Smoky Mountain Guide in the weblaucher admin**, so Kendra can write and edit posts herself.
  Copy Vacay's setup (`vacaytothesmokies/lib/cms.ts`, `lib/blog-cms.ts`): add this site to the admin
  panel, set `ADMIN_PANEL_API_URL` / `ADMIN_PANEL_API_KEY`, fetch posts from the admin and keep
  `data/guide.ts` as the fallback when the admin is unreachable.
- [ ] **robots.txt** for this site (`app/robots.ts`, pointing to the sitemap; don't list the arrival page).
- [ ] **Vacay: robots.txt and sitemap.xml** (both 404 today; Kendra asked). Sitemap should list cabins and blog posts from the admin.

## Still waiting on Kendra (not in her latest message)
- [ ] **Arrival booklet**: fills every `[PLACEHOLDER]` in `data/arrival.ts`, plus a photo of each turn in `public/images/arrival/`.
- [ ] **Cabin descriptions**, one per cabin (all studios share the same text for now).
- [ ] **Akia `hotel_name`**: confirm "Creekwalk Inn and Cabins" is right for this site (`components/layout/AkiaChat.tsx`).
- [ ] **Guide posts**: review the four drafts in `data/guide.ts`; re-check park details against nps.gov.
- [ ] **Guest reviews**: real reviews with permission for `data/reviews.ts` (the /reviews page and footer link appear once there's one).
- [ ] **Social links** (Facebook, Instagram), if any.
- [ ] **WebRez:** change the "Home" link from creekwalkinn.com to agatlinburgcabin.com; ask whether a per-cabin booking link exists.
- [ ] **Domain access** for agatlinburgcabin.com, to verify it in Resend for the contact form.

## Move to GoDaddy (domain) + Hostinger (hosting)
The site is on the temporary domain kendra.weblaucher.com until then.
- [ ] **Hostinger plan must run Node.js** (Business/Cloud "Node.js apps" or a VPS). Basic shared hosting won't run this Next.js site.
- [ ] Copy the environment variables to Hostinger (admin panel API URL/key; Resend settings once set up).
- [ ] At GoDaddy, point agatlinburgcabin.com (and www) to Hostinger (needs Kendra's domain access).
- [ ] After the move, check: live rates and search, Book now → WebRez, old-URL redirects, contact form, admin "Refresh site".
- [ ] Pre-warm WebRez rates on a schedule (GitHub Actions calling a warm-up route) so first visits aren't slow; update its URL after the move.

## Before launch
- [ ] **Resend for the contact form**: add `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`
  (a domain verified in Resend) to the host. Without the key, the form runs in demo mode and sends nothing.
- [ ] Redeploy kendra.weblaucher.com (latest local work: search availability calendar, results flow).
- [ ] Send Kendra the arrival guide link (`/arrival-wf7k2m`) once it's filled in, for her WebRez confirmation email.
- [ ] Final pass: every page at 375 / 768 / 1024 / 1440, Lighthouse, booking links through to WebRez.
- [ ] Point agatlinburgcabin.com at the new site; check the old-URL redirects in `next.config.ts`.
