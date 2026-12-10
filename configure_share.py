#!/usr/bin/env python3
"""Run: python configure_share.py https://YOUR-PUBLIC-SITE/REPO/"""
import sys,re,html
from pathlib import Path
from urllib.parse import urlsplit,urljoin
if len(sys.argv)!=2: raise SystemExit(__doc__)
u=sys.argv[1].strip(); q=urlsplit(u)
if q.scheme!='https' or not q.netloc or q.query or q.fragment: raise SystemExit('Provide the exact HTTPS Pages URL without query or fragment.')
if not q.path.endswith('/') and not q.path.endswith('.html'): u+='/'
image=html.escape(urljoin(u,'share-preview.png'),quote=True); page=html.escape(u,quote=True)
for filename in ('index.html','mobile-update.html'):
 p=Path(__file__).with_name(filename); s=p.read_text(encoding='utf-8')
 for key in ('og:image','twitter:image'):
  s=re.sub(r'(<meta (?:property|name)="'+re.escape(key)+r'" content=")[^"]*(")',lambda m:m[1]+image+m[2],s,count=1)
 s=re.sub(r'<meta property="og:url"[^>]*>\s*','',s,count=1)
 s=s.replace('<meta property="og:type"',f'<meta property="og:url" content="{page}">\n<meta property="og:type"',1)
 p.write_text(s,encoding='utf-8'); print('Configured:',u)
