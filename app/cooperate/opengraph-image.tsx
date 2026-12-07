import { ImageResponse } from "next/og";
export const alt = "Hợp tác cùng GoVietStay – Đăng ký đối tác du lịch";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
 return new ImageResponse(
  <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",justifyContent:"center",padding:64,background:"#084b39",color:"#ffffff",border:"18px solid #d5b15c"}}>
   <div style={{display:"flex",fontSize:36,fontWeight:700,color:"#e7c878"}}>GoVietStay · Trusted Local Support</div>
   <div style={{display:"flex",fontSize:67,fontWeight:700,marginTop:30}}>Hợp tác cùng GoVietStay</div>
   <div style={{display:"flex",fontSize:40,marginTop:20}}>Đăng ký đối tác du lịch trên toàn quốc</div>
   <div style={{display:"flex",fontSize:28,marginTop:32}}>Nhà xe · Hướng dẫn viên · Jeep · Tàu / Du thuyền</div>
   <div style={{display:"flex",fontSize:28,marginTop:12}}>Tour · Lưu trú · Dịch vụ địa phương</div>
   <div style={{display:"flex",fontSize:28,marginTop:36,color:"#e7c878",fontWeight:700}}>govietstay.com/cooperate</div>
  </div>,size);
}