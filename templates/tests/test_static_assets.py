"""What the asset route publishes for a design-system page (upload_static_assets.stage):
besides the component stylesheet and fonts.css, the OS-auto dark block as its own stylesheet,
theme.js and the optional scripts pages load. Stdlib only."""
import re
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
import build_components_css as b  # noqa: E402
import upload_static_assets as u  # noqa: E402

ROOT = Path(u.ROOT)


class TestStagedRoute(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls._dir = tempfile.TemporaryDirectory()
        cls.staged = Path(cls._dir.name)
        u.stage(str(cls.staged))

    @classmethod
    def tearDownClass(cls):
        cls._dir.cleanup()

    def test_scripts_a_page_loads_are_published_unchanged(self):
        for name in ("theme.js", "tooltip.js", "copy.js"):
            self.assertEqual((self.staged / name).read_bytes(), (ROOT / "docs" / name).read_bytes(), name)

    def test_os_dark_is_the_block_the_component_stylesheet_drops(self):
        canonical = (ROOT / "docs" / "design-system.css").read_text(encoding="utf-8")
        dark = (self.staged / "design-system-os-dark.css").read_text(encoding="utf-8")
        components = (self.staged / "design-system-components.css").read_text(encoding="utf-8")
        blocks = [dark[s:e] for s, e, _ in b.top_level_blocks(dark)]
        self.assertTrue(blocks)
        for block in blocks:
            self.assertRegex(block, r"^@media[^{]*prefers-color-scheme: dark")
            self.assertIn(block, canonical)
        # Together the two stylesheets hold every rule of design-system.css.
        rules = lambda css: sorted(re.sub(r"\s+", " ", css[s:e]) for s, e, _ in b.top_level_blocks(css))
        self.assertEqual(rules(components + dark), rules(canonical))

    def test_the_component_stylesheet_is_unchanged(self):
        canonical = (ROOT / "docs" / "design-system.css").read_text(encoding="utf-8")
        self.assertEqual((self.staged / "design-system-components.css").read_text(encoding="utf-8"),
                         b.generate(canonical))


if __name__ == "__main__":
    unittest.main()
