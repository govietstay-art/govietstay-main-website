"""Compare design B routes on a local `next start` with the live site: title, description, canonical, hreflang, robots, H1,
JSON-LD types, FAQ questions in JSON-LD vs visible text; then check that every internal link and image on the local page answers 200."""
import re,sys,json,html,urllib.request,ssl,os
LOCAL=sys.argv[1];ROUTES=sys.argv[2:]
import os
LIVE=os.environ.get('BASE','https://www.govietstay.com')
HOST=os.environ.get('HOST')
H={'User-Agent':'Mozilla/5.0 (GoVietStay QA)',**({'Host':HOST} if HOST else {})}
def get(u):
    r=urllib.request.Request(u,headers=H)
    return urllib.request.urlopen(r,timeout=60).read().decode('utf-8','ignore')
def facts(s):
    f=lambda p:(lambda m:html.unescape(m.group(1)).strip() if m else None)(re.search(p,s,re.S))
    ld=[]
    for b in re.findall(r'<script type="application/ld\+json"[^>]*>(.*?)</script>',s,re.S):
        try: j=json.loads(html.unescape(b))
        except Exception: continue
        for x in (j if isinstance(j,list) else [j]):
            for y in (x.get('@graph',[x]) if isinstance(x,dict) else []):
                if isinstance(y,dict): ld.append(y)
    faq=[q.get('name') for y in ld if y.get('@type')=='FAQPage' for q in y.get('mainEntity',[])]
    h1=f(r'<h1[^>]*>(.*?)</h1>')
    return {'title':f(r'<title>(.*?)</title>'),'description':f(r'<meta name="description" content="([^"]*)"'),
      'canonical':f(r'<link rel="canonical" href="([^"]+)"'),'robots':f(r'<meta name="robots" content="([^"]*)"'),
      'hreflang':sorted(set(re.findall(r'hrefLang="([^"]+)"',s))),
      'h1':re.sub(r'\s+',' ',re.sub('<[^>]+>',' ',h1 or '')).strip(),
      'ld':sorted(str(y.get('@type')) for y in ld if str(y.get('@type')) not in ('Organization','WebSite','LocalBusiness','TravelAgency')),'faq':faq}
ok=True
for r in ROUTES:
    a=get(LOCAL+r);b=get(LIVE+r)
    fa,fb=facts(a),facts(b)
    diff={k:(fb[k],fa[k]) for k in fa if k!='faq' and fa[k]!=fb[k]}
    text=html.unescape(re.sub('<[^>]+>',' ',a))
    faqmiss=[q for q in fa['faq'] if q and re.sub(r'\W','',q.lower())[:40] not in re.sub(r'\W','',text.lower())]
    links=sorted(set(h for h in re.findall(r'href="(/[^"#?]*)',a) if not h.startswith('/_next')))
    imgs=sorted(set(re.findall(r'(?:src|srcSet)="(/[^" ]+)',a)))
    bad=[]
    for h in set(re.findall(r'href="(//[^"]*)"',a)): bad.append((h,'network-path link'))
    if 'mock-note' in a or re.search(r'(?i)preview only|template sample',re.sub('<[^>]+>',' ',a)): bad.append(('page','preview text'))
    LP=os.environ.get('LINKPREFIX','')
    for u in [LP+x if LP and not x.startswith(('/b/','/_next','/hotram-','/favicon','/icon')) else x for x in links]+imgs:
        try:
            q=urllib.request.urlopen(urllib.request.Request(LOCAL+u,method='HEAD',headers=H),timeout=30)
            if q.status!=200: bad.append((u,q.status))
        except Exception as e: bad.append((u,str(e)[:30]))
    status='PASS' if not diff and not faqmiss and not bad else 'CHECK'
    if status!='PASS': ok=False
    print(f'{status} {r}\n  h1: {fa["h1"]}\n  ld: {fa["ld"]}  faq in schema: {len(fa["faq"])}, not visible: {faqmiss}\n  links {len(links)} images {len(imgs)} bad {bad}')
    for k,(x,y) in diff.items(): print(f'  DIFF {k}: live={x!r} local={y!r}')
