"""Build the actual Next.js B homepage from the mock: apply Work's anchor/copy patch in memory, then convert."""
import json,subprocess,sys,os
H='/home/user/hp2027/home-b.html';T='/home/user/hp2027/.home-b.actual.html'
s=open(H,encoding='utf-8').read()
for e in json.load(open(os.path.join(os.path.dirname(__file__),'home_anchor_patch.json')))['edits']:
    n=s.count(e['from'])
    if n!=e['expectedCount']: print('skip',e['from'][:60],n);continue
    s=s.replace(e['from'],e['to'])
EXTRA=[('<a class="cta ink" href="#contact">📖 Start my journey','<a class="cta ink" href="#my-journey">📖 Start my journey')]
for a,b in EXTRA:
    assert s.count(a)==1,a
    s=s.replace(a,b)
open(T,'w',encoding='utf-8').write(s)
subprocess.run([sys.executable,os.path.join(os.path.dirname(__file__),'mock2jsx.py'),T,'/home/claude/govietstay-main-website/components/b/home','BHome','gvsb'],check=True)
os.remove(T)
