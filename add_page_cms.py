# Adds the CMS scripts to every page in this folder. Safe to run again: pages that already have them are left alone.
import re
from pathlib import Path

NEEDED = ['supabase-config.js', 'cms-data.js', 'page-cms.js']
skipped = []
for page in sorted(Path('.').glob('*.html')):
    html = page.read_bytes().decode('utf-8')
    live = re.sub(r'<!--.*?-->', lambda m: ' ' * len(m.group()), html, flags=re.S)
    missing = [n for n in NEEDED if not re.search(r'src=["\'](?:\./)?' + re.escape(n), live)]
    if not missing:
        print('already done:   ', page.name)
        continue
    end = live.lower().rfind('</body>')
    if end < 0:
        print('CHECK BY HAND:  ', page.name)
        continue
    lines = ''
    if 'page-cms.js' in missing and len(missing) == 1:
        lines = '<script src="page-cms.js"></script>\n'
    else:
        # supabase-config and cms-data must come before the page's own scripts; page-cms goes last
        first = re.search(r'<script\b[^>]*\bsrc=', live[:end], re.I)
        head = ''.join('<script src="%s"></script>\n' % n for n in NEEDED[:2] if n in missing)
        if head:
            at = first.start() if first else end
            html = html[:at] + head + html[at:]
            end += len(head)
        lines = '<script src="page-cms.js"></script>\n' if 'page-cms.js' in missing else ''
    html = html[:end] + lines + html[end:]
    page.write_bytes(html.encode('utf-8'))
    print('updated:        ', page.name)
