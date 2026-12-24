"""Check the actual B homepage on a local `next start`: SEO tags, H1, legacy anchors, T1b pieces, internal links and images."""
import re,sys,urllib.request,html
B=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:3100'
s=urllib.request.urlopen(B+'/').read().decode()
def one(p):
    m=re.search(p,s);return html.unescape(m.group(1)) if m else None
print('title',one(r'<title>(.*?)</title>'))
print('canonical',one(r'<link rel="canonical" href="([^"]+)"'))
print('hreflang',sorted(set(re.findall(r'hrefLang="([^"]+)"',s))))
print('h1',re.sub('<[^>]+>','',one(r'<h1[^>]*>(.*?)</h1>') or ''))
A=['journey-gift','secret-local','founder','experiences','central-vietnam-tours','phu-quoc-tours','travelers','happy-travelers','tickets','local-tips','google-reviews','contact','english-seo-guides','govietstay-yandex-business-info']
miss=[a for a in A if f'id="{a}"' not in s];print('anchors',len(A)-len(miss),'/',len(A),miss)
print('ticket buttons',s.count('class="tkb"'),'| gallery button','See all guest photos' in s,'| review carousel','What our travellers say' in s)
links=sorted(set(h for h in re.findall(r'href="(/[^"#]*)',s) if not h.startswith('/_next')))
imgs=sorted(set(re.findall(r'(?:src|srcSet)="(/[^" ]+)',s)))
bad=[]
for u in links+imgs:
    try:
        r=urllib.request.urlopen(urllib.request.Request(B+u,method='HEAD'))
        if r.status!=200: bad.append((u,r.status))
    except Exception as e: bad.append((u,str(e)[:40]))
print('internal links',len(links),'images',len(imgs),'bad',bad)
