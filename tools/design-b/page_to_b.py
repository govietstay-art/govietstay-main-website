"""Make a route's page.tsx render a design B component: keep everything up to the default export's return
(metadata, data, structured data), keep its JSON-LD elements, replace the rest of the returned JSX with <B />."""
import re,sys,os
f,B=sys.argv[1:3];slots=sys.argv[3] if len(sys.argv)>3 else ''
s=open(f,encoding='utf-8').read()
m=re.search(r'export default (async )?function \w*\(',s);assert m
r=s.index('return',m.end())
if s[r:].startswith('return ('):
    i=r+len('return (');d=1;k=i
    while d:
        c=s[k];d+=(c=='(')-(c==')');k+=1
    end=s.index(';',k)+1
else:
    end=s.rindex('\n}',0)  # up to closing brace of default fn (last function in file)
    end=s.rindex(';',r,end)+1
body=s[r:end]
ld=re.findall(r'<script\s+type="application/ld\+json".*?/>',body,re.S)+re.findall(r'<JsonLd\b[^>]*/>',body)
depth=os.path.relpath(os.path.dirname(f),'app').count('/')+1
up='../'*(depth+1) if not os.path.dirname(f).endswith('app') else '../'
imp=f'import {B} from "{up}components/b/pages/{B}/{B}";\n'
new='return (\n    <>\n'+''.join('      '+x.strip()+'\n' for x in ld)+f'      {{/* Design B; metadata and structured data unchanged. */}}\n      <{B}{(" slots={{"+slots+"}}") if slots else ""} />\n    </>\n  );'
s=imp+s[:r]+new+s[end:]
open(f,'w',encoding='utf-8').write(s)
print(f,B,len(ld),'ld')
