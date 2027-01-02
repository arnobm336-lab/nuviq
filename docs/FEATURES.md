# Opt-in design features

Foundation commit: flags in `config/features.ts` (all default **false**), shared hooks in `lib/hooks.ts`, mono font utility `.nq-mono`. No visible UI change.
Full-rollback point: commit `c61a374` (state before this foundation; tag `pre-upgrade` to be created on GitHub by the repo owner — Muse's connector cannot create tags/branches).

| Feature | Flag | Branch | Files | Revert |
|---|---|---|---|---|
| Foundation | — | main | `config/features.ts`, `lib/hooks.ts`, `docs/FEATURES.md`, `app/layout.tsx`, `app/globals.css` | git revert |
| Viewfinder hero | `viewfinderHero` | main | `components/features/viewfinder-hero/`, mount in `app/page.tsx` | flag off |
| Studio light | `studioLight` | main | `components/features/studio-light/`, mount in `app/layout.tsx` | flag off |
| Before/After | `beforeAfter` | main | `components/features/before-after/`, `lib/beforeAfter.ts`, mount in `app/page.tsx` | flag off |
| Prompt-to-film strip | `promptStrip` | main | `components/features/prompt-strip/`, `lib/promptStrip.ts` | flag off |
| Bento services | `bentoServices` | main | `components/features/bento-services/`, mount in `app/page.tsx` | flag off |
| Pinned process | `pinnedProcess` | main | `components/features/pinned-process/` | flag off (old section returns) |
| Quote calculator | `quoteCalculator` | main | `components/features/quote-calculator/`, `lib/pricing.ts`, mount in `app/page.tsx` | flag off |
| Reels carousel | `reelsCarousel` | main | `components/features/reels-carousel/` | flag off (old section returns) |
| Case-study stack | `caseStack` | main | `components/features/case-stack/` | flag off |
| Film grain | `filmGrain` | main | `components/features/film-grain/`, mount in `app/layout.tsx` | flag off |

## Revert levels
1. Set the flag to `false` (or remove the `NEXT_PUBLIC_FEATURE_*` env var) — page restored exactly.
2. `git revert <commit>` for that feature's single commit.
3. Delete the `feat/<feature-name>` branch before merging.
4. `git reset --hard pre-upgrade` (commit `c61a374`), or promote the previous deployment.

## Placement map (landing page order after all features)
Hero (viewfinder overlay) > brand logos > spotlight film > Most viewed films > Before/After > Prompt-to-film strip > Reels carousel > Bento services > Case-study stack > Comparison table > Pinned process > Quote calculator > Testimonials > FAQ > final CTA.
