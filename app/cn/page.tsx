import { hreflangFor } from "../../lib/seo/hreflangClusters";
import type { Metadata } from "next";
import { chinaSeoPages } from "../../lib/chinaSeoPages";
import { chinaMarketConfig } from "../../lib/chinaMarketConfig";
import WeChatContact from "./_components/WeChatContact";

export const metadata: Metadata = {
  title: {
    absolute: "中国游客越南自由行 2026–2027 | 岘港·会安·富国岛 | GoVietStay",
  },
  description:
    "GoVietStay 中国游客落地服务：岘港、会安、顺化、富国岛，一日游、包车、私人团、亲子、微信中文服务与试运营直客价。",
  alternates: {
    canonical: "https://www.govietstay.com/cn",
    languages: hreflangFor("https://www.govietstay.com/cn", {
      "zh-CN": "https://www.govietstay.com/cn",
      "x-default": "https://www.govietstay.com",
    }),
  },
  robots: {
    index: process.env.VERCEL_ENV !== "preview",
    follow: process.env.VERCEL_ENV !== "preview",
  },
  openGraph: {
    type: "website",
    url: "https://www.govietstay.com/cn",
    title: "GoVietStay 中国游客 | 岘港·富国岛当地服务",
    description: "机票酒店你自己选，落地越南以后，我们在当地帮你。",
    locale: "zh_CN",
    siteName: "GoVietStay",
    images: [
      {
        url: "https://www.govietstay.com/og/hoi-an-lanterns.jpg",
        alt: "越南会安 · GoVietStay",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://www.govietstay.com/og/hoi-an-lanterns.jpg"],
  },
};

import "../../components/b/home/BHome.css";
import s from "../in/Hub.module.css";
import styles from "./Market.module.css";
import Postcard from "./Postcard";
import Tours from "./Tours";
import North from "./North";
import RequestDialog from "./RequestDialog";
import Services from "./Services";
import Budget from "./Budget";
import Message from "./Message";
import { publicEntries } from "../../lib/ecosystemRegistry";
import { NORTH_TOURS, holidayDates, holidayNote } from "../../lib/northTours";
const faq = [
  [
    "越南自由行，怎么防范接机和付款骗局？",
    "出发前通过原预订渠道确认接机地点、车牌、司机联系方式和总价。现场信息对不上，先联系预订方核实再上车。遇到临时更换收款账户或催促转账，先暂停付款。不要向陌生人透露短信验证码，微信联系二维码也不能当作收款码。",
  ],
  [
    "中国普通护照去越南自由行，要办签证吗？",
    "去河内、岘港或胡志明市旅游，通常要提前办好适用的签证。申请电子签时核对姓名、护照号、有效日期、入境次数及口岸，出发前备好纸质批准文件。特殊证件、转机或团体政策请向使领馆及承运人核实。",
  ],
  [
    "富国岛免签30天，能顺便去胡志明市吗？",
    "不能仅凭富国岛免签前往越南大陆旅游。符合条件、从境外进入富国岛且只在岛上停留的旅客，可免签停留不超过30天。并非只有直飞才适用：经越南其他国际口岸、留在国际过境区后继续前往富国岛，也可能符合条件。若需入境取行李、换机场或去越南其他地区，请事先向航司和移民部门核实所需入境许可。",
  ],
  [
    "越南能用微信支付或支付宝吗？",
    "参与 VietQRGlobal 跨境支付的商家可按开通情况受理支付宝或微信支付。看到本地收款码不一定能付，先问商家并查看应用里的汇率、手续费和实付金额。备些越南盾零钱。本站微信二维码只用于联系，未确认可直接用微信或支付宝付款。",
  ],
  [
    "包车有中文导游吗？会安排购物吗？",
    "包车的司机负责接送，导游要单独确认。私人团要逐项问清车、导游、船是否独享，景区缆车和游船可能需要与其他游客共用。需要中文讲解请提前问清导游语言、服务时长和费用。希望纯玩，请在询价时列出想去和不想去的地方，逐站确认是否有购物停留、自费项目和最低消费。",
  ],
  [
    "带父母和孩子，怎么算全家的费用？",
    "先按人数核算成人和儿童的车票、船票及景区门票。包车按车算一次。儿童规则可能看年龄，也可能看身高。把出行日期、每个孩子的年龄和身高、轮椅或婴儿车尺寸发来，核实车型、步行距离和休息点。",
  ],
  [
    "两个人去芽庄自由行，可以用庆和省团体免签吗？",
    "仅有两个人同行或单订接送并不够。2026年10月12日至2027年12月31日的试点针对持有效中国普通护照、参加越南有资质的国际旅行社组织的两人及以上包价团的游客。须从中国大陆直飞金兰国际机场，经同一机场入境和出境，只在庆和省内活动，最长30天。请向组团旅行社核实资格，本站咨询不代表已取得免签资格。",
  ],
  [
    "网上看到的报价差很多，怎么比较？",
    "先用同一日期、酒店区域、人数和儿童身高询价，再比拼团或包车、门票、餐食、接送范围、等候费和取消条件。巴拿山单买缆车票与含往返接送的一日游不能直接比总价。春节、五一和国庆出行，先确认营业时间、余位及假日附加费。",
  ],
  [
    "带父母去岘港，住海边还是市区？",
    "想早晚散步、午休方便，可选美溪海滩附近。想逛市场、看韩江夜景，可看市区。每天只排一个主要景点，先问酒店门口能否停车、步行距离和有无电梯。接机时发航班号、落地时间、酒店英文名和行李件数即可。",
  ],
  [
    "国行手机能直接装越南 eSIM 吗？",
    "先按手机的具体型号和销售地区查询厂商说明，确认支持境外旅行 eSIM 后再购买。不支持时可比较实体卡和国际漫游。出发前把酒店地址、司机联系方式和订单截图保存到手机。",
  ],
  [
    "遇到大风、停航或假期涨价怎么办？",
    "先问清出行当天的船班、缆车检修安排和节假日附加费。出海行程留一天机动时间。出发前确认改期、取消及退款条件，以实际预订条款为准。",
  ],
];
const groups = [
  ["岘港、会安与顺化", /^(danang-(?!vs)|ba-na|hoi-an|cham-|hue-)/],
  ["富国岛", /^(phu-quoc|chengdu|kiss-|sunset-|vin)/],
] as const;
const directory = chinaSeoPages.filter((p) => !p.priceKey);
const name = (title: string) =>
  title
    .split("|")[0]
    .replace(/2026(?:–2027)?/g, "")
    .trim();
export default function ChinaHub() {
  const contacts = publicEntries("contact").filter(
    (x) => ["telegram-bot", "whatsapp"].includes(x.id) && x.url,
  );
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "GoVietStay 中国游客",
    url: "https://www.govietstay.com/cn",
    inLanguage: "zh-CN",
  };
  return (
    <main className={`gvsb ${s.hub} ${styles.market}`} lang="zh-CN">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.map(([name, text]) => ({
              "@type": "Question",
              name,
              acceptedAnswer: { "@type": "Answer", text },
            })),
          }),
        }}
      />
      <header className="w top">
        <a className="brand" href="/cn">
          <img
            fetchPriority="low"
            src="/b/img/logo.webp"
            width="44"
            height="44"
            alt=""
          />
          <span>
            GoVietStay<small>越南自由行 · 简体中文</small>
          </span>
        </a>
        <nav>
          <a href="#destinations">选目的地</a>
          <a href="#price">看报价</a>
          <a href="#services">门票包车</a>
          <a href="#guides">出行攻略</a>
        </nav>
        <div className="rt">
          <a className="hdr-wa" href="#wechat">
            微信咨询
          </a>
        </div>
      </header>
      <section className="w hero2">
        <div className="htxt">
          <p className="ey2">
            <span className="dot" />
            越南自由行 · 当地接送与私人定制
          </p>
          <h1>
            机票酒店你自己选，<i>到了越南，我们在当地帮你。</i>
          </h1>
          <p className={s.note}>
            住在岘港，傍晚再去会安看灯。住在富国岛，先看酒店离码头多远。把日期、人数和酒店位置发到微信，先问清全家一共多少钱，再决定订哪几天的车和票。
          </p>
          <div className="hcta2">
            <a className="go" href="#wechat">
              微信问行程 →
            </a>
            <a className="go" href="#price">
              对比套餐
            </a>
          </div>
          <div className={s.jump}>
            <a href="#danang">岘港</a>
            <a href="#phuquoc">富国岛</a>
            <a href="#north">河内与下龙湾</a>
            <a href="#cars">包车</a>
            <a href="#tickets">门票</a>
            <a href="#budget">人民币换算</a>
          </div>
        </div>
        <Postcard />
      </section>
      <section className="w sec" id="destinations">
        <p className="ey">先定落脚点</p>
        <h2>四天三晚，选一个地方慢慢玩</h2>
        <div className={s.grid}>
          <article id="danang">
            <img
              loading="lazy"
              src="/b/img/r-central.webp"
              alt="会安古城日本桥"
            />
            <h3>岘港、会安、顺化</h3>
            <p>
              第一天接机后去海边，第二天留给巴拿山金桥，第三天午休后坐椰林簸箕船、逛会安古城，第四天按航班安排返程。想去顺化，建议再留一整天。
            </p>
            <a href="/cn/danang-4d3n-itinerary">看岘港四天三晚路线 →</a>
            <a href="#central">对比一日游</a>
          </article>
          <article id="phuquoc">
            <img loading="lazy" src="/b/img/r-pq.webp" alt="富国岛南部海岸" />
            <h3>富国岛南北怎么分？</h3>
            <p>
              亲子家庭想玩珍珠乐园和野生动物园，可住北部。想出海、坐香岛缆车、看日落小镇，优先看南部接送范围。想晚上逛夜市、找餐馆，可看中部阳东镇。别把北部乐园和南部跳岛塞进同一天。
            </p>
            <a href="/cn/phu-quoc-visa-free-30-days">核对免签和转机条件 →</a>
            <a href="#phu-quoc">比较三岛、四岛和陆地游</a>
          </article>
          <article>
            <img
              loading="lazy"
              src="/b/img/g/guest-ha-long-boat-friends-640w.webp"
              alt="朋友们在下龙湾游船甲板合影"
            />
            <h3>河内、宁平、下龙湾</h3>
            <p>
              以河内为落脚点，逛老城区，再选一天坐船看下龙湾或宁平山水。老人膝盖怕累，先核对舞洞和沙坝的台阶，留出休息时间。
            </p>
            <a href="#north">看北部六种安排 →</a>
            <a href="/tours/northern-vietnam">北部行程详情（英文）</a>
          </article>
        </div>
        <aside className="north">
          <div>
            <h3>从胡志明市出发，去海边还是从邮轮下船？</h3>
            <p>
              胡志明市（西贡）适合城市漫游，想在度假村休息可看胡潭（Ho
              Tram），看沙丘可选美奈。龙城机场资料仅供规划，接机请按机票上的实际机场代码确认。
            </p>
            <p>
              在南部，我们在福安港接送。船票上仍写富美港的，请核对码头并发给我们。请发船名、靠港及最晚回船时间，核实上车地点和返程余量。
            </p>
            <div className={s.jump}>
              <a href="/cn/cruise-port-shore-excursions">
                福安港、真美港、仙沙港和下龙湾岸上游
              </a>
              {[
                ["saigon", "胡志明市"],
                ["hotram", "胡潭"],
                ["muine", "美奈"],
                ["longthanh", "龙城机场"],
                ["phumy", "福安港"],
              ].map(([host, label]) => (
                <a
                  key={host}
                  href={
                    "https://" +
                    host +
                    ".govietstay.com/" +
                    (host === "hotram" ? "" : "en")
                  }
                >
                  {label}（英文）↗
                </a>
              ))}
            </div>
          </div>
        </aside>
      </section>
      <section className="w sec" id="price">
        <p className="ey">中国游客 · 试运营报价</p>
        <h2>先看包含什么，再比价格</h2>
        <p>
          以下六项为部分日期、人数和套餐适用的直客起价，需微信确认。下方标准行程另列价格，接送、门票、用餐及团型可能不同。请按相同条件比较，确认前请勿转账。
        </p>
        <div className={styles.trials}>
          {chinaSeoPages
            .filter((p) => p.priceKey)
            .map((p) => {
              const rate = chinaMarketConfig.prices[p.priceKey!];
              return (
                <a key={p.slug} href={"/cn/" + p.slug}>
                  {rate.label}
                  <b>{rate.fromVnd.toLocaleString("en-US")} VND 起 ↗</b>
                </a>
              );
            })}
        </div>
        <Budget />
      </section>
      <Tours />
      <North />
      <Services />
      <section className="w sec" id="wechat">
        <div className={styles.contact}>
          <div>
            <p className="ey">微信联系 · {chinaMarketConfig.wechatName}</p>
            <h2>发一条消息，问清全团费用</h2>
            <p>
              用另一部手机扫码，或先复制微信号再打开微信搜索。请核对账号，不要发送护照照片、银行卡号或验证码。
            </p>
            <WeChatContact />
          </div>
          <figure>
            <img
              width="215"
              height="288"
              loading="lazy"
              src={chinaMarketConfig.wechatQr}
              alt="Go Viet Station 微信联系二维码"
            />
            <figcaption>仅供添加好友，不能付款</figcaption>
          </figure>
        </div>
        <Message text="您好，我在 GoVietStay /cn 看到越南自由行服务。日期及航班：… 城市和酒店区域：… 成人：… 儿童年龄及身高：… 行李：… 中文导游或饮食需求：… 请列明用车、门票、用餐、购物停留、自费项目和全团总价。" />
      </section>
      <section className="w sec" id="guides">
        <p className="ey">按目的地查攻略</p>
        <h2>订票前，先把这几件事查清楚</h2>
        <div className={styles.directory}>
          {[...groups, ["行前准备", null] as const].map(([title, re]) => (
            <article key={title}>
              <h3>{title}</h3>
              {directory
                .filter((p) =>
                  re
                    ? re.test(p.slug)
                    : !groups.some(([, r]) => r.test(p.slug)),
                )
                .map((p) => (
                  <a key={p.slug} href={"/cn/" + p.slug}>
                    {name(p.title)} →
                  </a>
                ))}
              {!re && <a href="/cn/agarwood-da-nang">岘港沉香选购指南 →</a>}
            </article>
          ))}
        </div>
      </section>
      <section className="w sec" id="faq">
        <p className="ey">中国大陆游客常见问题</p>
        <h2>签证、支付和当地服务</h2>
        <p>
          入境信息核对日期：2026年12月29日。出发前请按本人护照、路线和最新官方规定复核。
        </p>
        {faq.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
        <div className={s.jump}>
          <a href="https://vnembassy-jakarta.mofa.gov.vn/vi/web/guest/tin-chi-tiet/chi-tiet/danh-muc-mien-thi-thuc-cua-viet-nam-voi-cac-nuoc-cap-nhat-den-thang-112026--63578-596.html">
            越南外交部免签政策（越文）
          </a>
          <a href="https://evisa.gov.vn/">越南电子签官方入口</a>
          <a href="/esim">eSIM</a>
          <a href="/social">官方账号</a>
          {contacts.map((x) => (
            <a href={x.url} key={x.id}>
              {x.id === "telegram-bot" ? "Telegram" : "WhatsApp"}
            </a>
          ))}
          <a href="/tw">繁體中文</a>
        </div>
      </section>
      <nav aria-label="快速咨询" className={styles.bar}>
        <a href="#services">包车与门票</a>
        <a href="#wechat">微信咨询</a>
      </nav>
      <RequestDialog
        north={Object.fromEntries(
          NORTH_TOURS.map((t) => [
            t.code,
            {
              kind: t.kind,
              note: holidayNote(t),
              holidayMonthDays: holidayDates(t),
              childRule: t.noChildRule ? undefined : ("height" as const),
            },
          ]),
        )}
      />
    </main>
  );
}
