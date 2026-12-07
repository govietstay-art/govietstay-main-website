import type { Metadata } from "next";
import RegistrationForm from "../../components/suppliers/RegistrationForm";
const title = "Hợp tác cùng GoVietStay | Đăng ký đối tác";
const description = "GoVietStay kết nối nhà xe, hướng dẫn viên, Jeep, tàu du thuyền, tour và lưu trú trên toàn Việt Nam. Đăng ký hợp tác trực tuyến để cùng phục vụ du khách quốc tế.";
export const metadata: Metadata = {
 title, description, robots:{index:false,follow:false}, referrer:"no-referrer",
 alternates:{canonical:"https://www.govietstay.com/cooperate"},
 openGraph:{title,description,url:"https://www.govietstay.com/cooperate",siteName:"GoVietStay",locale:"vi_VN",type:"website",images:[{url:"https://www.govietstay.com/cooperate/opengraph-image",width:1200,height:630,alt:"Hợp tác cùng GoVietStay"}]},
 twitter:{card:"summary_large_image",title,description,images:["https://www.govietstay.com/cooperate/opengraph-image"]}
};
export default function Page(){return <RegistrationForm/>;}
