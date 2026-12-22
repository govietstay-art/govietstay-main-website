// LOCAL TEST ONLY: Supabase HTTP contract adapter backed by real PostgreSQL (PGlite).
// Synthetic auth/Storage adapters do not claim to test hosted Supabase Auth or Storage.
import http from 'node:http';import {createDatabase,asRole} from './database.mjs';import {readFile,writeFile,mkdir,unlink} from 'node:fs/promises';
const db=await createDatabase();const files=new Map();let chain=Promise.resolve();
const port=Number(process.env.TEST_DB_PORT||3101);
const appOrigin=process.env.TEST_APP_ORIGIN||'http://localhost:3100';
const harness=new URL('app/supplier-local-admin/page.tsx',process.env.TEST_SOURCE_ROOT||new URL('../../',import.meta.url));
await mkdir(new URL('./',harness),{recursive:true});
await writeFile(harness,`"use client";import {createClient} from '@supabase/supabase-js';import SupplierDirectory from '../../components/admin-v5/SupplierDirectory';
const db=createClient('http://localhost:${port}','local-test-only',{auth:{persistSession:false},global:{headers:{Authorization:'Bearer local-admin'}}});
db.auth.getSession=async()=>({data:{session:{access_token:'local-admin'}},error:null}) as never;
export default function Page(){return process.env.NODE_ENV==='development'?<main style={{padding:24}}><p>LOCAL TEST ONLY · Synthetic Admin session · Isolated test database</p><SupplierDirectory supabase={db}/></main>:null;}`);
await writeFile(new URL('./layout.tsx',harness),`import RootDocument from '../../components/RootDocument';
export default function Layout({children}:{children:React.ReactNode}){return <RootDocument>{children}</RootDocument>;}`);
const server=http.createServer((req,res)=>{
 res.setHeader('Access-Control-Allow-Origin',appOrigin);res.setHeader('Access-Control-Allow-Headers','authorization,apikey,content-type,x-client-info,prefer,range,range-unit');res.setHeader('Access-Control-Allow-Methods','GET,POST,PATCH,OPTIONS');
 if(req.method==='OPTIONS'){res.writeHead(204);return res.end();}
 const chunks=[];req.on('data',x=>chunks.push(x));req.on('end',()=>{chain=chain.then(async()=>{
 const url=new URL(req.url,'http://localhost'),token=String(req.headers.authorization||'').replace('Bearer ','');
 const role=token==='local-service'?'service_role':'authenticated',admin=token==='local-admin';
 const send=(body,status=200)=>{res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(body));};
 const data=Buffer.concat(chunks);const body=()=>JSON.parse(data.toString()||'{}');
 try{
 if(url.pathname.startsWith('/storage/v1/object/sign/'))return send({signedURL:'/object/test-signed'});
 if(url.pathname.startsWith('/storage/v1/object/')){const path=url.pathname.split('/').slice(5).join('/');if(req.method==='DELETE'){for(const p of body().prefixes||[])files.delete(p);}else files.set(path,data);return send({Key:path,Id:path});}
 if(url.pathname==='/rest/v1/rpc/is_govietstay_admin')return send(admin);
 if(url.pathname.startsWith('/rest/v1/rpc/')){
  const name=url.pathname.split('/').pop(),args=body();
  if(!/^(supplier_registration_|admin_supplier_)/.test(name))throw Error('Unknown RPC');
  const names=Object.keys(args);if(names.some(n=>!/^p_[a-z_]+$/.test(n)))throw Error('Invalid arg');
  const set=name==='admin_supplier_duplicates';const sql=`select ${set?'* from ':''}public.${name}(${names.map((n,i)=>`${n}=>$${i+1}`).join(',')})${set?'':' as result'}`;
  const r=await asRole(db,role,admin,()=>db.query(sql,Object.values(args)));
  return send(set?r.rows:r.rows[0]?.result??null);
 }
 if(url.pathname==='/rest/v1/suppliers'){
  const cols=url.searchParams.get('select')||'*';if(!/^[a-z_,*]+$/.test(cols))throw Error('Invalid columns');
  if(req.method==='GET'){
   const values=[];let where='';for(const [key,v] of url.searchParams){if(!['select','order','offset','limit'].includes(key)){if(!/^[a-z_]+$/.test(key)||!v.startsWith('eq.'))throw Error('Filter');values.push(v.slice(3));where+=(where?' and ':' where ')+key+'=$'+values.length;}}
   const r=await asRole(db,role,admin,()=>db.query(`select ${cols} from suppliers${where} order by created_at desc,id limit 500 offset ${Number(url.searchParams.get('offset')||0)}`,values));
   return send(req.headers.accept?.includes('vnd.pgrst.object')?r.rows[0]:r.rows);
  }
  if(req.method==='POST'){
   const b=body(),cols=Object.keys(b);if(cols.some(c=>!/^\w+$/.test(c)))throw Error('Column');
   await asRole(db,role,admin,()=>db.query(`insert into suppliers(${cols.join(',')}) values(${cols.map((_,i)=>'$'+(i+1)).join(',')})`,Object.values(b)));return send(null,201);
  }
 }
 send({error:'Not found'},404);
 }catch(e){send({message:e.message,code:'TEST_DB_ERROR',details:null,hint:null},400);}
 }).catch(e=>{console.error(e);res.end();});});
});
server.listen(port,'0.0.0.0',()=>console.log(`Local PostgreSQL adapter listening at http://localhost:${port}; synthetic Auth/Storage; test data only.`));
const stop=async()=>{await unlink(harness).catch(()=>{});await db.close();server.close();process.exit();};process.on('SIGINT',stop);process.on('SIGTERM',stop);
