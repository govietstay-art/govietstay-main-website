import { pictures } from "./photos";
import s from "./ChinaPage.module.css";

export function Header({ contact = "#wechat" }: { contact?: string }) {
  return (
    <header className={s.header}>
      <a href="/cn">
        <img
          loading="lazy"
          src="/b/img/logo.webp"
          alt=""
          width="43"
          height="43"
        />
        GoVietStay
      </a>
      <nav>
        <a href="/cn">中国首页</a>
        <a href="/cn/danang-free-travel">岘港</a>
        <a href="/cn/phu-quoc-free-travel">富国岛</a>
        <a href="/cn/vietnam-evisa-chinese-passport">签证</a>
        <a href={contact}>微信咨询</a>
      </nav>
    </header>
  );
}

export function Picture({ slug, index = 0 }: { slug: string; index?: number }) {
  const [src, label] = pictures(slug)[index];
  return (
    <figure className={s.picture}>
      <img
        src={!index ? src.replace("640w", "1200w") : src}
        alt={label}
        loading={index ? "lazy" : "eager"}
        fetchPriority={index ? "auto" : "high"}
      />
      <figcaption>
        <span>0{index + 1}</span>
        {label}
      </figcaption>
    </figure>
  );
}

export function Hero({
  slug,
  destination,
  h1,
  desc,
  chips,
  children,
}: {
  slug: string;
  destination: string;
  h1: string;
  desc: string;
  chips: string[];
  children: React.ReactNode;
}) {
  return (
    <section className={s.hero}>
      <div>
        <p>{destination} · 越南旅行指南</p>
        <h1>{h1}</h1>
        <div className={s.desc}>{desc}</div>
        <div className={s.chips}>
          {chips.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
        <div className={s.actions}>{children}</div>
      </div>
      <Picture slug={slug} />
    </section>
  );
}

export function Strip({ slug }: { slug: string }) {
  return (
    <div className={s.strip}>
      {[1, 2, 3].map((index) => (
        <Picture key={index} slug={slug} index={index} />
      ))}
    </div>
  );
}
