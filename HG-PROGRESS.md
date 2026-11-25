# HG progress — hg/w-e-fixes (cut from glm/w-e d10a177: six specialty playbooks + Hindi/Kannada tools)

Loop 4 of 5 (his "All five", 26-11-2026). Branch only; not merged, not deployed, not pushed.

## 26-11-2026 — review findings fixed
1. Price removed (D-0120: plan caps only proposed). hi/ and kn/ budget planners: JSON-LD `offers` (INR 150000) deleted; meta description,
   lede, price band and tier labels rewritten in Hindi / Kannada to "fixed price on an agreed rate card; travel at actual cost; send the plan for
   an exact quote". The "about ₹1 lakh" pilot price went too. No ₹ / लाख / ಲಕ್ಷ figure left on the branch.
2. Lead forms (8 pages: 6 playbooks + hi/kn planners): mailto POST fallback for no-JS, honeypot `leave_blank`, a privacy line in the page's
   language, and `tools/leadform.js` (language-aware link text) offering a prefilled email when /api/lead fails.
3. Playbook claims softened (gastro, IVF, neuro, onco, paeds, uro): no "half of gastro OPD", "minutes decide outcomes", "catch cancers early",
   "miss fewer cycles", "chooses your hospital for five years", "no cut, back to work Monday", "painless", "outperform English".
4. `.vercelignore` added (same as the other hg/ website branches).

## Open for him
- Hindi and Kannada rewrites were written here, not by a native speaker: a native check before publishing.
- "Reply within one working day" thank-you text kept (not a D-0120 term).
