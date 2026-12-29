import {Header,Hero,Strip} from "./Guide";
import styles from "./ChinaPage.module.css";
import {visaPublicPrices, urgentPrices, fastTrackPrices, getVisaPrice} from "../../visa/prices";
import {chinaMarketConfig} from "../../../lib/chinaMarketConfig";
import WeChatContact from "../_components/WeChatContact";

const usd=(n:number)=>`US${n}`;
// Reference USD/CNY closing rate, 2026-10-16. Customer settles in USD after confirmation.
const indicativeCnyRate=6.6863;
const cny=(n:number)=>`约 ¥${Math.round(n*indicativeCnyRate).toLocaleString("zh-CN")}`;
const official="https://evisa.gov.vn/";
const checklist=[
  ["01","确认旅行证件","请提供国籍、护照签发地区、护照类型，以及护照资料页。此页面专为中国大陆普通护照持有人准备；请明确护照类型、证件有效期及签发信息。"],
  ["02","确认入境路线","告诉我们入境机场、航班日期、停留天数以及是否从富国岛前往越南其他地区。"],
  ["03","先核验再报价","我们核验具体证件和路线能否使用电子签证，以及所选加急服务是否可办理；确认后才建议付款。"],
  ["04","审核由官方决定","GoVietStay提供申请资料与流程协助，不是越南政府机构，也不能保证审批或保证航空公司放行。"],
];
const rows=(location:"HAN"|"SGN")=>urgentPrices[location].map(({label})=>(
  <tr key={label} className="border-b border-emerald-900/10">
    <td className="py-3 pr-4 font-medium">{label}</td>
    <td className="py-3 pr-4 font-semibold">{usd(getVisaPrice("single",location,label))}<span className="block text-xs font-normal text-slate-500">{cny(getVisaPrice("single",location,label))}</span></td>
    <td className="py-3 font-semibold">{usd(getVisaPrice("multiple",location,label))}<span className="block text-xs font-normal text-slate-500">{cny(getVisaPrice("multiple",location,label))}</span></td>
  </tr>
));
const faqs=[
  ["中国大陆普通护照去岘港需要签证吗？","一般需要有效签证或符合其他适用的入境许可。是否能使用电子签证、具体证件如何处理，应根据当前官方申请系统和个别资料核验，不能一概承诺。"],
  ["中国电子护照可以直接申请吗？","历史资料中存在与中国电子护照有关的特殊说明。请先提交护照类型与入境安排以核验当前办理方式；GoVietStay不保证每一种中国护照均能通过电子签证申请。"],
  ["富国岛免签是否等于越南电子签证？","不是。富国岛特定免签安排与越南电子签证属于不同入境资格，无法自动替代内地其他目的地所需的有效签证。"],
  ["普通电子签证有多长有效期？","越南电子签证最长可达90天，可获单次或多次入境，具体以获批的签证及官方规定为准。"],
  ["加急1小时一定会批准吗？","不能。报价和处理时长只表示符合条件并得到确认的协助选项，不代表官方审批承诺；非工作时间、周末、节假日及个别护照可能无法办理。"],
  ["这里的价格是政府收费吗？","不是。页面显示的是GoVietStay的总服务报价，包括相关申请协助；GoVietStay不是越南移民局官方网站。请先核验适用性和最新报价。"],
  ["应该在哪里自行提交官方电子签证？","官方入口为 https://evisa.gov.vn/。您也可以直接自行申请，不一定要使用代理服务。"],
];
export default function ChinaVisaService(){
const schema={"@context":"https://schema.org","@type":"Service",name:"中国公民越南电子签证申请与加急协助",serviceType:"Vietnam e-Visa application assistance for mainland Chinese passport holders",areaServed:"CN",url:"https://www.govietstay.com/cn/vietnam-evisa-chinese-passport",inLanguage:"zh-CN",publisher:{"@type":"Organization",name:"GoVietStay"}};
return <main lang="zh-CN" className="min-h-screen bg-[#f7f8f4] text-[#102c24]" style={{fontFamily:'"PingFang SC","Microsoft YaHei",system-ui,sans-serif'}}>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
<div className={styles.page}><Header/><Hero slug="vietnam-evisa-chinese-passport" destination="电子签证" h1="中国公民越南电子签证 · 标准与加急签证协助" desc="持中国大陆普通护照前往越南，先核验护照类型、申请资格与入境路线，再选择标准或加急服务。也可自行通过越南政府官网申请。" chips={["免费资格核验","核验后付款","不保证获批"]}><a href="#wechat">微信免费核验资格</a><a href="#prices">查看服务价格</a></Hero>
<div className={styles.visa}><aside className="rounded-3xl bg-white p-6 text-[#102c24] shadow-xl"><p className="text-xs font-bold tracking-widest text-emerald-700">START HERE · 先看这里</p><h2 className="mt-2 text-2xl font-black">四项信息，先发给我们</h2><p className="mt-3 text-sm leading-7 text-slate-600">国籍和护照类型、预计抵达日期、入境机场、停留天数。请勿在公开评论中发送完整护照资料。</p><div className="mt-5 rounded-xl bg-emerald-50 p-4"><p className="text-sm">微信号 · WeChat</p><strong className="text-xl">{chinaMarketConfig.wechatId}</strong><WeChatContact compact/></div><a className="mt-4 block text-sm font-bold text-emerald-800 underline" href={official} target="_blank" rel="noopener noreferrer">越南官方 eVisa 网站 ↗</a></aside><Strip slug="vietnam-evisa-chinese-passport"/></div></div>
<section className="mx-auto max-w-6xl px-5 py-14"><p className="text-xs font-bold tracking-widest text-emerald-700">CHINESE PASSPORT · 签证资格</p><h2 className="mt-2 text-3xl font-black">中国护照电子签证申请条件</h2><div className="mt-6 grid gap-4 md:grid-cols-3">{[["中国大陆普通护照","前往岘港、河内或胡志明市通常需先准备适用签证；依据护照与行程核验申请方式。"],["中国电子护照","中国大陆电子护照的实际申请路径需要结合官方现行要求核验；不能仅依一般电子签证规则保证可办理。"],["签证申请与加急服务","按照护照实际资格提供文件检查、申请协助及可行的加急方案；审批权始终属于越南主管机关。"]].map(([a,b])=><article key={a} className="rounded-2xl border border-emerald-900/10 bg-white p-6"><h3 className="text-xl font-black">{a}</h3><p className="mt-3 leading-7 text-slate-600">{b}</p></article>)}</div></section>
<section className="bg-white py-14"><div className="mx-auto max-w-6xl px-5"><h2 className="text-3xl font-black">申请前，先确认这四步</h2><div className="mt-7 grid gap-4 md:grid-cols-2">{checklist.map(([num,a,b])=><article key={num} className="rounded-2xl border border-slate-200 p-6"><p className="text-sm font-black text-emerald-700">{num}</p><h3 className="mt-1 text-xl font-black">{a}</h3><p className="mt-2 leading-7 text-slate-600">{b}</p></article>)}</div></div></section>
<section id="prices" className="mx-auto max-w-6xl px-5 py-14"><p className="text-sm font-bold text-emerald-700">与英文版共用价格数据 · USD / 人</p><h2 className="mt-2 text-3xl font-black">越南电子签证服务价格</h2><p className="mt-3 max-w-3xl leading-7 text-slate-600">以下报价直接读取 GoVietStay 英文签证页面的价格配置。实际是否可为具体护照办理，须先确认。标准签证、加急签证与入境快速通关沿用英文版 /visa 的统一报价。官方收费和GoVietStay服务报价不是一回事。</p><div className="mt-7 grid gap-4 md:grid-cols-2"><div className="rounded-2xl bg-white p-7 shadow-sm"><p className="font-bold text-slate-500">最长90天 · 单次入境</p><strong className="mt-2 block text-4xl font-black">{usd(visaPublicPrices.standard.single)}</strong><p className="text-lg font-semibold text-emerald-800">{cny(visaPublicPrices.standard.single)}</p><p className="mt-2 text-sm text-slate-500">标准申请协助 · 一般预计5–6个工作日，不保证</p></div><div className="rounded-2xl bg-white p-7 shadow-sm"><p className="font-bold text-slate-500">最长90天 · 多次入境</p><strong className="mt-2 block text-4xl font-black">{usd(visaPublicPrices.standard.multiple)}</strong><p className="text-lg font-semibold text-emerald-800">{cny(visaPublicPrices.standard.multiple)}</p><p className="mt-2 text-sm text-slate-500">标准申请协助 · 最终期限以批准文件为准</p></div></div><div className="mt-5 grid gap-5 lg:grid-cols-2">{[["河内处理 · HAN","HAN" as const],["胡志明市处理 · SGN","SGN" as const]].map(([label,loc])=><div key={loc} className="overflow-hidden rounded-2xl bg-white shadow-sm"><h3 className="bg-[#0b5a41] px-6 py-4 text-xl font-black text-white">{label}</h3><div className="overflow-x-auto px-6 py-3"><table className="w-full text-left text-sm"><thead><tr className="border-b text-slate-500"><th className="py-3">服务档次</th><th className="py-3">单次总价</th><th className="py-3">多次总价</th></tr></thead><tbody>{rows(loc as "HAN"|"SGN")}</tbody></table></div></div>)}</div><div className="mt-5 rounded-2xl bg-amber-50 p-5 text-sm leading-7 text-amber-950"><strong>重要：</strong>处理地点是供应商的服务档次，并非游客必须从该城市入境。加急时效、适用国籍、工作时间、周末可办性均须个案确认，不能保证获批或登机。机场快速通关是另一个独立服务：河内 {usd(fastTrackPrices.HAN)}（{cny(fastTrackPrices.HAN)}）、岘港 {usd(fastTrackPrices.DAD)}（{cny(fastTrackPrices.DAD)}）、胡志明市 {usd(fastTrackPrices.SGN)}（{cny(fastTrackPrices.SGN)}），应先确认航站楼与可用服务。<br/>人民币仅供参考，按2026年10月16日美元兑人民币收盘参考汇率1 USD≈6.6863 CNY估算，不是实时汇率或最终人民币收款价，最终以确认的美元报价及实际支付换算为准。</div></section>
<section className="bg-white py-14"><div className="mx-auto max-w-6xl px-5"><h2 className="text-3xl font-black">常见问题</h2><div className="mt-6 space-y-3">{faqs.map(([q,a])=><details key={q} className="rounded-xl border border-slate-200 p-5"><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-3 leading-7 text-slate-600">{a}</p></details>)}</div><div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-6"><h3 className="text-xl font-black">官方信息与免责声明</h3><p className="mt-2 leading-7">GoVietStay是民间旅行服务机构，提供资料检查与申请协助，不是越南政府签证签发机关。所有决定和有效期以越南主管机关为准。申请人可以选择直接在官方平台自行申请。</p><a className="mt-3 inline-block font-bold text-emerald-800 underline" href={official} target="_blank" rel="noopener noreferrer">https://evisa.gov.vn/ ↗</a></div></div></section>
<section id="wechat" className="bg-[#073b2c] py-14 text-white"><div className="mx-auto grid max-w-6xl items-center gap-8 px-5 md:grid-cols-[1fr_260px]"><div><p className="text-sm font-bold text-amber-300">CONTACT · 微信</p><h2 className="mt-2 text-3xl font-black">有疑问？先核验，再决定。</h2><p className="mt-4 leading-7 text-emerald-50">发送护照签发地区及类型、出行日期、入境城市和停留计划。我们会说明哪些情况可以协助、哪些仍需官方确认。</p><div className="mt-5 max-w-sm rounded-xl bg-white p-4 text-emerald-950"><WeChatContact/></div></div><figure className="rounded-2xl bg-white p-4 text-center text-[#102c24]"><img loading="lazy" className="mx-auto w-full" src={chinaMarketConfig.wechatQr} alt="Go Viet Station微信联系二维码"/><figcaption className="mt-2 text-sm font-bold">联系二维码 · 非付款码</figcaption></figure></div></section>
<footer className="mx-auto max-w-6xl px-5 py-6 text-sm text-slate-600"><a href="/visa" className="underline">English visa service</a> · <a href={official} className="underline">政府申请入口</a> · GoVietStay</footer>
</main>;
}
