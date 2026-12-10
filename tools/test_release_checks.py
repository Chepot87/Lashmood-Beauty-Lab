"""Guard the release invariants against specific, plausible regressions."""
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

from run_qa import release_checks


class ReleaseChecks(unittest.TestCase):
    def setUp(self):
        self.temp = TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        self.page = ('<meta name="robots" content="noindex, nofollow">'
                     '<link rel="icon" href="logo.png">'
                     '<div class="site-closing"><a href="https://ig.me/m/lashmood_beauty_lab" '
                     'target="_blank" rel="noopener noreferrer">Book</a><footer>Studio</footer></div>')
        self.write("index.html", self.page)
        self.write("other.html", self.page)

    def write(self, name, content):
        (self.root / name).write_text(content, encoding="utf-8")

    def errors(self):
        return release_checks(self.root, ["index.html", "other.html"])[0]

    def test_valid_closing(self):
        self.assertEqual(self.errors(), [])

    def test_different_closing(self):
        self.write("other.html", self.page.replace("Studio", "Other Studio"))
        self.assertTrue(any("differs" in e for e in self.errors()))

    def test_noindex_removed(self):
        self.write("index.html", self.page.replace("noindex, nofollow", "index, follow"))
        self.assertTrue(any("noindex" in e for e in self.errors()))

    def test_second_external_destination(self):
        self.write("index.html", self.page + '<a href="https://example.com">Other</a>')
        self.assertTrue(any("one external" in e for e in self.errors()))

    def test_repeated_booking_destination_allowed(self):
        self.write("index.html", self.page + '<a href="https://ig.me/m/lashmood_beauty_lab">Instagram</a>')
        self.assertEqual(self.errors(), [])

    def test_missing_booking_destination(self):
        self.write("index.html", self.page.replace('href="https://ig.me/m/lashmood_beauty_lab"', 'href="#main"'))
        self.assertTrue(any("one external" in e for e in self.errors()))

    def test_repeated_destination_still_requires_noopener(self):
        self.write("index.html", self.page + '<a href="https://ig.me/m/lashmood_beauty_lab" target="_blank">Instagram</a>')
        self.assertTrue(any("noopener" in e for e in self.errors()))

    def test_icon_removed(self):
        self.write("index.html", self.page.replace('<link rel="icon" href="logo.png">', ""))
        self.assertTrue(any("favicon" in e for e in self.errors()))

    def test_image_without_bilingual_description(self):
        self.write("index.html", self.page + '<img src="result.webp" alt="Result" width="400" height="250">')
        self.assertTrue(any("both language" in e for e in self.errors()))

    def test_duplicate_image_bytes(self):
        folder = self.root / "assets/images"
        folder.mkdir(parents=True)
        (folder / "first.webp").write_bytes(b"same image content")
        (folder / "second.webp").write_bytes(b"same image content")
        self.assertTrue(any("Duplicate image" in e for e in self.errors()))


if __name__ == "__main__":
    unittest.main()
