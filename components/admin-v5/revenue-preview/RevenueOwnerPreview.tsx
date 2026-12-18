"use client";
import {createClient} from "@supabase/supabase-js";
import {useEffect,useMemo,useRef,useState,useSyncExternalStore,type FormEvent} from "react";
import {handoffKey} from "../../../lib/revenue-preview/handoff";
import {draftKey} from "../../../lib/revenue-preview/marketing";
import RevenueWorkspace from "./RevenueWorkspace";
import styles from "./revenue.module.css";

// Reuse the isolated staging owner identity, not the production AdminV5 client.
// This client may only read its own profile under staging RLS; it never fetches lead or finance data.
const subscribeHydration=()=>()=>{};
export default function RevenueOwnerPreview({url,publishableKey}:{url:string;publishableKey:string}) {
  const db=useMemo(()=>createClient(url,publishableKey,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false,storageKey:"gvs-revenue-fixture-owner"}}),[url,publishableKey]);
  const [allowed,setAllowed]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState("");
  const generation=useRef(0),email=useRef<HTMLInputElement>(null),password=useRef<HTMLInputElement>(null);
  const ready=useSyncExternalStore(subscribeHydration,()=>true,()=>false);
  useEffect(()=>{
    const {data}=db.auth.onAuthStateChange(e=>{if(e==="SIGNED_OUT"||e==="TOKEN_REFRESHED"||e==="USER_UPDATED"){generation.current++;setAllowed(false);}});
    const activeGeneration=generation;
    return ()=>{activeGeneration.current++;data.subscription.unsubscribe();};
  },[db]);
  async function login(e:FormEvent<HTMLFormElement>){
    e.preventDefault();if(busy)return;const form=e.currentTarget,seq=++generation.current;
    setAllowed(false);setBusy(true);setError("");
    try{
      const result=await db.auth.signInWithPassword({email:email.current?.value||"",password:password.current?.value||""});
      if(result.error)throw Error();
      const verified=await db.auth.getUser();if(verified.error||!verified.data.user)throw Error();
      const profile=await db.from("staff_profiles").select("role,active").eq("auth_user_id",verified.data.user.id).maybeSingle();
      if(profile.error||profile.data?.active!==true||profile.data.role!=="owner")throw Error();
      if(seq===generation.current)setAllowed(true);
    }catch{
      if(seq===generation.current)setError("Không xác minh được Owner staging. Không hiển thị dữ liệu mẫu.");
      await db.auth.signOut({scope:"local"}).catch(()=>undefined);
    }finally{form.reset();setBusy(false);}
  }
  async function logout(){generation.current++;setAllowed(false);try{sessionStorage.removeItem(draftKey);sessionStorage.removeItem(handoffKey);}catch{/* Storage is unavailable; all edits were in memory. */}await db.auth.signOut({scope:"local"}).catch(()=>undefined);}
  return allowed?<RevenueWorkspace logout={()=>void logout()}/>:<main className={styles.login}>
    <small>GOVIETSTAY ADMIN · STAGING</small><h1>Khách cần chốt hôm nay</h1>
    <p>Đăng nhập bằng tài khoản Owner của môi trường thử nghiệm. Không dùng tài khoản production.</p>
    <form method="post" onSubmit={login}><label>Email staging<input ref={email} disabled={!ready} type="email" autoComplete="off" required/></label>
    <label>Mật khẩu staging<input ref={password} disabled={!ready} type="password" autoComplete="off" required/></label>
    <button disabled={!ready||busy}>{busy?"Đang kiểm tra…":"Mở bản thử"}</button></form><p role="status">{error}</p>
  </main>;
}
