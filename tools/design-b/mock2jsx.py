"""Convert a B mock page (static HTML) into a Next.js server component + scoped CSS.
- href -> data-live-href when present (real site URL), made root-relative for www
- local images -> /b/img/...
- inline <script> -> returned separately (run with next/script)
Usage: mock2jsx.py <mock.html> <out_dir> <ComponentName> <scope_class>
"""
import re,sys,json,os,html
from html.parser import HTMLParser
SRC,OUT,NAME,SCOPE=sys.argv[1:5]
WWW='https://www.govietstay.com'
ATTR={'class':'className','hreflang':'hrefLang','itemprop':'itemProp','itemtype':'itemType','itemscope':'itemScope','autocapitalize':'autoCapitalize','accept-charset':'acceptCharset','srcdoc':'srcDoc','cellpadding':'cellPadding','cellspacing':'cellSpacing','for':'htmlFor','srcset':'srcSet','tabindex':'tabIndex','readonly':'readOnly','maxlength':'maxLength',
 'minlength':'minLength','referrerpolicy':'referrerPolicy','fetchpriority':'fetchPriority','playsinline':'playsInline','autoplay':'autoPlay',
 'colspan':'colSpan','rowspan':'rowSpan','datetime':'dateTime','enterkeyhint':'enterKeyHint','inputmode':'inputMode','autocomplete':'autoComplete',
 'novalidate':'noValidate','allowfullscreen':'allowFullScreen','crossorigin':'crossOrigin','accesskey':'accessKey','contenteditable':'contentEditable',
 'spellcheck':'spellCheck','frameborder':'frameBorder','viewbox':'viewBox','stroke-width':'strokeWidth','stroke-linecap':'strokeLinecap',
 'stroke-linejoin':'strokeLinejoin','fill-rule':'fillRule','clip-rule':'clipRule','stroke-dasharray':'strokeDasharray','stroke-dashoffset':'strokeDashoffset',
 'stop-color':'stopColor','stop-opacity':'stopOpacity','font-size':'fontSize','font-weight':'fontWeight','text-anchor':'textAnchor','xlink:href':'xlinkHref',
 'xmlns:xlink':'xmlnsXlink','preserveaspectratio':'preserveAspectRatio','marker-end':'markerEnd','dominant-baseline':'dominantBaseline','charset':'charSet',
 'formaction':'formAction','http-equiv':'httpEquiv','srclang':'srcLang','usemap':'useMap','fill-opacity':'fillOpacity','stroke-opacity':'strokeOpacity',
 'letter-spacing':'letterSpacing','vector-effect':'vectorEffect','gradientunits':'gradientUnits','gradienttransform':'gradientTransform','pathlength':'pathLength','startoffset':'startOffset','text-decoration':'textDecoration','refx':'refX','refy':'refY','markerwidth':'markerWidth','markerheight':'markerHeight','markerunits':'markerUnits','patternunits':'patternUnits','stddeviation':'stdDeviation','text-rendering':'textRendering','shape-rendering':'shapeRendering','paint-order':'paintOrder'}
BOOL={'open','hidden','required','disabled','defer','async','loop','muted','controls','multiple','novalidate','playsinline','autoplay','allowfullscreen','readonly','reversed','itemscope'}
SVGTAG={'textpath':'textPath','lineargradient':'linearGradient','radialgradient':'radialGradient','clippath':'clipPath','foreignobject':'foreignObject','fegaussianblur':'feGaussianBlur','feoffset':'feOffset','femerge':'feMerge','femergenode':'feMergeNode','fecolormatrix':'feColorMatrix','animatetransform':'animateTransform','animatemotion':'animateMotion','fedropshadow':'feDropShadow'}
NUM={'maxlength','minlength','tabindex','colspan','rowspan','rows','cols','size','span'}
VOID={'area','base','br','col','embed','hr','img','input','link','meta','source','track','wbr'}
def jstr(v): return json.dumps(v,ensure_ascii=False)
def style_obj(st):
    o=[]
    for d in re.split(r';(?![^(]*\))',st):
        if ':' not in d: continue
        k,v=d.split(':',1);k=k.strip();v=v.strip()
        if not k: continue
        if k.startswith('--'): key=jstr(k)
        else: key=re.sub(r'-([a-z])',lambda m:m.group(1).upper(),k.lower()); key=key if not key.startswith('Ms') else key
        o.append(f'{key}:{jstr(v)}')
    return '{{'+','.join(o)+'} as import("react").CSSProperties}' if any(x.startswith('"--') for x in o) else '{{'+','.join(o)+'}}'
def img(p):
    if p.startswith(('http','data:','/','#')): return p
    fp=os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(SRC)),p))
    rel=os.path.relpath(fp,ROOT) if fp.startswith(ROOT) else re.sub(r'^(\.\./)+','',p)
    USED.add(rel)
    return '/b/'+rel
ROOT='/home/user/hp2027'
REPO=os.environ.get('REPO','/home/claude/govietstay-main-website')
PUB=os.path.join(REPO,'public')
SITE=os.environ.get('SITE','https://www.govietstay.com')
SHARED_FILES=set(os.environ.get('SHARED_FILES','ds.css,theme-b.css,b-chrome.css').split(','))
USED=set()
MOCKROOT=os.path.dirname(os.path.abspath(SRC))
_canon={}
import csv
HOSTS={'www':'https://www.govietstay.com','hotram':'https://hotram.govietstay.com','phumy':'https://phumy.govietstay.com','longthanh':'https://longthanh.govietstay.com','muine':'https://muine.govietstay.com','saigon':'https://saigon.govietstay.com'}
MAP={}
for r in csv.DictReader(open(os.path.join(ROOT,'ACCEPTANCE-170.csv'),encoding='utf-8')):
    if r['preview']:
        u=r['url'];u=u if u.startswith('http') else HOSTS.get(r['site'],WWW)+u
        MAP[os.path.normpath(os.path.join(ROOT,r['preview']))]=u
KIT={'esim','arrival','money','phrases','weather','safety','family-planner','food','packing','da-nang','hoi-an','hue','phu-quoc','explore','tools','trip'}
def canon_of(rel):
    rel,_,frag0=rel.partition('#')
    path,_,qs=rel.partition('?')
    c=_canon_path(path)
    if not c and os.path.normpath(os.path.join(MOCKROOT,path)).startswith(ROOT+'/kit/'):
        b=os.path.basename(path)[:-5]
        if b in KIT: c=WWW+'/en/travel-kit/'+b
        elif b=='index': c=WWW+'/en/travel-kit'
    if not c: return None
    return c+('?'+qs if qs else '')+('#'+frag0 if frag0 else '')
def _canon_path(rel):
    path,_,frag=rel.partition('#')
    fp=os.path.normpath(os.path.join(MOCKROOT,path))
    if fp in _canon: c=_canon[fp]
    else:
        c=MAP.get(fp)
        if not c and fp.endswith('.html') and os.path.exists(fp):
            t=open(fp,encoding='utf-8',errors='ignore').read(20000)
            m=re.search(r'<link[^>]+rel="canonical"[^>]+href="([^"]+)"',t) or re.search(r'<link[^>]+href="([^"]+)"[^>]+rel="canonical"',t)
            c=m.group(1) if m else None
        _canon[fp]=c
    return (c+('#'+frag if frag else '')) if c else None
UNRESOLVED=[]
FB=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'fallback_links.json')))
TL=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'tour_links.json')))
def link(attrs):
    h=attrs.get('href');lv=attrs.pop('data-live-href',None)
    if lv: h=lv
    elif h and not h.startswith(('http','/','#','mailto:','tel:')) and attrs.get('rel')!='icon':
        if h.endswith(('.webp','.png','.jpg','.svg','.ico')): h=img(h)
        else:
            c=canon_of(h)
            b=os.path.basename(h.split('#')[0])
            if not c and TL.get(b) and os.path.normpath(os.path.join(MOCKROOT,h.split('#')[0])).startswith(ROOT+'/tours/'): c=TL[b] if NAME=='BHome' or TL[b].startswith('/') else '/'+TL[b]
            if not c and FB.get(b): c=FB[b]
            if c and c.startswith('/') and SITE!=WWW: c=WWW+(c if not c.startswith('/#') else c)
            if c: h=c
            else: UNRESOLVED.append(h)
    if h and h.startswith(SITE): h=h[len(SITE):] or '/'
    if h is not None: attrs['href']=h
    # Travel Kit cards: the city script rebuilds href from data-keepcity, so it must hold the resolved site path, not the mock file name.
    if 'data-keepcity' in attrs and h: attrs['data-keepcity']=h.split('#')[0].split('?')[0]
class P(HTMLParser):
    def __init__(s): super().__init__(convert_charrefs=False);s.o=[];s.scripts=[];s.styles=[];s.mode=None;s.buf='';s.skip=0
    def handle_starttag(s,t,a):
        # Editor-only notes in the mock ("Template sample / Preview only") are not part of the real page.
        if s.skip:
            if t not in VOID: s.skip+=1
            return
        if 'mock-note' in (dict(a).get('class') or '').split():
            if t not in VOID: s.skip=1
            return
        if t in('script','style'): s.mode=t;s.buf='';s.cur=dict(a);return
        d={k:(v if v is not None else '') for k,v in a}
        if t=='a' or 'href' in d: link(d)
        for k in ('src','poster','data-src'):
            if k in d: d[k]=img(d[k])
        if 'srcset' in d: d['srcset']=', '.join(' '.join([img(x.strip().split(' ')[0])]+x.strip().split(' ')[1:]) for x in d['srcset'].split(','))
        out=[]
        for k,v in d.items():
            kl=k.lower()
            if kl.startswith('on'): continue
            if kl=='style': out.append('style='+style_obj(v));continue
            if t=='input' and kl=='value': out.append('defaultValue='+'{'+jstr(v)+'}');continue
            if kl=='checked': out.append('defaultChecked');continue
            if kl=='selected': continue
            if t=='textarea' and kl=='value': continue
            name=ATTR.get(kl,k if (kl.startswith(('data-','aria-')) or kl in('viewBox',)) else kl)
            if kl in BOOL and v=='': out.append(name);continue
            if kl in NUM and re.fullmatch(r'-?\d+',v): out.append(f'{name}={{{v}}}');continue
            out.append(f'{name}={{{jstr(html.unescape(v))}}}')
        t=SVGTAG.get(t,t)
        s.o.append(f'<{t}'+(' '+' '.join(out) if out else '')+(' />' if t in VOID else '>'))
    def handle_startendtag(s,t,a):
        if s.skip: return
        s.handle_starttag(t,a)
        if t not in VOID: s.o.append(f'</{SVGTAG.get(t,t)}>')
    def handle_endtag(s,t):
        if s.skip:
            if t not in VOID: s.skip-=1
            return
        if t in('script','style'):
            (s.scripts if t=='script' else s.styles).append((s.cur,s.buf));s.mode=None;return
        if t in VOID: return
        s.o.append(f'</{SVGTAG.get(t,t)}>')
    def handle_data(s,d):
        if s.skip: return
        if s.mode: s.buf+=d;return
        if d.strip()=='' : s.o.append(' ' if d else '');return
        s.o.append('{'+jstr(html.unescape(d))+'}')
    def handle_entityref(s,n):
        if s.skip: return
        if s.mode: s.buf+='&'+n+';';return
        s.o.append('{'+jstr(html.unescape('&'+n+';'))+'}')
    def handle_charref(s,n):
        if s.skip: return
        if s.mode: s.buf+='&#'+n+';';return
        s.o.append('{'+jstr(html.unescape('&#'+n+';'))+'}')
    def handle_comment(s,c):
        if s.skip: return
        c=c.strip()
        if c.startswith('slot:') and not s.mode: s.o.append('{slots?.'+c[5:]+'}')
src=open(SRC,encoding='utf-8').read()
head=src[:src.find('<body')]
head_styles=re.findall(r'<style[^>]*>(.*?)</style>',head,re.S)
linked=[os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(SRC)),h)) for h in re.findall(r'<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"',head) if not h.startswith('http')]
SKIP=set(filter(None,os.environ.get('SKIP_SCRIPTS','').split(',')))
body=src[src.find('<body'):]
body=body[body.find('>')+1:body.rfind('</body>')]
# Live nav links to the main tour pages (kept for internal linking; QA #16 8039343802 item 4)
POP='<nav class="fmeta fpop" aria-label="Popular tours"><span>Popular tours:</span><a href="https://www.govietstay.com/tours/ba-na-hills">Ba Na Hills tour</a><a href="https://www.govietstay.com/tours/hoi-an-coconut-forest">Hoi An coconut forest</a><a href="https://www.govietstay.com/tours/phu-quoc">Phu Quoc tours</a><a href="https://www.govietstay.com/tours/heritage-train-da-nang-hue">Heritage train to Hue</a></nav>'
if os.environ.get('NO_POP')!='1': body=body.replace('<div class="fmeta">',POP+'<div class="fmeta">',1)
p=P();p.feed(body)
jsx=''.join(p.o)
def scope_css(css):
    css=re.sub(r'/\*.*?\*/','',css,flags=re.S)
    out=[];i=0
    def sc(sel):
        r=[]
        for x in sel.split(','):
            x=x.strip()
            if not x: continue
            if x in(':root','html','body','html,body'): r.append('.'+SCOPE);continue
            x=re.sub(r'^(html|body|:root)\b','.'+SCOPE,x)
            m=re.match(r'^(\.(?:bars-off|tg-hide))\b(.*)$',x)
            if m: r.append(m.group(1)+' .'+SCOPE+m.group(2));continue  # 27/12: these classes sit on <html>, outside the scope root
            if x=='a': r.append('.'+SCOPE+' :where(a)');continue  # QA 25/12: keep the base link rule below slotted components' own link colours
            if x.startswith('.'+SCOPE): r.append(x)
            elif x.startswith('html.') or x.startswith('html '): r.append(x)
            else: r.append('.'+SCOPE+' '+x)
        return ','.join(r)
    def walk(c):
        res='';i=0
        while i<len(c):
            j=c.find('{',i)
            if j<0: break
            sel=c[i:j].strip();depth=1;k=j+1
            while depth and k<len(c):
                if c[k]=='{':depth+=1
                elif c[k]=='}':depth-=1
                k+=1
            inner=c[j+1:k-1]
            if sel.startswith('@media') or sel.startswith('@supports') or sel.startswith('@container'): res+=sel+'{'+walk(inner)+'}'
            elif sel.startswith('@'): res+=sel+'{'+inner+'}'
            else: res+=sc(sel)+'{'+inner+'}'
            i=k
        return res
    return walk(css)
extra=[x for x in linked if os.path.basename(x) not in SHARED_FILES]
linked=[x for x in linked if os.path.basename(x) in SHARED_FILES]
css='\n'.join(scope_css(x) for x in [open(e,encoding='utf-8').read() for e in extra]+head_styles+[b for a,b in p.styles])
SHARED_IMPORT=''
if linked:
    shared=os.path.join(PUB,'..','components','b','BShared.css')
    os.makedirs(os.path.dirname(shared),exist_ok=True)
    open(shared,'w',encoding='utf-8').write('/* ds.css + theme-b.css + b-chrome.css from the B mock, scoped. Generated by mock2jsx.py. */\n'+'\n'.join(scope_css(open(x,encoding='utf-8').read()) for x in linked))
    rp=os.path.relpath(os.path.normpath(shared),OUT)
    SHARED_IMPORT='import "'+(rp if rp.startswith('.') else './'+rp)+'";\n'
os.makedirs(OUT,exist_ok=True)
open(os.path.join(OUT,NAME+'.css'),'w',encoding='utf-8').write(css)
scripts=[(i,re.sub(r'(?:\.\./)+(img|assets)/',r'/b/\1/',b).replace('src=\\"img/','src=\\"/b/img/').replace('"img/','"/b/img/').replace("'img/","'/b/img/")) for i,b in [(a.get('id') or f'{NAME.lower()}-s{n}',b) for n,(a,b) in enumerate(p.scripts) if b.strip() and a.get('id') not in SKIP and a.get('type','text/javascript') in('text/javascript','module','')]]
tsx=f'''/* eslint-disable @next/next/no-img-element */
/* Generated from the B mock by tools/actual/mock2jsx.py. Edit the generator data, not this file by hand. */
import type {{ ReactNode }} from "react";
import Script from "next/script";
{SHARED_IMPORT}import "./{NAME}.css";
export default function {NAME}({{ slots }}: {{ slots?: Record<string, ReactNode> }}) {{
  return (<div className="{SCOPE}">
{jsx}
'''+''.join(f'<Script id={jstr(i)} strategy="afterInteractive" dangerouslySetInnerHTML={{{{__html:{jstr(b)}}}}} />\n' for i,b in scripts)+'''</div>);
}
'''
open(os.path.join(OUT,NAME+'.tsx'),'w',encoding='utf-8').write(tsx)
import shutil
miss=[]
for r in sorted(USED):
    a=os.path.join(ROOT,r);b=os.path.join(PUB,'b',r)
    if os.path.exists(a):
        if not os.path.exists(b): os.makedirs(os.path.dirname(b),exist_ok=True);shutil.copy2(a,b)
    else: miss.append(r)
if miss: print('missing images',miss)
print('unresolved',sorted(set(UNRESOLVED)));print('jsx',len(jsx),'css',len(css),'scripts',len(scripts))
