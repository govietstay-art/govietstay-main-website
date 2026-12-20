"use client";
import {useEffect,useState} from "react";
import {db} from "../OwnerPermissionsShortcut";
import SalesQueue from "./SalesQueue";
import styles from "./bos.module.css";

// Existing production Admin session only; no separate login. The work queue talks to the Sales Engine with this session.
export default function BosOwnerHome(){
 const [state,setState]=useState<"checking"|"owner"|"denied">("checking");
 useEffect(()=>{
  let alive=true,revision=0;
  async function refresh(showChecking = true){
   const current=++revision;
   if(alive&&showChecking)setState("checking");
   try{
    const {data:{user},error}=await db.auth.getUser();
    if(!alive||current!==revision)return;
    if(error||!user){setState("denied");return;}
    const result=await db.from("staff_profiles").select("role,active").eq("auth_user_id",user.id).maybeSingle();
    if(alive&&current===revision)setState(!result.error&&result.data?.active===true&&result.data?.role==="owner"?"owner":"denied");
   }catch{if(alive&&current===revision)setState("denied");}
  }
  void refresh();
  const {data}=db.auth.onAuthStateChange(()=>{
   revision++;if(alive)setState("checking");
   setTimeout(()=>{if(alive)void refresh();},0);
  });
  const focus=()=>{void refresh(false);};
  window.addEventListener("focus",focus);
  return()=>{alive=false;revision++;data.subscription.unsubscribe();window.removeEventListener("focus",focus);};
 },[]);
 async function logout(){setState("checking");await db.auth.signOut({scope:"local"});location.assign("/admin");}
 if(state==="owner")return <SalesQueue client={db} env="production" logout={()=>void logout()}/>;
 return <main className={styles.login}><h1>GVS-BOS 2027</h1>{state==="checking"?<p role="status">Đang xác minh quyền Owner…</p>:<><p>Chỉ dành cho tài khoản Owner đang hoạt động. Đăng nhập tại Admin hiện có.</p><a href="/admin">Về Admin đăng nhập</a></>}</main>;
}
