"""Add `export function <Name>Schemas(<same props>)` to a page component: same code as the component up to its return,
returning only its JSON-LD <script> tags. The original component is not changed."""
import re,sys
f,name=sys.argv[1:3]
s=open(f,encoding='utf-8').read()
if f'export function {name}Schemas(' in s: print('exists');sys.exit()
m=re.search(r'export default function '+name+r'\(',s)
i=m.start();j=m.end()
# find end of params: matching paren
d=1;k=j
while d:
    c=s[k]
    if c=='(':d+=1
    elif c==')':d-=1
    k+=1
params=s[j:k-1]
b=s.index('{',k)  # body start
r=s.index('\n  return (',b)
pre=s[b+1:r]
body_end=s.index('\n}\n',r)
jsx=s[r:body_end]
scripts=re.findall(r'<script\s+type="application/ld\+json"[^>]*?/>',jsx,re.S)
assert scripts,(f,'no scripts')
fn=f'\n// JSON-LD of {name}, for the design B page. Same code as {name} up to its return.\nexport function {name}Schemas({params}) {{{pre}\n  return (\n    <>\n'+''.join('      '+x.strip()+'\n' for x in scripts)+'    </>\n  );\n}\n'
s=s[:i]+fn.lstrip('\n')+'\n'+s[i:]
open(f,'w',encoding='utf-8').write(s)
print(f,name,len(scripts),'scripts')
