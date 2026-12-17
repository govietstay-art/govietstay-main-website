"use client";
import {useState} from "react";
import RevenueBoard from "./RevenueBoard";
import MarketingDraftDesk from "./MarketingDraftDesk";
import marketingStyles from "./marketing.module.css";
import styles from "./revenue.module.css";

export default function RevenueWorkspace({logout}:{logout:()=>void}){
 const [view,setView]=useState<"sales"|"marketing">("sales");
 const [openedMarketing,setOpenedMarketing]=useState(false);
 return <main className={styles.shell}>
  <header className={styles.top}><span>GoVietStay <b>/ Admin</b></span><button type="button" onClick={logout}>Đăng xuất</button></header>
  <nav aria-label="Công cụ BOS thử nghiệm" className={marketingStyles.toolTabs}>
   <button type="button" aria-pressed={view==="sales"} onClick={()=>setView("sales")}>Khách cần chốt</button>
   <button type="button" aria-pressed={view==="marketing"} onClick={()=>{setOpenedMarketing(true);setView("marketing");}}>Marketing & bàn giao</button>
  </nav>
  <div hidden={view!=="sales"}><RevenueBoard/></div>
  {openedMarketing&&<div hidden={view!=="marketing"}><MarketingDraftDesk/></div>}
 </main>;
}
