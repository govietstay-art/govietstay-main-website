"use client";
import {useEffect,useState} from 'react';
import {createClient} from '@supabase/supabase-js';
import SupplierDirectory from '../admin-v5/SupplierDirectory';
import './suppliers.css';
const url=process.env.NEXT_PUBLIC_SUPPLIER_ADMIN_URL||'https://vscffgnxaexestnayvae.supabase.co';
const key=process.env.NEXT_PUBLIC_SUPPLIER_ADMIN_KEY||'sb_publishable_BI1rIhiGB5cEUyJbnKGI5w_kCMI--oV';
const db=createClient(url,key,{auth:{storageKey:'gvs-supplier-admin-'+new URL(url).hostname,persistSession:true,autoRefreshToken:true}});
export default function SupplierAdmin(){
 const [ready,setReady]=useState(false),[allowed,setAllowed]=useState(false),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 useEffect(()=>{let alive=true;const check=async()=>{const {data,error}=await db.rpc('is_govietstay_admin');if(alive){setAllowed(!error&&data===true);setReady(true);}};void check();const {data}=db.auth.onAuthStateChange(()=>{setTimeout(()=>void check(),0);});return()=>{alive=false;data.subscription.unsubscribe();};},[]);
 async function login(e:React.FormEvent<HTMLFormElement>){e.preventDefault();setBusy(true);setError('');const f=new FormData(e.currentTarget);const {error}=await db.auth.signInWithPassword({email:String(f.get('email')),password:String(f.get('password'))});if(error)setError('Không đăng nhập được. Kiểm tra tài khoản Admin.');else{const {data}=await db.rpc('is_govietstay_admin');if(data!==true)setError('Tài khoản không có quyền quản lý đối tác.');}setBusy(false);}
 return <main className="supplier-page"><header><a href="/admin">GoVietStay Admin</a><span>ĐỐI TÁC / NHÀ CUNG CẤP</span></header>{url.includes('chzwudzcocljcadlayus')&&<p style={{maxWidth:880,margin:'20px auto'}}>Môi trường nghiệm thu · Dữ liệu thử nghiệm</p>}
 {!ready?<p>Đang kiểm tra quyền…</p>:allowed?<div style={{maxWidth:1100,margin:'30px auto'}}><button onClick={()=>void db.auth.signOut()}>Đăng xuất</button><SupplierDirectory supabase={db}/></div>:<form className="supplier-card supplier-grid" onSubmit={login}><h1 className="supplier-wide">Đăng nhập quản lý đối tác</h1><label className="supplier-field">Email<input name="email" type="email" autoComplete="username" required/></label><label className="supplier-field">Mật khẩu<input name="password" type="password" autoComplete="current-password" required/></label><button className="supplier-wide" disabled={busy}>Đăng nhập</button></form>}{error&&<p className="supplier-error" role="alert">{error}</p>}</main>;
}
