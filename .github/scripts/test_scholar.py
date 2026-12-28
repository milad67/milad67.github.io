from datetime import date
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

from scholar import ROOT, URL, refresh

EXAMPLE = f"""
<link rel="canonical" href="{URL}">
<div id="gsc_prf_in">Milad Rostamian</div>
<table id="gsc_rsb_st">
<thead><tr><th></th><th>All</th><th>Since 2021</th></tr></thead>
<tbody><tr><td><a>Citations</a></td><td>127</td><td>111</td></tr>
<tr><td>h-index</td><td>5</td><td>4</td></tr>
<tr><td>i10-index</td><td>3</td><td>1</td></tr></tbody></table>
"""


class MetricsTest(unittest.TestCase):
    def setUp(self):
        tmp = TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.path = Path(tmp.name) / "index.html"
        self.path.write_bytes((ROOT / "index.html").read_bytes())

    def test_all_time(self):
        values = refresh(self.path, EXAMPLE, date(2030, 3, 5))
        self.assertEqual(values, {"Citations": 127, "h-index": 5, "i10-index": 3})
        self.assertIn('datetime="2030-03-05">5 March 2030', self.path.read_text())
        for label, number in values.items():
            self.assertIn(f'<dt>{label}</dt><dd>{number}</dd>', self.path.read_text())

    def test_rejects_bad_data_without_touching_snapshot(self):
        old = self.path.read_bytes()
        for bad in ["Captcha", EXAMPLE.replace('Milad', 'Other'),
                    EXAMPLE.replace('i6WfrQ4AAAAJ','wrong'),
                    EXAMPLE.replace('All', 'Since 2021'),
                    EXAMPLE.replace('127', '0'),
                    EXAMPLE.replace('127', '12'),
                    EXAMPLE.replace('127', 'N/A'),
                    EXAMPLE.split('i10-index')[0]]:
            with self.assertRaises(ValueError):
                refresh(self.path, bad, date(2030, 3, 5))
            self.assertEqual(self.path.read_bytes(), old)


if __name__ == "__main__":
    unittest.main()

