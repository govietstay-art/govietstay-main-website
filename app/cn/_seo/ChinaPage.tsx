import type { ChinaSeoPage } from "../../../lib/chinaSeoPages";
import { chinaMarketConfig } from "../../../lib/chinaMarketConfig";
import { Header, Hero, Strip } from "./Guide";
import { pictures } from "./photos";
import styles from "./ChinaPage.module.css";
import WeChatContact from "../_components/WeChatContact";

function PriceBox({ page }: { page: ChinaSeoPage }) {
  if (!page.priceKey)
    return (
      <div className={styles.quote}>
        <small>微信询价</small>
        <h3>先发日期、人数和酒店</h3>
        <p>我们先确认路线和真实条件，再报价。不需要一打开页面就付款。</p>
        <a href="#wechat">查看微信二维码</a>
      </div>
    );
  const p = chinaMarketConfig.prices[page.priceKey];
  if (!p) return null;
  return (
    <div className={styles.priceBox}>
      <small>{p.label}</small>
      <h3>约 ¥{p.approxCny} 起</h3>
      <strong>{new Intl.NumberFormat("vi-VN").format(p.fromVnd)} VND</strong>
      <p>{p.compare}</p>
      <em>{chinaMarketConfig.priceDisclaimer}</em>
      <a href="#wechat">微信确认这个价格</a>
    </div>
  );
}

export default function ChinaPage({
  page,
  related,
}: {
  page: ChinaSeoPage;
  related: ChinaSeoPage[];
}) {
  const canonical = `https://www.govietstay.com/cn/${page.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type":
      page.type === "guide" || page.type === "arrival" ? "Article" : "WebPage",
    headline: page.h1,
    description: page.desc,
    url: canonical,
    inLanguage: "zh-CN",
    dateModified: page.updated,
    author: { "@type": "Organization", name: "GoVietStay" },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
  const used = new Set<string>(pictures(page.slug).map(([src]) => src));
  const cards = related.map((item) => {
    const choices = pictures(item.slug);
    const [src, alt] = choices.find(([src]) => !used.has(src)) ?? choices[0];
    used.add(src);
    return { item, src, alt };
  });
  const privateLike = page.type === "private" || page.slug.includes("family");
  return (
    <main className={styles.page} lang="zh-CN">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Header />
      <Hero {...page}>
        <a href="#price">价格与条件</a>
        <a href="#wechat">微信咨询</a>
      </Hero>
      <div className={styles.layout}>
        <article>
          <section className={styles.check}>
            <p>行前清单</p>
            <h2>出发前，先确认这几件事</h2>
            {page.bullets.map((x, i) => (
              <div key={x}>
                <span>0{i + 1}</span>
                {x}
              </div>
            ))}
          </section>
          {privateLike ? (
            <section className={styles.note}>
              <h2>和谁一起出发？</h2>
              <p>
                请告诉我们日期、人数、孩子年龄、酒店，以及想去或想跳过的地方。私人团确认后不拼陌生客，景区、缆车等公共设施仍与其他游客共用。
              </p>
              <a href="#wechat">微信定制行程 →</a>
            </section>
          ) : null}
          <section id="price" className={styles.priceSection}>
            <p>费用说明</p>
            <PriceBox page={page} />
          </section>

          {page.officialUrl ? (
            <section className={styles.official}>
              <p>官方信息</p>
              <h2>这页涉及签证 / 航班 / 支付政策</h2>
              <span>
                政策和航班会变化，GoVietStay把官方来源直接放出来，出发前请再核对一次。
              </span>
              <a href={page.officialUrl} target="_blank" rel="noreferrer">
                打开官方来源 ↗
              </a>
            </section>
          ) : null}

          <Strip slug={page.slug} />
          <section className={styles.faq}>
            <p>常见问题</p>
            <h2>旅客常问</h2>
            {page.faqs.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <span>＋</span>
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </section>
        </article>

        <aside>
          <div className={styles.sticky} id="wechat">
            <small>WECHAT · 微信</small>
            <h3>Go Viet Station</h3>
            <img
              src={chinaMarketConfig.wechatQr}
              width="190"
              height="255"
              loading="lazy"
              alt="Go Viet Station 微信二维码"
            />
            <p>手机：长按保存二维码，在微信扫一扫里从相册识别。</p>
            <WeChatContact compact />
            <b>联系二维码 · 不是付款码</b>
            <a href="/cn">返回中国首页</a>
          </div>
        </aside>
      </div>

      <section className={styles.related}>
        <p>继续探索</p>
        <h2>相关旅行指南</h2>
        <div>
          {cards.map(({ item: x, src, alt }) => {
            return (
              <a href={`/cn/${x.slug}`} key={x.slug}>
                <img src={src} alt={alt} loading="lazy" />
                <div>
                  <small>{x.destination}</small>
                  <b>{x.h1}</b>
                  <span>打开 →</span>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      <div className={styles.mobile}>
        <a href="#wechat">微信咨询</a>
        <a href="/cn/ba-na-hills-golden-bridge">巴拿山</a>
        <a href="/cn/phu-quoc-free-travel">富国岛</a>
      </div>
    </main>
  );
}
