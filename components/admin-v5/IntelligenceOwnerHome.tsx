"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {db} from "./OwnerPermissionsShortcut";

const sections=[
 ["Overview","Tổng quan bộ não trung tâm"],
 ["Daily Learning","Kinh nghiệm tích lũy hằng ngày"],
 ["Knowledge Review","Kiểm định và phê duyệt"],
 ["Knowledge Library","Kho tri thức dùng chung"],
 ["Knowledge-to-Action","Theo dõi kết nối và ứng dụng"],
 ["Security & Audit","Phân quyền và lịch sử thay đổi"]
] as const;
export default function IntelligenceOwnerHome(){
 const [state,setState]=useState<"checking"|"owner"|"denied">("checking");
 useEffect(()=>{
  let alive=true,revision=0;
  async function refresh(){
   const current=++revision;
   if(alive)setState("checking");
   try{
    const {data:{user},error}=await db.auth.getUser();
    if(!alive||current!==revision)return;
    if(error||!user){setState("denied");return;}
    const {data,error:gateError}=await db.rpc("govietstay_can_admin_override");
    if(alive&&current===revision)setState(!gateError&&data===true?"owner":"denied");
   }catch{if(alive&&current===revision)setState("denied");}
  }
  void refresh();
  const {data}=db.auth.onAuthStateChange(()=>{
   revision++;if(alive)setState("checking");
   setTimeout(()=>{if(alive)void refresh();},0);
  });
  function focus(){void refresh();}
  window.addEventListener("focus",focus);
  return()=>{alive=false;revision++;data.subscription.unsubscribe();window.removeEventListener("focus",focus);};
 },[]);
 return <main style={{maxWidth:960,margin:"0 auto",padding:"24px 18px",color:"#17352e"}}>
  <Link href="/admin">← Về Admin</Link>
  <header style={{borderBottom:"1px solid #dce6e3",paddingBottom:16,margin:"20px 0"}}>
   <p style={{fontSize:12,fontWeight:700,letterSpacing:"0.08em"}}>GOVIETSTAY ADMIN</p>
   <h1 style={{fontSize:30,margin:"8px 0"}}>Central Intelligence</h1>
  </header>
  {state==="checking"?<p role="status">Đang xác minh phiên đăng nhập Admin…</p>:state==="denied"?<section><p>Chỉ tài khoản Owner đang hoạt động mới được truy cập.</p><Link href="/admin">Đăng nhập qua Admin hiện tại</Link></section>:<section>
   <h2>Owner · Giai đoạn chỉ đọc</h2>
   <p>Đã xác minh quyền Owner. Các chức năng quản lý tri thức chưa kích hoạt; không đọc dữ liệu nội bộ, không phê duyệt và không ghi dữ liệu.</p>
   <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:12,margin:"20px 0"}}>
    {sections.map(([name,description])=><article key={name} style={{padding:16,border:"1px solid #dce6e3",borderRadius:10}}><strong>{name}</strong><p style={{marginTop:8,fontSize:14}}>{description}</p><p style={{fontSize:12}}>Chờ kết nối</p></article>)}
   </div>
  </section>}
 </main>;
}
