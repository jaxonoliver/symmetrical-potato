#!/usr/bin/env python3
"""Inline css and js into dist/leonida-files.html (single file, no service worker)."""
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
html = (root / 'index.html').read_text()
html = html.replace('<link rel="manifest" href="manifest.webmanifest">\n', '')
html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', lambda m: '<style>\n' + (root / m.group(1)).read_text() + '\n</style>', html)
html = re.sub(r'<script src="([^"]+)"></script>', lambda m: '<script>\n' + (root / m.group(1)).read_text().replace('</script>', '<\\/script>') + '\n</script>', html)
out = root / 'dist'; out.mkdir(exist_ok=True)
(out / 'leonida-files.html').write_text(html)
print(len(html), 'bytes')
