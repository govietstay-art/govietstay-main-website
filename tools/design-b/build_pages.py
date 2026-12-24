"""Build actual Next.js B components for subpages from the mock.
Each entry: mock file, component name, regex edits that put <!--slot:NAME--> where the live booking form goes,
and inline script ids to leave out (mock-only booking scripts)."""
import re,subprocess,sys,os,json
ROOT='/home/user/hp2027';REPO=os.environ.get('REPO','/home/claude/govietstay-main-website')
HERE=os.path.dirname(os.path.abspath(__file__))
BOOKNOW=(r'(<section class="part bk" id="booknow">.*?</p>).*?(</section>)',r'\1<!--slot:book-->\2')
PAGES=json.load(open(os.path.join(HERE,os.environ.get('PAGES','pages.json'))))
only=set(sys.argv[1:])
for p in PAGES:
    if only and p['name'] not in only: continue
    s=open(os.path.join(ROOT,p['mock']),encoding='utf-8').read()
    for e in p.get('edits',[]):
        pat,rep,*opt=(BOOKNOW if e=='BOOKNOW' else e)
        many=bool(opt and opt[0]=='all')
        s2,n=re.subn(pat,rep,s,count=0 if many else 1,flags=re.S)
        assert n>=1 if many else n==1,(p['name'],pat[:60]);s=s2
    tmp=os.path.join(ROOT,os.path.dirname(p['mock']),'.actual-'+os.path.basename(p['mock']))
    open(tmp,'w',encoding='utf-8').write(s)
    try:
        env=dict(os.environ,SKIP_SCRIPTS=','.join(p.get('skip',[])))
        print('==',p['name'])
        subprocess.run([sys.executable,os.path.join(HERE,'mock2jsx.py'),tmp,os.path.join(REPO,'components/b/pages',p['name']),p['name'],'gvsb'],check=True,env=env)
    finally: os.remove(tmp)
    alts=json.load(open(os.path.join(HERE,'lang_alts.json'))).get(p.get('route'),{})
    if alts:
        cf=os.path.join(REPO,'components/b/pages',p['name'],p['name']+'.tsx');c=open(cf).read()
        for lg,u in alts.items():
            c,n=re.subn(r'href=\{"/'+lg+r'"\}( lang=)',lambda m:'href={"'+u+'"}'+m.group(1),c)
            print('  lang',lg,u,n)
        open(cf,'w').write(c)

# CSS module names in a Next build are "CommunityBoard-module__<hash>__<name>", not "CommunityBoard_<name>" as in the
# mock's SSR snapshot: rewrite those attribute selectors so they match both.
import glob as _g
for cf in _g.glob(os.path.join(REPO,'components/b/pages/BCommunity/*.css')):
    c=open(cf).read()
    c2=re.sub(r'\[class\*="CommunityBoard_([A-Za-z]+)"\]',lambda m:':is([class$="__%s"],[class*="__%s "],[class$="CommunityBoard_%s"],[class*="CommunityBoard_%s "])'%((m.group(1),)*4),c)
    if c2!=c: open(cf,'w').write(c2); print('community css selectors fixed')
