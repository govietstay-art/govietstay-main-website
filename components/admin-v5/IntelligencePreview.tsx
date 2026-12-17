"use client";
import {useEffect,useMemo,useRef,useState,type FormEvent} from "react";
import {createClient} from "@supabase/supabase-js";
import type {Overview} from "../../lib/central-intelligence/overview";
import KnowledgeReviewPreview from "./KnowledgeReviewPreview";
import type {ReviewQueue} from "../../lib/central-intelligence/review";

export default function IntelligencePreview({url,publishableKey}:{url:string;publishableKey:string}){
 const db=useMemo(()=>createClient(url,publishableKey,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false,storageKey:"gvs-ci-staging-owner-only"}}),[url,publishableKey]);
 const [allowed,setAllowed]=useState(false),[busy,setBusy]=useState(false),[message,setMessage]=useState("");
 const [overview,setOverview]=useState<Overview|null>(null);
 const [review,setReview]=useState<ReviewQueue|null>(null);
 const generation=useRef(0);
 useEffect(()=>{
  const {data}=db.auth.onAuthStateChange((event)=>{
   if(event==="SIGNED_OUT"||event==="TOKEN_REFRESHED"||event==="USER_UPDATED"){
    generation.current++;setAllowed(false);setOverview(null);setReview(null);
   }
  });
  return()=>{generation.current++;data.subscription.unsubscribe();};
 },[db]);
 async function login(e:FormEvent<HTMLFormElement>){
  e.preventDefault();if(busy)return;
  setBusy(true);setAllowed(false);setOverview(null);setReview(null);setMessage("");
  const form=e.currentTarget, f=new FormData(form), seq=++generation.current;
  try{
   const {data:loginData,error}=await db.auth.signInWithPassword({email:String(f.get("email")||""),password:String(f.get("password")||"")});
   if(error)throw Error("denied");
   const {data:{user},error:userError}=await db.auth.getUser();
   if(userError||!user)throw Error("denied");
   // Staging's existing RLS permits reading only one's own staff profile.
   const {data:profile,error:roleError}=await db.from("staff_profiles").select("role,active").eq("auth_user_id",user.id).maybeSingle();
   if(roleError||profile?.role!=="owner"||profile?.active!==true)throw Error("denied");
   if(seq!==generation.current)return;
   setAllowed(true);setMessage("Đã xác minh tài khoản Owner trên staging. Chưa phê duyệt tri thức.");
   const accessToken=loginData.session?.access_token;
   if(!accessToken)return;
   try{
    const [overviewResult,reviewResult]=await Promise.allSettled([
     fetch("/api/admin/central-intelligence/overview",{headers:{Authorization:"Bearer "+accessToken},cache:"no-store"}),
     fetch("/api/admin/central-intelligence/review",{headers:{Authorization:"Bearer "+accessToken},cache:"no-store"})
    ]);
    if(seq!==generation.current)return;
    const responses=[overviewResult,reviewResult];
    if(responses.some(r=>r.status==="fulfilled"&&(r.value.status===401||r.value.status===403))){
     setAllowed(false);setOverview(null);setReview(null);setMessage("Phiên Owner không còn hợp lệ.");
     await db.auth.signOut({scope:"local"});return;
    }
    if(overviewResult.status==="fulfilled"&&overviewResult.value.ok){
     try{const value=await overviewResult.value.json() as Overview;
      if(seq===generation.current&&value.source==="staging-fixture")setOverview(value);
     }catch{/* Do not substitute zero. */}
    }
    if(reviewResult.status==="fulfilled"&&reviewResult.value.ok){
     try{const value=await reviewResult.value.json() as ReviewQueue;
      if(seq===generation.current&&value.source==="knowledge-store"&&Array.isArray(value.candidates))setReview(value);
     }catch{/* No fixture fallback. */}
    }
   }catch{/* Leave unavailable; never substitute zeros. */}
  }catch{
   if(seq===generation.current){setAllowed(false);setMessage("Không xác minh được quyền Owner staging. Kiểm tra tài khoản hoặc cấu hình.");}
   await db.auth.signOut({scope:"local"}).catch(()=>undefined);
  }finally{form.reset();setBusy(false);}
 }
 async function logout(){
  generation.current++;setAllowed(false);setOverview(null);setReview(null);setMessage("");
  await db.auth.signOut({scope:"local"}).catch(()=>undefined);
 }
 return <main style={{maxWidth:960,margin:"0 auto",padding:"24px 18px",color:"#17352e"}}>
  <header style={{borderBottom:"1px solid #dce6e3",paddingBottom:16,marginBottom:24}}>
   <p style={{fontSize:12,fontWeight:700,letterSpacing:"0.08em"}}>GOVIETSTAY ADMIN · STAGING ONLY</p>
   <h1 style={{fontSize:30,margin:"8px 0"}}>Central Intelligence</h1>
   <p>Kiểm tra kết nối Owner. Không sử dụng tài khoản production. Không có dữ liệu khách hàng hoặc thao tác duyệt thật.</p>
  </header>
  {!allowed?<form onSubmit={login} autoComplete="off" style={{display:"grid",gap:14,maxWidth:420,padding:20,border:"1px solid #dce6e3",borderRadius:12}}>
   <h2 style={{fontSize:20}}>Đăng nhập Owner staging</h2>
   <label>Email staging<input name="email" type="email" autoComplete="off" required style={{display:"block",width:"100%",padding:10,border:"1px solid #9baea8",borderRadius:6}}/></label>
   <label>Mật khẩu staging<input name="password" type="password" autoComplete="off" required style={{display:"block",width:"100%",padding:10,border:"1px solid #9baea8",borderRadius:6}}/></label>
   <button disabled={busy} style={{background:"#006d61",color:"#fff",padding:12,borderRadius:8}}>{busy?"Đang kiểm tra…":"Đăng nhập"}</button>
  </form>:<section aria-label="Owner preview">
   <h2>Owner session — staging</h2>
   <p>Đây là bước xác minh danh tính, chưa phải cơ chế phê duyệt độc lập. Không có quyền ghi dữ liệu tri thức.</p>
   <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:12,margin:"20px 0"}}>
   {["Intelligence Overview","Daily Learning","Knowledge Review","Knowledge Library","Knowledge-to-Action","Security & Audit"].map(name=><article key={name} style={{padding:16,border:"1px solid #dce6e3",borderRadius:10}}><strong>{name}</strong>{name==="Intelligence Overview"?overview?<div><p style={{fontSize:12,fontWeight:700}}>DỮ LIỆU MẪU STAGING — KHÔNG PHẢI SỐ LIỆU THẬT</p><p>Tổng: {overview.total} · Chờ duyệt: {overview.pending} · Đã duyệt: {overview.approved} · Khác: {overview.other}</p><p style={{fontSize:12}}>Thời điểm kiểm thử: {overview.asOf}</p></div>:<p>Chưa có dữ liệu kiểm thử.</p>:name==="Daily Learning"?overview?<div><p style={{fontSize:12,fontWeight:700}}>DỮ LIỆU MẪU STAGING</p><p style={{fontSize:12}}>Số bản ghi nhập theo ngày (giờ Việt Nam), không phải số lần Bot học.</p>{overview.dailyImports30d.length?<ul style={{paddingLeft:18}}>{overview.dailyImports30d.map(day=><li key={day.date}><strong>{day.date}</strong> · {day.imported} bản ghi<br/><span style={{fontSize:12}}>Hiện chờ duyệt: {day.currentPending} · Đã duyệt: {day.currentApproved}</span></li>)}</ul>:<p>Không có bản ghi trong kỳ.</p>}<p style={{fontSize:12}}>Chưa kết nối nhật ký học và phát hành Bot.</p></div>:<p>Chưa có dữ liệu kiểm thử.</p>:name==="Knowledge Review"?<KnowledgeReviewPreview queue={review}/>:<p style={{marginTop:8,fontSize:14}}>Chưa kết nối · Chờ nghiệm thu</p>}</article>)}
   </div>
   <button onClick={()=>void logout()} style={{border:"1px solid #8ba29a",borderRadius:8,padding:"10px 16px"}}>Đăng xuất staging</button>
  </section>}
  <p role="status" style={{marginTop:16}}>{message}</p>
 </main>;
}
