/**
 * Server-rendered Market Hub blocks. No market text lives here; adapters
 * supply everything (see lib/markets/italy/hub.ts and docs/market-hub/README.md).
 */
import Link from "next/link";
import type { FounderStory, HelpTopic, HubLink, JourneyStage, SupportMoment } from "./types";
import s from "./MarketHub.module.css";

const ext = (l: { external?: boolean }) => (l.external ? { target: "_blank", rel: "noopener noreferrer" } : {});

/** Shared top bar + sticky header for a market's hub and child pages. */
export function MarketHeader({ home, tagline, places = "", links, whatsappUrl, brandSub = "VIAGGIATORI ITALIANI", english = { href: "/travel", label: "English →" }, navLabel = "Sezioni" }: {
  home: string; tagline: string; places?: string; links: HubLink[]; whatsappUrl: string; brandSub?: string; english?: HubLink | null; navLabel?: string;
}) {
  return (
    <>
      <div className={s.top}><b>{tagline}</b>{places ? ` · ${places}` : ""}{english ? <Link href={english.href}>{english.label}</Link> : null}</div>
      <header className={s.nav}>
        <div className={`${s.wrap} ${s.navInner}`}>
          <Link href={home} className={s.brand}><img src="/govietstay-logo.jpg" alt="GoVietStay" width={40} height={40} /><span><b>GoVietStay</b><small>{brandSub}</small></span></Link>
          <nav className={s.navLinks} aria-label={navLabel}>{links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}</nav>
          <a className={s.navCta} href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div>
      </header>
    </>
  );
}

export type HeroProps = {
  eyebrow: string;
  title: string;
  titleSoft?: string;
  tagline?: string;
  lead: string;
  /** Render the lead as <h2> when the market keeps an indexed H2 there (default <p>). */
  leadAs?: "p" | "h2";
  primary: HubLink;
  secondary: HubLink;
  assurances: string[];
  aside?: { label: string; link: HubLink };
  image: { src: string; alt: string; width: number; height: number; caption?: string };
};

export function HubHero(p: HeroProps) {
  return (
    <section className={s.hero} aria-labelledby="hub-title">
      <div className={`${s.wrap} ${s.heroGrid}`}>
        <div className={s.heroCopy}>
          <p className={s.pill}>{p.eyebrow}</p>
          {p.tagline ? <p className={s.tagline}>{p.tagline}</p> : null}
          <h1 id="hub-title" className={s.h1}>
            {p.title}
            {p.titleSoft ? <> <em>{p.titleSoft}</em></> : null}
          </h1>
          {p.leadAs === "h2" ? <h2 className={s.heroLead}>{p.lead}</h2> : <p className={s.heroLead}>{p.lead}</p>}
          <div className={s.heroActions}>
            <a className={s.btnWa} href={p.primary.href} {...ext(p.primary)}>{p.primary.label}</a>
            <a className={s.btnGhost} href={p.secondary.href} {...ext(p.secondary)}>{p.secondary.label}</a>
          </div>
          <ul className={s.assure}>{p.assurances.map((a) => <li key={a}>{a}</li>)}</ul>
          {p.aside ? <p className={s.heroAside}>{p.aside.label} <a href={p.aside.link.href} {...ext(p.aside.link)}>{p.aside.link.label}</a></p> : null}
        </div>
        <figure className={s.heroFigure}>
          <img src={p.image.src} alt={p.image.alt} width={p.image.width} height={p.image.height} fetchPriority="high" decoding="async" />
          {p.image.caption ? <figcaption>{p.image.caption}</figcaption> : null}
        </figure>
      </div>
    </section>
  );
}

export function HelpTopics({ id, eyebrow, title, intro, topics }: { id: string; eyebrow: string; title: string; intro: string; topics: HelpTopic[] }) {
  return (
    <section className={s.sectionIvory} id={id} aria-labelledby={`${id}-title`}>
      <div className={s.wrap}>
        <p className={s.eyebrow}>{eyebrow}</p>
        <h2 id={`${id}-title`} className={s.h2}>{title}</h2>
        <p className={s.lead}>{intro}</p>
        <div className={s.helpGrid}>
          {topics.map((t) => (
            <a key={t.href} className={s.help} href={t.href} {...ext(t)}>
              <h3>{t.question}</h3>
              <p>{t.answer}</p>
              <span>{t.cta} →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function JourneyStages({ id, eyebrow, title, intro, stages }: { id: string; eyebrow: string; title: string; intro: string; stages: JourneyStage[] }) {
  return (
    <section className={s.section} id={id} aria-labelledby={`${id}-title`}>
      <div className={s.wrap}>
        <p className={s.eyebrow}>{eyebrow}</p>
        <h2 id={`${id}-title`} className={s.h2}>{title}</h2>
        <p className={s.lead}>{intro}</p>
        <nav className={s.stageNav} aria-label={title}>
          {stages.map((st) => <a key={st.id} href={`#${st.id}`}><b>{st.step}</b>{st.title}</a>)}
        </nav>
        <ol className={s.stages}>
          {stages.map((st) => (
            <li key={st.id} id={st.id} className={s.stage}>
              <div className={s.stageHead}>
                <span className={s.stepNo}>{st.step}</span>
                <h3>{st.title}</h3>
                <p>{st.intro}</p>
              </div>
              <div className={s.stageGroups}>
                {st.groups.map((g) => (
                  <div key={g.title} className={s.group}>
                    <h4>{g.title}</h4>
                    <ul>
                      {g.links.map((l) => (
                        <li key={l.href}>
                          <a href={l.href} {...ext(l)}>{l.label}</a>
                          {l.hint ? <small>{l.hint}</small> : null}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function SupportTimeline({ id, eyebrow, title, moments, image }: { id: string; eyebrow: string; title: string; moments: SupportMoment[]; image?: { src: string; alt: string; width: number; height: number } }) {
  return (
    <section className={s.sectionGreen} id={id} aria-labelledby={`${id}-title`}>
      <div className={`${s.wrap} ${s.supportGrid}`}>
        <div>
          <p className={s.eyebrowLight}>{eyebrow}</p>
          <h2 id={`${id}-title`} className={s.h2Light}>{title}</h2>
          <ol className={s.moments}>
            {moments.map((m) => <li key={m.when}><small>{m.when}</small><b>{m.title}</b><span>{m.text}</span></li>)}
          </ol>
        </div>
        {image ? <img className={s.supportImg} src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" /> : null}
      </div>
    </section>
  );
}

export function PhotoStrip({ id, eyebrow, title, note, photos, link }: { id: string; eyebrow: string; title: string; note: string; photos: { src: string; alt: string }[]; link?: HubLink }) {
  return (
    <section className={s.section} id={id} aria-labelledby={`${id}-title`}>
      <div className={s.wrap}>
        <p className={s.eyebrow}>{eyebrow}</p>
        <h2 id={`${id}-title`} className={s.h2}>{title}</h2>
        <p className={s.lead}>{note}</p>
        <div className={s.strip}>
          {photos.map((p) => <figure key={p.src}><img src={p.src} alt={p.alt} loading="lazy" width={480} height={600} /></figure>)}
        </div>
        {link ? <p className={s.inlineLinks}><a href={link.href} {...ext(link)}>{link.label} →</a></p> : null}
      </div>
    </section>
  );
}

export function FounderBlock({ id, story }: { id: string; story: FounderStory }) {
  return (
    <section className={s.sectionIvory} id={id} aria-labelledby={`${id}-title`}>
      <div className={`${s.wrap} ${s.founder}`}>
        <figure>
          <img src={story.image.src} alt={story.image.alt} width={story.image.width} height={story.image.height} loading="lazy" />
          <figcaption><b>{story.name}</b>{story.role}</figcaption>
        </figure>
        <div>
          <p className={s.eyebrow}>{story.eyebrow}</p>
          <h2 id={`${id}-title`} className={s.h2}>{story.title}</h2>
          {story.paragraphs.map((x) => <p key={x}>{x}</p>)}
          <ul className={s.facts}>{story.facts.map((f) => <li key={f.label}><b>{f.value}</b><span>{f.label}</span></li>)}</ul>
          <p className={s.inlineLinks}>{story.links.map((l) => <a key={l.href} href={l.href} {...ext(l)}>{l.label} →</a>)}</p>
        </div>
      </div>
    </section>
  );
}
