import {channels,markets,validate,type Draft} from "./marketing";
export const handoffKey="gvs-rev01-sales-handoffs-v1";
export const owners=["Bàn RU/CIS (mẫu)","Bàn quốc tế (mẫu)","Điều hành (mẫu)"] as const;
export const intents=["Hỏi báo giá","Nhờ kiểm tra chỗ","Yêu cầu tư vấn để đặt tour"] as const;
export const needs=["Phú Quốc · tour riêng miền Bắc","Phú Quốc · tour riêng miền Nam","Phú Quốc · chương trình đi biển","Đà Nẵng · tour riêng trong ngày"] as const;
export const actions=["Đọc yêu cầu và chuẩn bị phản hồi","Kiểm tra giá và chỗ","Chuẩn bị phương án và báo giá nháp"] as const;
export type Campaign={id:string;name:string;market:string;channel:string};
export type Input={ref:string;intent:string;need:string;owner:string;action:string;due:string;confirmed:boolean};
export type Handoff=Omit<Input,"confirmed">&{campaign:Campaign};
type Failure="campaign"|"confirmed"|"ref"|"intent"|"need"|"owner"|"action"|"due"|"duplicate"|"limit";
const cap=30;
const member=(values:readonly string[],value:unknown):value is string=>typeof value==="string"&&values.includes(value);
export function ictDate(now=new Date()){
 const parts=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Ho_Chi_Minh",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(now);
 return ["year","month","day"].map(key=>parts.find(p=>p.type===key)?.value).join("-");
}
export function realDate(value:unknown):value is string{
 if(typeof value!=="string"||!/^\d{4}-\d\d-\d\d$/.test(value))return false;
 const date=new Date(value+"T00:00:00Z");
 return Number.isFinite(date.valueOf())&&date.toISOString().slice(0,10)===value;
}
function validCampaign(value:unknown):value is Campaign{
 if(!value||typeof value!=="object")return false;
 const c=value as Campaign;
 return typeof c.id==="string"&&/^[a-z0-9-]{1,80}$/i.test(c.id)&&typeof c.name==="string"&&!!c.name.trim()&&c.name.length<=80&&member(markets,c.market)&&member(channels,c.channel);
}
export function campaignFrom(d:Draft):Campaign|null{
 if(d.status!=="ready"||Object.keys(validate(d)).length||!validCampaign(d))return null;
 return {id:d.id,name:d.name.trim(),market:d.market,channel:d.channel};
}
export const emptyInput=():Input=>({ref:"",intent:"",need:"",owner:"",action:"",due:"",confirmed:false});
export function addHandoff(rows:readonly Handoff[],campaign:Campaign|null,input:Input,today=ictDate()):{ok:true;record:Handoff}|{ok:false;why:Failure}{
 const fail=(why:Failure)=>({ok:false as const,why});
 if(!validCampaign(campaign))return fail("campaign");
 if(input.confirmed!==true)return fail("confirmed");
 const ref=input.ref.trim().toUpperCase();
 if(!/^DEMO-[A-Z0-9]{3,12}$/.test(ref))return fail("ref");
 if(!member(intents,input.intent))return fail("intent");
 if(!member(needs,input.need))return fail("need");
 if(!member(owners,input.owner))return fail("owner");
 if(!member(actions,input.action))return fail("action");
 if(!realDate(input.due)||input.due<today)return fail("due");
 // One synthetic inquiry reference per tab, including when sourced to a second campaign.
 if(rows.some(r=>r.ref===ref))return fail("duplicate");
 if(rows.length>=cap)return fail("limit");
 return {ok:true,record:{ref,intent:input.intent,need:input.need,owner:input.owner,action:input.action,due:input.due,campaign:{...campaign}}};
}
export function restoreHandoffs(serialized:string|null):Handoff[]{
 if(!serialized)return [];
 try{
  const parsed:unknown=JSON.parse(serialized);
  if(!Array.isArray(parsed)||parsed.length>cap)return [];
  const result:Handoff[]=[];
  for(const row of parsed){
   if(!row||typeof row.ref!=="string")return [];
   const found=addHandoff(result,row.campaign,{...row,confirmed:true},"0000-01-01");
   if(!found.ok)return [];
   result.push(found.record);
  }
  return result;
 }catch{return [];}
}
export function selectHandoffs(rows:readonly Handoff[],owner:string,window:string,today=ictDate()){
 return rows.filter(r=>(!owner||r.owner===owner)&&(window==="due"?r.due<=today:window==="upcoming"?r.due>today:true)).sort((a,b)=>a.due.localeCompare(b.due)||a.ref.localeCompare(b.ref));
}
export function handoffBrief(r:Handoff){
 return [
  "BÀN GIAO SALES · DỮ LIỆU MẪU",
  "Mã yêu cầu: "+r.ref,
  "Chiến dịch: "+r.campaign.name+" ("+r.campaign.id+")",
  "Thị trường / kênh ghi nhận mẫu: "+r.campaign.market+" / "+r.campaign.channel,
  "Khách chủ động: "+r.intent,
  "Nhu cầu: "+r.need,
  "Phụ trách: "+r.owner,
  "Bước tiếp: "+r.action,
  "Hạn xử lý: "+r.due+" (giờ Việt Nam)",
  "Chưa gửi cho khách. Không phải báo giá hay booking."
 ].join("\n");
}
