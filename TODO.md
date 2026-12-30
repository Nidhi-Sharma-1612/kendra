# Gatlinburg Adventure Cabins: to-do

Last updated: 2026-12-30. Everything from Kendra's December change lists is done and live on kendra.weblaucher.com.

## Waiting on Kendra
- [ ] **Domain access** for agatlinburgcabin.com (she's arranging it; blocks launch).
- [ ] **Arrival instructions**: fill the 22 `[PLACEHOLDER]`s in `data/arrival.ts` (+ photos in `public/images/arrival/`). The page `/arrival-wf7k2m` is built, hidden and noindex.
- [ ] **Guest reviews** (she's sending them): add word for word to `data/reviews.ts`; never edit or invent.
- [ ] **Confirm** specials booking: midweek by phone/text only; week special booked online, then call.
- [ ] **Social links** (`data/site.ts` → `social`).
- [ ] **Akia `hotel_name`** for this site (`components/layout/AkiaChat.tsx` still says "Creekwalk Inn and Cabins").

## Launch (after domain access)
- [ ] Decide hosting: stay on the current Coolify server, or move to Hostinger (needs a Node.js plan).
- [ ] Copy environment variables to the host (admin panel API URL/key, Resend).
- [ ] **Contact form email.** Without it the form runs in demo mode. Today it supports Resend (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, domain verified in Resend).
  Alternative: port Vacay's SMTP sending (Nodemailer). agatlinburgcabin.com mail is on Rackspace (MX emailsrvr.com), so that would be secure.emailsrvr.com:465 with a mailbox login from Kendra.
- [ ] Point agatlinburgcabin.com and www at the site (DNS).
- [ ] Set the GitHub variable `SITE_URL` to the new domain for the warm-rates workflow.
- [ ] Post-launch checks: old WordPress URLs redirect (`next.config.ts`), Book now → WebRez (cabin, dates, guests), contact form sends, live rates and search, admin "Refresh site", every page at 375 / 768 / 1024 / 1440.
- [ ] Ask Kendra to set the WebRez Home button to agatlinburgcabin.com (if it was pointed at the temporary domain).
- [ ] Send Kendra the arrival guide link once it's filled in, for her WebRez confirmation email.

## Vacay (same client)
- [ ] **Contact form email:** SMTP vars are set in Coolify, but Gmail rejects the login (`535-5.7.8 Username and Password not accepted`): the App Password doesn't match `SMTP_USER`. Asked Kendra which account she created it in, and whether reservations@ is its own account or an alias. Then fix `SMTP_USER`/`SMTP_PASS` (+ `CONTACT_TO_EMAIL=reservations@vacaytothesmokies.com` if the sender differs) → redeploy → one live test message; confirm `contact_form_success` fires.
- [ ] **Cross-domain:** the marketing team saved vacaytothesmokies.com + ownerrez.com in GA4, but it isn't active on the site: the GTM container never loads the G-YYJ63J4BFH Google tag config, so links to ownerrez.com get no `_gl`. Asked them to fire a Google tag (G-YYJ63J4BFH) on Initialization – All Pages and publish. Then add the linker to the Book Now redirect (`components/booking/OwnerRezBookingWidget.tsx`, `window.location.assign`) and test the path to OwnerRez checkout.
- [ ] **Marketing team:** trigger `generate_lead` from `contact_form_success` (it currently fires on failed submits too).
- [ ] Same-day check-in in search suggestions: OK, or start suggestions from tomorrow? (Asked Kendra.)
- [ ] Valentine's special timing (admin Start/End date); no answer yet.
- [ ] Separate Akia form for her other locations; waiting on Kendra.

## Server (Coolify, srv1965777)
- [ ] **Backup alerts:** Coolify → Notifications → Email. Send from a Design by Dial company account (else own Gmail + App Password; smtp.gmail.com:465, SSL/TLS, username = the same account). Recipients: me + manager. Tick **Backup Failure** (and Server Unreachable / Disk Usage if listed), leave Backup Success off, send a test.
- [ ] Check the first scheduled run of the admin-panel-db backup (Dec 31, ~03:00 UTC) and Hostinger's Dec 30 weekly backup.

Backups in place (Dec 30): Hostinger weekly server backups (last 2 kept, stored off the server); admin-panel-db daily at 03:00 UTC, 14 kept locally (test run OK, 153 KB).

Done (Vacay, Dec 2026): Kendra added GA to OwnerRez (loads in the booking widget; OwnerRez sends purchase events, so no Measurement Protocol fallback); `/booking/confirmed` removed (redirects home); demo mode no longer thanks guests for unsent messages.
