import {spawn} from 'node:child_process';import {unlink,cp,mkdtemp,symlink,mkdir} from 'node:fs/promises';import {pathToFileURL} from 'node:url';
process.env.TEST_DB_PORT='3201';process.env.TEST_APP_ORIGIN='http://localhost:3200';
const root=new URL('../../',import.meta.url);const temp=await mkdtemp('/tmp/gvs-supplier-preview-');
for(const dir of ['app','components','lib','data','scripts'])await cp(new URL(dir,root),temp+'/'+dir,{recursive:true}).catch(e=>{if(e.code!=='ENOENT')throw e;});
for(const file of ['package.json','package-lock.json','next.config.ts','postcss.config.mjs','tsconfig.json','proxy.ts'])await cp(new URL(file,root),temp+'/'+file);
await symlink(new URL('node_modules',root).pathname,temp+'/node_modules','dir');
process.env.TEST_SOURCE_ROOT=pathToFileURL(temp+'/').href;
await import('./local-gateway.mjs');
await unlink(new URL('../../.next/dev/lock',import.meta.url)).catch(()=>{});
const child=spawn(process.execPath,[new URL('node_modules/next/dist/bin/next',root).pathname,'dev','--webpack','--hostname','0.0.0.0','--port','3200'],{cwd:temp,env:{...process.env,SUPPLIER_REGISTRATION_ENABLED:'true',SUPPLIER_SUPABASE_URL:'http://localhost:3201',SUPPLIER_SUPABASE_SERVICE_KEY:'local-service',SUPPLIER_REGISTRATION_SECRET:'test-secret-no-production-use'},stdio:['ignore','pipe','pipe']});
child.stdout.on('data',x=>process.stdout.write(x));child.stderr.on('data',x=>process.stderr.write(x));
let success=false;
try{
 for(let i=0;i<120;i++){try{const r=await fetch('http://localhost:3200/api/suppliers/register');if(r.ok)break;}catch{}await new Promise(r=>setTimeout(r,500));}
 for(const path of ['/cooperate','/cooperate/update','/supplier-local-admin'])await fetch('http://localhost:3200'+path);
 for(const path of ['/api/suppliers/profile','/api/suppliers/admin'])await fetch('http://localhost:3200'+path,{method:'POST',headers:{Origin:'http://localhost:3200','Content-Type':'application/json'},body:'{}'});
 const {browserChecks}=await import('./browser.mjs');await browserChecks();success=true;
}catch(e){console.error(e);}finally{child.kill('SIGTERM');await unlink(new URL('../../app/supplier-local-admin/page.tsx',import.meta.url)).catch(()=>{});process.exit(success?0:1);}
