# HG progress — hg/website-lead-magnets-fixes (cut from glm/website-lead-magnets e110792)

Loop 4 of 5 (his "All five", 26-11-2026). Branch only; not merged, not deployed, not pushed.

## 26-11-2026 — review findings fixed
1. Price removed (D-0120: plan caps are only proposed, not approved). budget-planner: JSON-LD `offers` (INR 150000) deleted; FAQ, meta
   description, price band and tier labels now say "fixed price on an agreed rate card" (the wording already live on main). The "about ₹1 lakh"
   pilot price went too (not approved either). content-plan-calculator: "start from ₹1.5 lakh per month" replaced the same way. No ₹ figure is left
   in tools/ (the hook bank's "₹0 test" line was rewritten as a claim fix).
2. Lead forms (22 pages): `method="post" action="mailto:info@digitinize.com" enctype="text/plain"`, so a no-JS submit never puts name/email in
   the URL; a hidden honeypot field `leave_blank` (filled = dropped silently, never sent); a privacy line under each form; and when /api/lead
   fails (it does today: the static site has no /api), `tools/leadform.js` adds "Open an email with these details filled in".
   Verified in a local preview: fallback link built, honeypot stops the fetch, no ₹ on the budget planner page.
3. Medical / outcome claims softened on the 8 specialty pages (body + FAQ + JSON-LD) and the reels hook bank: no "single most shared",
   "rehab enrolment climbs", "we treat in minutes", "it takes seven minutes", "catch cancers early", "no cut, back to work Monday",
   "half my patients are deficient", "₹0 test that predicts most heart attacks"; myths phrased as questions the doctor answers.
4. `.vercelignore` added (README.md, *.md, .claude/ stay off the site).

## 26-11-2026 — accessible hospital video resource
5. Added `tools/resources/hospital-video-accessibility.html` (1,024 article words): WCAG facts for captions, audio description,
   audio-only/video-only alternatives; NHS England's ask/record/flag/share/act/review workflow; clearly labelled production
   recommendations for captions, transcripts, plain language, approval and publishing. Four primary sources are linked in-page.
   The page uses the hardened mailto POST form, hidden `leave_blank` honeypot, privacy line, `/tools/leadform.js` fallback and a
   gated print button. Linked the guide from both indexes and added a sitemap URL. Browser verification: no mobile overflow or
   console errors; the prefilled-email fallback and print unlock work. Existing approved footnotes left unchanged.
   Branch only; not merged, not deployed, not pushed.

## Open for him
- "We reply within one working day" stays in the thank-you text: not a D-0120 term. Keep or drop?
- /api/lead does not exist on the static site: every submission falls to the email fallback until a form backend is chosen.
