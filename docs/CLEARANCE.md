# V1.8 — Clean Slate clearance

Base: `c1a9618cdb485c70291b77f2a63d69bebab61cbf`. Scope: Lashmood only. Prepared on a separate cleanup branch; publish after checks and diff review pass.

## Changes

- Preserve the previous local working copy before starting from current main.
- Remove retired component selectors and superseded preview/comparison declarations, retaining responsive, keyboard and touch states.
- Contain gallery images at native size or smaller in a consistent stage; no artificial detail generation.
- Support arrow keys from image stage and previous/next controls, with a bilingual hint.
- Replace Contact's repeated H1 and label the retained policies route as before-appointment information.
- Keep the shared closing identical on all six pages. Reuse the existing logo as favicon.
- Add offline QA, project invariants, checker self-tests, read-only CI and LF rules.
- Separate current content decisions from historical reports.

## Validation

Candidate checks completed: Norvak QA reports 6 pages, 111 local references, one distinct external destination, one JavaScript file and no findings; all 40 checker self-tests passed on the initial candidate (33 shared-checker tests plus 7 project-checker regressions, using synthetic fixtures; these are not browser or site interaction tests). All 15 existing images are retained without content changes. CSS shrank from 20,001 bytes; final byte counts are recorded in the PR.

The new browser run executed all 60 viewport/page/language cases with zero failures. Every gallery slide loaded without enlargement, keyboard arrows work from both stage and controls, and mobile menu/Escape and language persistence passed. Measured desktop geometry/fonts of the existing Home/Services/About components match the base. Browser error log is empty.

See [browser evidence](evidence/browser-clearance.json) for source hashes, exact scope and measurements, and [production manifest](evidence/production-sha256.json) for the 23 production files. Screenshots were reviewed in-session; no screenshot files or full accessibility certification are claimed. Media preferences were reviewed statically, not emulated. Publication and independent review are separate gates. See [independent review closure](REVIEW-CLOSURE.md) for the subsequent audit and follow-up checks.

## Boundaries

No new prices, policies, destinations or owner/client permissions are inferred. User-attested image authorization remains recorded. Final naming, business details, full booking, physical-device checks and comprehensive accessibility assessment remain separate. Noindex stays intentional; the preview remains public.
