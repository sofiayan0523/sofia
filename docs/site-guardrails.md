# Site CTA & Authority Guardrails

Last updated: 2026-06-04 / loop iteration 9

This document turns Actions 17 and 18 into a maintenance checklist. The site should route readers clearly without flattening Sofia's voice into a generic consultant page.

## Page Roles

| Route | Primary job | Primary CTA | Secondary CTA |
|---|---|---|---|
| `/` | Current roles, selected work, and contact routes | `/work/` | `/#contact` and `/speaker/#booking` |
| `/work` | Case studies and public projects | Three case study pages | Categorized project links |
| `/about` | Personal origin story | `/career/` | `/#contact` |
| `/career` | Current and earlier roles, speaking, press, and interview archive | `/work/` | `/#contact` |
| `/speaker` | Talks, workshops, and enquiries | `#booking` | `#topics` |
| `/ai-coworker-methodology` | Roles, examples, and a reusable playbook | `#canvas` | `/work/ai-workflows/` |
| `/blog` | Essays, search, and discovery | AI series and chronological post grid | Essay-specific related links |

## Blog Post CTA Rules

- The four featured essays link respectively to the AI workflow case, methodology, enterprise AI contact, or About, as defined in `src/data/writing.ts`.
- Other `ai-insights` posts should point to `/ai-coworker-methodology` first and `/speaker` second after the essay body.
- `travel` posts should point to `/about` first and `/blog` second. They should not route to `/speaker` by default.
- Future `thoughts` posts should choose based on the essay role:
  - founder / AI field note: `/ai-coworker-methodology` or `/speaker`
  - travel-work crossover: `/about` or `/blog`
  - provenance reflection: `/career` or a relevant Numbers / Capture source

## Authority Signal Rules

- Keep quantitative claims in pages that carry proof context, especially `/speaker`, `/career`, and source-backed posts.
- The two Numbers historical figures on the home page carry a visible team attribution and link to their context. Keep unverified quantities out of current promotional copy.
- Use public receipts, source links, or context notes instead of stacking proof metrics in every section.
- Keep playful and travel links separated from professional conversion paths.

## Voice Guardrails

- Prefer scene-first language: a meeting, an awkward question, a field failure, a travel detail.
- Avoid generic phrases such as one-stop solution, unlock growth, AI revolution, business transformation, or ranked-list framing.
- CTA labels should describe what the reader is trying to do, not only the page name.
- A good page should still sound like Sofia observing something before selling anything.

## Local Validation

```bash
npm run check:brand
```
