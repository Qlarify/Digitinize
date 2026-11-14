# Analytics tracking plan (2026-11-14)

Status: no tracker is installed. The page pushes click events to `window.dataLayer` (see `site.js`). Nothing leaves the browser until a tag manager or analytics script is added. No cookies are set by the site today.

## 1. Questions the data must answer
For a B2B agency selling to hospital marketing teams, volume is small, so every question is about decisions:
1. Which sources bring the visitors who contact us (LinkedIn posts, outbound email, search, direct)?
2. Do visitors reach the contact section, and do they act (email, phone call, LinkedIn)?
3. Which calls to action work: hero "Book a 20-minute call", the plan buttons, or the nav button?
4. Do visitors read services and work, or leave at the hero?
5. Are people from India, and from Bengaluru specifically, the ones arriving?
6. Does the page work on phones (most hospital managers open links from WhatsApp or email on mobile)?

## 2. Event table
Naming: lowercase object_action. Properties stay the same on every event.

| Event | Trigger | Properties | Where it fires |
|---|---|---|---|
| cta_clicked | Any `.btn` that points to #contact or #services | location, link_text | nav, nav_mobile, hero, plans_per_shoot, plans_monthly, plans_edit_subtitles |
| email_link_clicked | mailto link | location, link_text | contact, careers, footer |
| phone_link_clicked | tel link | location, link_text | contact |
| social_link_clicked | LinkedIn or Instagram link | location, link_text | contact, footer |
| outbound_link_clicked | Link to qlarify.health | location, link_text | sister_card, footer |

Key conversions (judgement): email_link_clicked and phone_link_clicked. A mailto or tel click is not a sent mail or a connected call, so call them "contact intents". The site has no form, so true form conversions cannot be measured.

Not yet built, add when a tag manager exists: scroll depth to #contact, FAQ opens, section views. Not needed to start.

## 3. UTM convention
Lowercase, hyphens, no spaces. Always the same five keys.
- utm_source: linkedin, email, whatsapp, qlarify
- utm_medium: social, outbound, referral
- utm_campaign: short name plus month, e.g. `hospital-chains-2026-12`
- utm_content: the variant, e.g. `post-doctor-videos`, `mail-1`
- utm_term: leave empty (paid search only)

Examples:
- LinkedIn post: `https://digitinize.com/?utm_source=linkedin&utm_medium=social&utm_campaign=doctor-videos-2026-12&utm_content=post-1`
- Outbound email: `https://digitinize.com/?utm_source=email&utm_medium=outbound&utm_campaign=hospital-chains-2026-12&utm_content=mail-1`
Keep a sheet of every tagged link used.

## 4. GA4 + GTM versus Plausible
| | GA4 + GTM | Plausible |
|---|---|---|
| Cost | Free | Paid monthly (price to check on their site) |
| Cookies and consent | Sets cookies by default; consent banner usually needed for EU visitors; India's DPDP Act also applies to personal data | Cookieless; usually no banner (confirm with whoever advises on compliance) |
| Setup effort | Higher: account, property, container, triggers for each event | Low: one script tag, custom events by class or JS |
| Reads our dataLayer | Yes, natively | Needs a small change in site.js to call plausible() |
| Depth | Funnels, audiences, ad linking | Simple dashboards, goals, UTM reports |

Recommendation (by judgement, not by data): with a one-page site and low traffic, Plausible, or GA4 only if Google Ads or Search Console reporting inside GA4 is wanted. Nobody has measured our traffic, so this could change once we know it. If GA4 is chosen, still use GTM so tags can change without code edits.

## 5. What Zeeshan must create or decide
1. Which tool: GA4 + GTM, or Plausible.
2. The account and property or site (his login; ownership with the company, not a personal account).
3. Whether a consent banner is wanted. GA4 usually needs one; Plausible usually does not.
4. Which two events count as conversions (suggested: email_link_clicked, phone_link_clicked).
5. A Search Console property for digitinize.com (domain verification via DNS).
6. Who reviews the numbers and how often (suggested: monthly).
Once he picks, the next step is a small change: add the container or script tag in the head, map dataLayer events to tags, test in preview mode.
