# Lashmood Beauty Lab — V1.8 clearance

**Live website:** [Lashmood Beauty Lab](https://chepot87.github.io/Lashmood-Beauty-Lab/)

Six-page Spanish-first static website with an English toggle, shared CSS/JavaScript, and no framework or production package dependencies. Built by Norvak Web.

## Pages

- `index.html` — introduction and aligned work previews
- `servicios.html` — reported lash/brow services, availability by message
- `galeria.html` — filters, keyboard controls and honest comparison frames
- `dayanara.html` — artist introduction and user-selected portrait
- `contacto.html` — appointment/contact information
- `politicas.html` — before-appointment information, without invented policies

All pages share the same booking band, artwork, gentle interaction and footer, with one external DM destination per page. Noindex is intentional during review. The site is public, not access-controlled.

## Work and verify

Use Python 3.10+ and Node.js. No package installation:

```sh
python -m http.server 8765 --bind 127.0.0.1
python -m unittest discover -s tools -p 'test_*.py' -v
python tools/run_qa.py
node --check assets/js/site.js
git diff --check
```

Open `http://127.0.0.1:8765/`. See [QA scope](docs/QA.md) for offline and browser gates. GitHub Actions checks PRs and pushes to main with read-only permissions; it does not deploy or merge.

Start from current main, use a focused branch, review the diff and QA evidence, then verify publication and synchronize the local checkout. `.editorconfig` and `.gitattributes` define UTF-8/LF formatting. Research, backups and temporary previews are ignored.

## Current state and records

- [Current asset mapping and content decisions](docs/CURRENT-STATE.md)
- [Clearance scope and validation](docs/CLEARANCE.md)
- [Historical release records](docs/README.md)

The existing logo/name are the approved experimental concept, not a claim of verified final branding. Owner-image use is authorized by the user's attestation; work uses cropped details rather than recognizable full client faces. No prices, testimonials, hours or policies are invented. Full booking completion, physical-device testing and final business details remain separate checks.
