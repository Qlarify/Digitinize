# HG progress — hg/website-revamp-private-notes (cut from local glm/website-revamp e35e3f4)

Loop 4 of 5 (his "All five", 26-11-2026). Branch only; not merged, not deployed, not pushed.

## 26-11-2026
- Added `insights/hospital-video-shoot-day-checklist/index.html` (1,137 words), a source-backed hospital shoot checklist covering roles, clinical approval, consent, privacy, shot lists, rooms, accessibility and edit handoff.
- Linked the guide from the insights hub, `sitemap.xml` and `llms.txt`; the hub now counts 13 published articles.
- Static checks passed: balanced article HTML, valid JSON-LD and sitemap XML, 52 local links checked, no missing targets or prohibited visible terms.
- Browser preview verified: one H1, all three public sources linked, no horizontal overflow. No server, push, merge or deploy used by the helper; the parent session used a local preview only.
- Review finding: `GLM-PROGRESS-04-website-revamp.md` and `GLM-QUALITY-PASS-W-D.md` sat in the site root, so Vercel would serve them at
  digitinize.com/GLM-PROGRESS-04-website-revamp.md (internal notes, preview URLs, session talk).
- Fix: both moved to `_internal/`; new `.vercelignore` keeps `_internal/`, every `*.md` (README, this file), `.claude/`, `.glm-round/`, `docs/`
  out of the upload. A new note dropped at the root as .md is excluded too.
- Not verified on a real deploy (no deploys from this loop). Check on his preview: /GLM-QUALITY-PASS-W-D.md and /README.md must 404.
- Note: `main` today also uploads README.md and .claude/launch.json (harmless content, but public). The same `.vercelignore` fixes main when this lands.
- The local glm/website-revamp has 25 commits not on origin; this branch carries them. Pushing it would publish them to GitHub (a branch, not the site) - left for his word.
