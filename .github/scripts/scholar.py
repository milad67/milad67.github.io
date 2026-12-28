"""Read the public profile once. Only replace a complete, validated snapshot."""
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
import os
import re
from tempfile import NamedTemporaryFile
from urllib.parse import urlparse, parse_qs
from urllib.request import Request, urlopen

PROFILE = 'i6WfrQ4AAAAJ'
URL = f'https://scholar.google.com/citations?user={PROFILE}&hl=en'
LABELS = ('Citations', 'h-index', 'i10-index')
ROOT = Path(__file__).resolve().parents[2]


def is_profile(url):
    endpoint = urlparse(url)
    return (endpoint.scheme == 'https' and endpoint.hostname == 'scholar.google.com'
            and endpoint.path == '/citations'
            and parse_qs(endpoint.query).get('user') == [PROFILE])


class Profile(HTMLParser):
    def __init__(self):
        super().__init__()
        self.canonical = ''
        self.name = []
        self.in_name = self.in_table = False
        self.row = self.cell = None
        self.rows = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'link' and a.get('rel') == 'canonical':
            self.canonical = a.get('href', '')
        if a.get('id') == 'gsc_prf_in':
            self.in_name = True
        if tag == 'table' and a.get('id') == 'gsc_rsb_st':
            self.in_table = True
        if self.in_table:
            if tag == 'tr':
                self.row = []
            if tag in ('td', 'th'):
                self.cell = []

    def handle_data(self, data):
        if self.in_name:
            self.name.append(data)
        if self.cell is not None:
            self.cell.append(data)

    def handle_endtag(self, tag):
        if tag == 'div':
            self.in_name = False
        if not self.in_table:
            return
        if tag in ('td', 'th') and self.cell is not None:
            self.row.append(' '.join(''.join(self.cell).split()))
            self.cell = None
        if tag == 'tr':
            self.rows.append(self.row)
            self.row = None
        if tag == 'table':
            self.in_table = False


def parse_profile(source):
    profile = Profile()
    profile.feed(source)
    profile.close()
    if not is_profile(profile.canonical) or ' '.join(''.join(profile.name).split()) != 'Milad Rostamian':
        raise ValueError('Unexpected profile or challenge page')
    rows = profile.rows
    if len(rows) != 4 or not all(len(r) >= 2 for r in rows) or rows[0][1] != 'All':
        raise ValueError('Incomplete table or missing all-time column')
    data = {}
    for label, raw, *_ in rows[1:]:
        if label not in LABELS or not re.fullmatch(r'(?:[0-9]{1,9}|[0-9]{1,3}(?:,[0-9]{3}){1,2})', raw):
            raise ValueError('Invalid metric')
        data[label] = int(raw.replace(',', ''))
    if len(data) != 3:
        raise ValueError('Missing or duplicated metric')
    cites, h, i10 = (data[key] for key in LABELS)
    if cites == 0 or h == 0 or h*h > cites or i10*10 > cites or (h < 10 and i10 > h) or (h >= 10 and i10 < h):
        raise ValueError('Empty or inconsistent metrics')
    return data


def fetch():
    request = Request(URL, headers={'User-Agent':'MiladRostamianPortfolio/1.0 (+https://milad67.github.io/)'})
    with urlopen(request, timeout=25) as response:
        if not is_profile(response.geturl()) or response.headers.get_content_type() != 'text/html':
            raise ValueError('Unexpected response')
        raw = response.read(2_000_001)
        if len(raw) > 2_000_000:
            raise ValueError('Unexpected response size')
        return raw.decode('utf-8')


def refresh(path, source, today):
    metrics = parse_profile(source)
    page = path.read_text(encoding='utf-8')
    match = re.findall(r'<aside class="stats">.*?</aside>', page, re.S)
    if len(match) != 1:
        raise ValueError('Expected exactly one metrics widget')
    current = changed = match[0]
    for label, value in metrics.items():
        pattern = r'(<dt>' + re.escape(label) + r'</dt><dd>)[0-9,]+(</dd>)'
        changed, count = re.subn(pattern, lambda m: f'{m[1]}{value:,}{m[2]}', changed)
        if count != 1:
            raise ValueError('Unexpected widget format')
    stamp = f'<time datetime="{today.isoformat()}">{today.day} {today:%B %Y}</time>'
    changed, count = re.subn(r'<time datetime="[0-9-]+">[^<]+</time>', stamp, changed)
    if count != 1:
        raise ValueError('Missing date')
    if changed != current:
        with NamedTemporaryFile('w', encoding='utf-8', dir=path.parent, delete=False) as tmp:
            tmp.write(page.replace(current, changed))
        try:
            os.chmod(tmp.name, path.stat().st_mode & 0o777)
            os.replace(tmp.name, path)
        finally:
            Path(tmp.name).unlink(missing_ok=True)
    return metrics


if __name__ == '__main__':
    print(refresh(ROOT / 'index.html', fetch(), datetime.now(timezone.utc).date()))

