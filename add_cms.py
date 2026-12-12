import re
from pathlib import Path

CONFIG = '<script src="supabase-config.js"></script>'
CMS = '<script src="cms-data.js"></script>'

def tag(name):
    return re.compile(r'<script\b[^>]*\bsrc=["\'](?:\./)?' + name + r'(?:\?[^"\']*)?["\'][^>]*>\s*</script>', re.I)

for page in sorted(Path('.').glob('*.html')):
    html = page.read_bytes().decode('utf-8')
    if 'announcement' not in html:
        print('skipped (no bar):', page.name)
        continue
    live = re.sub(r'<!--.*?-->', lambda m: ' ' * len(m.group()), html, flags=re.S)
    if tag(r'cms-data\.js').search(live):
        print('already done:   ', page.name)
        continue
    config = tag(r'supabase-config\.js').search(live)
    if config:
        i, new = config.end(), '\n' + CMS
    else:
        first = tag(r'(?:site-config|script)\.js').search(live)
        i = first.start() if first else live.lower().rfind('</body>')
        if i < 0:
            print('CHECK BY HAND:  ', page.name)
            continue
        new = CONFIG + '\n' + CMS + '\n'
    page.write_bytes((html[:i] + new + html[i:]).encode('utf-8'))
    print('updated:        ', page.name)
