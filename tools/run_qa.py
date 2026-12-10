"""Run offline Norvak QA plus Lashmood's shared-layout and asset checks."""
import hashlib
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import sys

import norvak_qa


ROOT = Path(__file__).resolve().parent.parent


class Content(HTMLParser):
    def __init__(self):
        super().__init__()
        self.images = []
        self.external_links = []
        self.robots = None
        self.icon = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "img":
            self.images.append(a)
        if tag == "a" and a.get("href", "").startswith("https:"):
            self.external_links.append(a)
        if tag == "meta" and a.get("name") == "robots":
            self.robots = a.get("content", "")
        if tag == "link" and a.get("rel") == "icon":
            self.icon = True


def release_checks(root, pages):
    errors, closings = [], []
    for page in pages:
        source = (root / page).read_text(encoding="utf-8")
        parsed = Content()
        parsed.feed(source)
        if not parsed.robots or "noindex" not in parsed.robots:
            errors.append(f"{page}: preserve intentional noindex during review")
        if not parsed.icon:
            errors.append(f"{page}: missing favicon declaration")
        expected = "https://ig.me/m/lashmood_beauty_lab"
        if {a["href"] for a in parsed.external_links} != {expected}:
            errors.append(f"{page}: expected one external booking destination")
        for a in parsed.external_links:
            if a.get("target") == "_blank" and "noopener" not in a.get("rel", ""):
                errors.append(f"{page}: external new-tab link missing noopener")
        for img in parsed.images:
            if not all(img.get(k) for k in ("alt", "width", "height")):
                errors.append(f"{page}: image needs descriptive alt and dimensions")
            if img.get("alt") != "Lash Mood Beauty Lab" and not all(
                    img.get(k) for k in ("data-alt-es", "data-alt-en")):
                errors.append(f"{page}: image needs both language descriptions")
        closing = re.search(r'<div class="site-closing">.*?</footer></div>', source, re.S)
        if not closing:
            errors.append(f"{page}: missing common closing")
        else:
            closings.append(closing.group())
    if len(set(closings)) != 1:
        errors.append("Shared booking band/footer differs between pages")
    hashes = {}
    for asset in sorted((root / "assets/images").rglob("*")):
        if asset.suffix.lower() not in {".png", ".webp", ".jpg", ".jpeg", ".ico"}:
            continue
        digest = hashlib.sha256(asset.read_bytes()).hexdigest()
        if digest in hashes:
            errors.append(f"Duplicate image content: {hashes[digest]} and {asset.relative_to(root)}")
        hashes[digest] = str(asset.relative_to(root))
    return errors, len(hashes)


def main():
    # These are ignored local research/backups, never deployment source.
    norvak_qa.SKIP_DIRS.update({"_qa", "_tools", "_source-assets"})
    config = json.loads((ROOT / "tools/norvak-qa.json").read_text(encoding="utf-8"))
    result = norvak_qa.audit(ROOT, config)
    errors, images = release_checks(ROOT, config["required_pages"])
    result["errors"].extend(errors)
    result["unique_images"] = images
    print(json.dumps(result, indent=2, ensure_ascii=False))
    return bool(result["errors"])


if __name__ == "__main__":
    sys.exit(main())
