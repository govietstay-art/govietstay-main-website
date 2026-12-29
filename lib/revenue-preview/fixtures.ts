import type {Case} from "./queue";
export const AS_OF = "2026-12-17T18:00:00+07:00";
const base = {source:"Web",status:"open",contact:"allowed",reply:"verified-none",quote:"none",
  availability:"unchecked",rate:"unchecked",booking:"pending",payment:"unknown",activity:"2026-12-17T09:00:00+07:00"} as const;
export const samples: readonly Case[] = [
  {...base,id:"DEMO-101",title:"Đón sân bay Đà Nẵng • 2 khách",verifiedCase:"fixture-transfer"},
  {...base,id:"DEMO-102",title:"Bản ghi ghép • cùng yêu cầu đón sân bay",verifiedCase:"fixture-transfer",source:"Sales",activity:"2026-12-17T08:30:00+07:00"},
  {...base,id:"DEMO-103",title:"Tham quan Hội An • 4 khách",source:"Sales",reply:"sent",quote:"sent",sentAt:"2026-12-16T15:00:00+07:00",nextAt:"2026-12-17T14:00:00+07:00"},
  {...base,id:"DEMO-104",title:"Phú Quốc • lịch trình gia đình",quote:"accepted",reply:"sent",acceptedAt:"2026-12-17T08:45:00+07:00"},
  {...base,id:"DEMO-105",title:"Tham quan Huế • chưa có lịch nhắc",reply:"sent",quote:"sent",sentAt:"2026-12-16T10:00:00+07:00"},
  {...base,id:"DEMO-106",title:"Mỹ Sơn • báo giá đang soạn",quote:"draft"},
  {...base,id:"DEMO-107",title:"Mẫu đã ngừng liên hệ",contact:"opt-out"},
  {...base,id:"DEMO-108",title:"Mẫu đã có booking",booking:"confirmed",payment:"unknown"},
];
