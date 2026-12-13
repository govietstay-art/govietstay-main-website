import { ruShare } from "@/lib/seo/ruShare";
import type { Metadata } from "next";
import RuFreeEsim from "../../../components/ru/RuFreeEsim";
const base="https://www.govietstay.com";
export const metadata:Metadata=ruShare("/ru/free-vietnam-esim", {
 title:"Бесплатная eSIM во Вьетнаме для туристов | GoVietStay",description:"Впервые во Вьетнаме? Запросите подарочную eSIM через WhatsApp GoVietStay. Уточните условия, совместимость телефона и активацию.",
 alternates:{canonical:base+"/ru/free-vietnam-esim",languages:{en:base+"/en/free-vietnam-esim",ru:base+"/ru/free-vietnam-esim",it:base+"/it/free-vietnam-esim","x-default":base+"/en/free-vietnam-esim"}},
 robots:{index:true,follow:true},
 openGraph:{type:"website",title:"Бесплатная eSIM во Вьетнаме для туристов | GoVietStay",description:"Впервые во Вьетнаме? Запросите подарочную eSIM через WhatsApp GoVietStay. Уточните условия, совместимость телефона и активацию.",url:base+"/ru/free-vietnam-esim",siteName:"GoVietStay",images:[{url:base+"/travel-kit/da-nang-lady-buddha.webp",alt:"GoVietStay Vietnam"}]}
});
export default function Page(){return <RuFreeEsim />;}
