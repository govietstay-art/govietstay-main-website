export const markets = ["RU/CIS","EN","VI","Taiwan / 中文","Japan / 日本語","Korea / 한국어"] as const;
export const channels = ["Dzen","Telegram","VK","Facebook","Khác"] as const;
export const initialUrl="https://www.govietstay.com/ru/phu-quoc/individualnye-ekskursii";
export const draftKey="gvs-rev01-marketing-drafts-v1";
export type Draft = {id:string;name:string;market:string;channel:string;url:string;title:string;body:string;handoff:string;status:"draft"|"ready"};
export type Field = Exclude<keyof Draft,"id"|"status">;
export const sample:Draft={
 id:"phu-quoc-ru-sample",name:"Phú Quốc · Tour riêng · RU",market:"RU/CIS",channel:"Dzen",url:initialUrl,
 title:"Фукуок на один день: север, юг или море?",
 body:"Не пытайтесь объехать весь остров за один день. Начните с того, где вы живёте и чего хотите от поездки. Для спокойного дня с семьёй выберите одну часть острова и оставьте время на остановки. Если главное — снорклинг, лучше выделить отдельное время на море: маршрут зависит от погоды. Если хотите встретить закат в Sunset Town, планируйте южную часть острова без спешки.\n\nЕсли сомневаетесь, на странице GoVietStay можно сравнить поездку на машине и морскую программу. Напишите, какой день у вас свободен и что вы хотите увидеть, если этих данных ещё нет в заявке. Подскажем, что реально успеть, а стоимость и наличие уточним на вашу дату.",
 handoff:"tiếp tục từ thông tin khách đã gửi; chỉ hỏi phần thiếu trong ngày, điểm đón, số khách/tuổi trẻ em nếu liên quan, ưu tiên xe hay biển. Gửi một phương án phù hợp và một phương án thay thế có lý do, không ép đặt. Chỉ chuyển “đã gửi” khi có bằng chứng gửi, “đã chốt” khi Operations xác nhận.",
 status:"draft",
};
export const opener="С детьми на Фукуоке? Один маршрут без спешки часто лучше пяти остановок за день.";
export const limits={name:80, title:150, body:3000, handoff:1000, url:400};
export const blank=(id:string):Draft=>({id,name:"Bản nháp mới",market:"",channel:"",url:"",title:"",body:"",handoff:"",status:"draft"});
export function landing(value:string):string|null{
 try{
  const u=new URL(value.trim());
  if(u.protocol!=="https:"||!["govietstay.com","www.govietstay.com"].includes(u.hostname)||u.username||u.password||u.port)return null;
  const path=decodeURIComponent(u.pathname);
  if(path==="/"||/(^|\/)(admin|api|pay|secret|go)(\/|$)/i.test(path)||path.includes("\\"))return null;
  return u.href;
 }catch{return null;}
}
export function validate(d:Draft):Partial<Record<Field,string>>{
 const errors:Partial<Record<Field,string>>={};
 for(const [field,limit] of Object.entries(limits) as [keyof typeof limits,number][]){
  if(!d[field].trim())errors[field]="Không được để trống.";
  else if(d[field].length>limit)errors[field]="Vượt quá "+limit+" ký tự.";
 }
 if(d.url.trim()&&!landing(d.url))errors.url="Dùng URL HTTPS của trang nội dung GoVietStay, không dùng trang Admin, thanh toán hay chuyển hướng.";
 if(!markets.some(value=>value===d.market))errors.market="Chọn một thị trường.";
 if(!channels.some(value=>value===d.channel))errors.channel="Chọn một kênh dự kiến.";
 return errors;
}
export const edit=(d:Draft,key:Field,value:string):Draft=>d[key]===value?d:{...d,[key]:value,status:"draft"};
export const markReady=(d:Draft):Draft|null=>Object.keys(validate(d)).length?null:{...d,status:"ready"};
export function packageText(d:Draft):{post:string;internal:string}|null{
 const u=landing(d.url);
 if(!u||Object.keys(validate(d)).length)return null;
 const post=[d.title.trim(),d.body.trim(),u].join("\n\n");
 return {post,internal:[
  "BÀN GIAO NỘI BỘ · CHƯA ĐĂNG",
  d.name.trim()+" | "+d.market+" | "+d.channel+" (dự kiến)",
  "Bản dùng để đăng sau khi duyệt kênh:",post,
  "Lead đủ điều kiện: khách chủ động hỏi và có ít nhất một nhu cầu cụ thể. Không ghi lead từ lượt xem hay bình luận chung.",
  "Bàn Sales kiểm tra: "+d.handoff.trim()
 ].join("\n\n")};
}
export function restoreDrafts(serialized:string|null):Draft[]{
 const fallback=()=>[{...sample}];
 if(!serialized)return fallback();
 try{
  const parsed:unknown=JSON.parse(serialized);
  if(!Array.isArray(parsed)||!parsed.length||parsed.length>8)return fallback();
  const seen=new Set<string>();
  for(const d of parsed){
   if(!d||typeof d.id!=="string"||d.id.length>80||seen.has(d.id)||!["draft","ready"].includes(d.status))return fallback();
   seen.add(d.id);
   for(const key of ["name","market","channel","url","title","body","handoff"] as const){
    const bound=key==="market"||key==="channel"?80:limits[key];
    if(typeof d[key]!=="string"||d[key].length>bound)return fallback();
   }
  }
  return (parsed as Draft[]).map(d=>d.status==="ready"?(markReady(d)||{...d,status:"draft"}):d);
 }catch{return fallback();}
}
