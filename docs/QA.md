# Lashmood QA

Run from the repository root with Python 3.10+ and Node.js; no package installation:

```sh
python -m unittest discover -s tools -p 'test_*.py' -v
python tools/run_qa.py
node --check assets/js/site.js
git diff --check
```

`tools/norvak_qa.py` and its 33 existing self-tests come from Norvak Web V3's offline Norvak QA v1.1 pilot. They check required pages, HTML/CSS references, anchors, duplicate IDs, social-image references when present and discovered JavaScript syntax. Those tests validate the checker, not 33 extra browser cases. `tools/norvak-qa.json` adapts the profile without imposing Norvak portfolio branding on a client site.

`tools/run_qa.py` adds identical closing markup, intentional noindex, favicon, one distinct external DM destination per page (repeated links to that same destination are allowed), image alt text/dimensions/language descriptions, safe new-tab links and duplicate image hashes. Ignored `_qa`, `_tools`, `_source-assets` folders are local research/backups and excluded from deployment-source checks.

GitHub Actions uses read-only permissions on pull requests, pushes to main and manual dispatch. It does not deploy, merge or contact clients. Branch protection is a separate setting.

## Browser gate

Test six pages × ES/EN × 320/390/622/768/1440 px. Check overflow, image loading, focus, menu/Escape, navigation, language persistence, gallery filters/buttons/arrow keys, comparison frames, closing consistency and console errors. Verify reduced-motion/forced-colors where emulation is available. Keep unperformed checks explicit.

Inspect all six gallery slides, especially the small 5D source. Each must remain contained without enlargement, with caption and controls reachable. Arrow keys work with focus on the gallery or previous/next controls.

Evidence belongs to the reviewed revision. Keep concise results and useful screenshots under `docs/evidence/`; temporary local captures stay ignored under `_qa/`. After publishing, verify the deployed commit, production paths/hashes and live navigation. Pages success alone is not QA.

A full booking, physical-device session, comprehensive accessibility assessment and historical secret scan are outside these checks. Public noindex pages are not access-controlled.
