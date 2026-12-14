#!/usr/bin/env python3
"""Validate metadata, JSON-LD and sitemap targets in the generated public package."""
import json
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1] / 'public'
BASE = 'https://www.construccionsegura.org.pe'

class Page(HTMLParser):
    def __init__(self):
        super().__init__(); self.h1 = 0; self.canonical = []; self.descriptions = []; self.blocks = []; self.block = None
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'h1': self.h1 += 1
        if tag == 'link' and a.get('rel') == 'canonical': self.canonical.append(a.get('href'))
        if tag == 'meta' and a.get('name') == 'description': self.descriptions.append(a.get('content'))
        if tag == 'script' and a.get('type') == 'application/ld+json': self.block = ''
    def handle_data(self, data):
        if self.block is not None: self.block += data
    def handle_endtag(self, tag):
        if tag == 'script' and self.block is not None:
            self.blocks.append(json.loads(self.block)); self.block = None

def main():
    urls = []
    for file in ('sitemap.xml', 'sitemap-legal.xml'):
        tree = ET.parse(ROOT / file)
        urls.extend(n.text for n in tree.findall('.//{http://www.sitemaps.org/schemas/sitemap/0.9}loc'))
    assert len(urls) == len(set(urls)), 'Duplicate sitemap URLs'
    for url in urls:
        parsed = urlsplit(url)
        assert parsed.scheme == 'https' and parsed.netloc == urlsplit(BASE).netloc, url
        path = ROOT / (parsed.path.lstrip('/') or 'index.html')
        page = Page(); page.feed(path.read_text())
        assert page.h1 == 1, f'{path}: expected one H1'
        assert page.canonical == [url], f'{path}: canonical mismatch {page.canonical}'
        assert len(page.descriptions) == 1 and page.descriptions[0], f'{path}: description missing'
    for name in ('index.html','nosotros.html','contacto.html','servicios.html','visita-tecnica-obra-lima.html','saneamiento-fisico-legal.html'):
        page = Page(); page.feed((ROOT / name).read_text())
        graph = next(b['@graph'] for b in page.blocks if '@graph' in b)
        assert any(n['@id'] == BASE + '/#sitio' for n in graph), name
        assert any(n['@type'] in ('WebPage','AboutPage','ContactPage') for n in graph), name
    robots = (ROOT / 'robots.txt').read_text()
    assert 'Sitemap: ' + BASE + '/sitemap.xml' in robots
    print(f'SEO checks passed: {len(urls)} sitemap URLs, six linked page graphs; JSON-LD parses.')

if __name__ == '__main__': main()
