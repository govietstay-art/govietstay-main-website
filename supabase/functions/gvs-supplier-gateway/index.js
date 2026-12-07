// A scoped server gateway: the privileged Supabase key stays inside Edge runtime.
import settings from './gateway-config.json' with { type: 'json' };
const response=(status,message)=>Response.json({message},{status,headers:{'Cache-Control':'no-store'}});
Deno.serve(async request=>{
 const secret=request.headers.get('x-supplier-gateway-key')||'';
 if(secret.length!==64)return response(401,'Unauthorized');
 const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(secret)))).map(v=>v.toString(16).padStart(2,'0')).join('');
 if(digest!==settings.keyHash)return response(401,'Unauthorized');
 const target=new URL(request.url).searchParams.get('path')||'';
 const rpc=/^\/rest\/v1\/rpc\/supplier_registration_(rate|read|submit)$/.test(target)&&request.method==='POST';
 const storage=/^\/storage\/v1\/object\/(?:sign\/)?supplier-rate-cards(?:\/[a-f0-9]{64}\.pdf)?$/.test(target)&&['POST','DELETE'].includes(request.method);
 if(!rpc&&!storage)return response(403,'Operation unavailable');
 if(Number(request.headers.get('content-length')||0)>4194304)return response(413,'Request too large');
 const reader=request.body?.getReader();let length=0;const chunks=[];
 if(reader)while(true){const {done,value}=await reader.read();if(done)break;length+=value.length;if(length>4194304){await reader.cancel();return response(413,'Request too large');}chunks.push(value);}
 const body=new Uint8Array(length);let offset=0;for(const c of chunks){body.set(c,offset);offset+=c.length;}
 const service=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
 const headers=new Headers({'Authorization':'Bearer '+service,'apikey':service,'Content-Type':request.headers.get('content-type')||'application/json'});
 const upstream=await fetch(Deno.env.get('SUPABASE_URL')+target,{method:request.method,headers,body});
 return new Response(upstream.body,{status:upstream.status,headers:{'Content-Type':upstream.headers.get('content-type')||'application/json','Cache-Control':'no-store'}});
});
