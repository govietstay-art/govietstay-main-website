import { ticketAttractions } from "../../lib/homeTickets";
import carSource from "../../tools/design-b/home_cars_2026.json";
import ServicePicker, { type Choice } from "./ServicePicker";
import s from "../in/Services.module.css";

const notes: Record<string, string> = {
  "Children under 1m are usually free according to operator policy.":
    "身高不足1米通常免票，以景区规定为准。",
  "Show time is usually 20:00 - 21:00, except selected closing days.":
    "通常为20:00至21:00，停演日除外。",
  "Best on Friday, Saturday and Sunday if guests want Dragon Bridge fire and water show.":
    "如想看龙桥喷火喷水，请提前核对周五至周日的表演安排。",
  "Good backup activity when the weather is rainy or too hot.":
    "室内项目，可作为雨天或高温时的备选。",
  "Prices follow the 2026 Nui Than Tai list on the Da Nang city tourism portal (14/04/2026). 2027 rates are confirmed before you pay.":
    "参考岘港旅游局2026年4月14日公布的价目表。2027年需重新确认。",
};
const terms = {
  "Cham Island boat pier (car only)": "占岛码头（仅用车）",
  return: "往返",
  "one way": "单程",
  "road tolls included": "含过路费",
  "Da Nang airport transfer": "岘港机场接送",
  "night market or": "夜市或",
  "coconut forest": "椰林",
  sights: "景点",
  "Chan May port": "真美港",
  "hot springs": "温泉",
  "water park": "水上乐园",
  "Son Tra Peninsula": "山茶半岛",
  "Linh Ung Pagoda": "灵应寺",
  " Tickets": "",
  "Local Resident": "当地居民专用",
  "Cable Car": "缆车",
  "Food Voucher": "餐券",
  Adult: "成人",
  Child: "儿童",
  International: "国际游客",
  Buffet: "自助餐",
  "Memories Land Ticket": "会安记忆园区门票",
  "Show ": "演出 ",
  " Seat": "座",
  "Entrance Ticket": "门票",
  Entrance: "入园",
  "Afternoon Ticket": "下午票",
  Senior: "长者",
  "Han River Cruise": "韩江游船",
  "3D Art Museum": "3D 艺术馆",
  "Standard Package": "标准套餐",
  "One Day Tour": "一日游",
  " Package": "套餐",
  Lunch: "午餐",
  Buggy: "电瓶车",
  "Ba Na Hills & Golden Bridge": "巴拿山金桥",
  "Hoi An Memories Show": "会安记忆演出",
  "VinWonders Nam Hoi An": "南会安珍珠乐园",
  "My Son Sanctuary": "美山圣地",
  "Marble Mountains": "五行山",
  "Nui Than Tai Hot Springs": "神财山温泉",
  "Nui Than Tai": "神财山",
  "Hoi An": "会安",
  "Da Nang": "岘港",
  "Ba Na Hills": "巴拿山",
  Hue: "顺化",
  VinWonders: "珍珠乐园",
};
function localize(name: string) {
  return Object.entries(terms).reduce(
    (v, [en, id]) => v.replaceAll(en, id),
    name,
  );
}
const rows =
  carSource.new
    .split('class="cars cars-all"')[1]
    ?.split("</tbody>")[0]
    .split("<tr>") ?? [];
const cars: Choice[] = rows
  .filter((row) => row.startsWith("<th>") && row.includes('data-l="4 seats">'))
  .map((row) => {
    const name = row.slice(4).split("</th>")[0];
    return {
      title: localize(/return|one way/.test(name) ? name : name + ", return"),
      options: [4, 7, 16, 29].map((n) => {
        const value = row.split('data-l="' + n + ' seats">')[1]?.split("<")[0];
        return {
          label: n + "座",
          amount:
            value && /^\d{1,3}(,\d{3})+$/.test(value)
              ? Number(value.replaceAll(",", ""))
              : null,
          until: "2026-12-31",
        };
      }),
    };
  });

const tickets: Choice[] = ticketAttractions.map((t) => ({
  title: localize(t.title),
  note: notes[t.notes[0]] ?? t.notes[0],
  options: t.packages.map((p) => ({
    label: localize(p.name),
    amount: p.quoteOnly ? null : (p.officialPrice ?? null),
    until: p.validUntil,
  })),
}));
export default function Services() {
  return (
    <section className="w sec" id="services">
      <p className="ey">单订服务</p>
      <h2>越南景点门票和包车怎么选？</h2>
      <p>
        先选出行日期和路线。只订用车时请另算门票，巴拿山缆车票和含餐套票也要分开比较。当地居民票需符合资格。
      </p>
      <div className={s.shortcuts}>
        <a href="#tickets">景点票</a>
        <a href="#cars">包车</a>
        <a href="/esim">越南 eSIM</a>
        <a href="/social">官方账号</a>
      </div>
      <div className={s.grid}>
        <ServicePicker kind="tickets" choices={tickets} />
        <ServicePicker kind="cars" choices={cars} />
      </div>
    </section>
  );
}
