"use client";
import {useEffect,useMemo,useState} from "react";
import {createClient} from "@supabase/supabase-js";
import SalesQueue from "./SalesQueue";
import styles from "./bos.module.css";

// Vercel Preview only: the same work queue against the STAGING Supabase project (test data, no production access).
// Owner check = staging staff_profiles role owner; the Sales Engine verifies it again on every call.
const STAGING_URL = "https://chzwudzcocljcadlayus.supabase.co";
const STAGING_PUBLISHABLE_KEY = "sb_publishable_oBDRGrrM7OTDgiKZwwEAeg_jl5mjAN2";

export default function BosStagingHome(){
 const sb=useMemo(()=>createClient(STAGING_URL,STAGING_PUBLISHABLE_KEY,{auth:{persistSession:true,autoRefreshToken:true,storageKey:"gvs-bos-staging"}}),[]);
 const [state,setState]=useState<"checking"|"login"|"owner"|"denied">("checking");
 const [email,setEmail]=useState("");const [password,setPassword]=useState("");const [err,setErr]=useState("");
 async function check(){
  const {data:{user}}=await sb.auth.getUser();
  if(!user){setState("login");return;}
  const {data}=await sb.from("staff_profiles").select("role,active").eq("auth_user_id",user.id).maybeSingle();
  setState(data?.active===true&&data.role==="owner"?"owner":"denied");
 }
 // eslint-disable-next-line react-hooks/exhaustive-deps
 useEffect(()=>{const id=setTimeout(()=>void check(),0);return()=>clearTimeout(id);},[]);
 async function login(e:React.FormEvent){e.preventDefault();setErr("");const {error}=await sb.auth.signInWithPassword({email,password});if(error){setErr(error.message);return;}setPassword("");await check();}
 async function logout(){await sb.auth.signOut({scope:"local"});setState("login");}
 if(state==="owner")return <SalesQueue client={sb} env="staging" logout={()=>void logout()}/>;
 return <main className={styles.login}><h1>Sales RU · STAGING</h1><p>Bản xem thử trên dữ liệu staging. Đăng nhập bằng tài khoản Owner staging.</p>
  {state==="checking"&&<p role="status">Đang kiểm tra…</p>}
  {state==="denied"&&<p>Tài khoản này không phải Owner đang hoạt động trên staging. <button onClick={()=>void logout()}>Đăng xuất</button></p>}
  {state==="login"&&<form onSubmit={login}><label>Email<input type="email" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} required/></label><label>Mật khẩu<input type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required/></label><button type="submit">Đăng nhập</button>{err&&<p role="alert">{err}</p>}</form>}
 </main>;
}
