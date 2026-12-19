"use client";
/**
 * Locale-agnostic experience finder: filter by region/format, compare up to 3,
 * then hand the selection to a human via a prefilled WhatsApp message.
 * Server render shows every card with its real link (no JS needed to browse).
 * No storage, no tracking, no price logic: everything arrives through props.
 */
import { useMemo, useState } from "react";
import { buildWhatsappInquiryUrl } from "../../lib/seo/whatsappInquiry";
import { ALL, COMPARE_MAX, buildCompareMessage, countLabel, filterItems, toggleSelection } from "./finder";
import type { FinderCopy, FinderFacet, FinderItem } from "./types";
import s from "./MarketHub.module.css";

type Props = {
  id: string;
  items: FinderItem[];
  regions: FinderFacet[];
  formats: FinderFacet[];
  copy: FinderCopy;
};

export default function ExperienceFinder({ id, items, regions, formats, copy }: Props) {
  const [region, setRegion] = useState(ALL);
  const [format, setFormat] = useState(ALL);
  const [selected, setSelected] = useState<string[]>([]);

  const visible = useMemo(() => filterItems(items, region, format), [items, region, format]);
  const picked = selected.map((x) => items.find((i) => i.id === x)).filter((x): x is FinderItem => Boolean(x));
  const full = selected.length >= COMPARE_MAX;
  const label = (list: FinderFacet[], v: string) => list.find((f) => f.id === v)?.label ?? v;
  const waUrl = buildWhatsappInquiryUrl(
    picked.length ? buildCompareMessage(picked, copy.inquiryIntro, copy.inquiryOutro) : copy.inquiryOutro,
  );

  const facetRow = (name: string, list: FinderFacet[], value: string, set: (v: string) => void) => (
    <div className={s.facetRow} role="group" aria-label={name}>
      <span className={s.facetName}>{name}</span>
      {[{ id: ALL, label: copy.allLabel }, ...list].map((f) => (
        <button key={f.id} type="button" className={s.chip} aria-pressed={value === f.id} onClick={() => set(f.id)}>
          {f.label}
        </button>
      ))}
    </div>
  );

  return (
    <section className={s.finder} id={id} aria-labelledby={`${id}-title`}>
      <div className={s.wrap}>
        <p className={s.eyebrow}>{copy.eyebrow}</p>
        <h2 id={`${id}-title`} className={s.h2}>{copy.title}</h2>
        <p className={s.lead}>{copy.intro}</p>

        <div className={s.facets}>
          {facetRow(copy.regionLabel, regions, region, setRegion)}
          {facetRow(copy.formatLabel, formats, format, setFormat)}
        </div>
        <p className={s.count} aria-live="polite">
          {countLabel(visible.length, copy.resultsOne, copy.resultsMany)}
          {picked.length ? <> · <a href={`#${id}-compare`}>{copy.compareTitle} ({picked.length}) ↓</a></> : null}
        </p>

        {visible.length === 0 ? <p className={s.empty}>{copy.emptyResults}</p> : null}
        <ul className={s.cards}>
          {items.map((i) => {
            const on = selected.includes(i.id);
            const hidden = !visible.includes(i);
            return (
              <li key={i.id} hidden={hidden} className={s.card} data-selected={on || undefined}>
                <div className={s.cardImg}>
                  <img src={i.image} alt={i.imageAlt} loading="lazy" width={640} height={420} />
                  <span>{label(regions, i.region)}</span>
                </div>
                <div className={s.cardBody}>
                  <small className={s.format}>{label(formats, i.format)}</small>
                  <h3><a href={i.href}>{i.title}</a></h3>
                  <p className={s.price}>{i.priceText}{i.priceSub ? <small>{i.priceSub}</small> : null}</p>
                  <p className={s.summary}>{i.summary}</p>
                  <div className={s.cardActions}>
                    <a href={i.href} className={s.linkBtn}>{copy.open} →</a>
                    <button
                      type="button"
                      className={s.compareBtn}
                      aria-pressed={on}
                      disabled={!on && full}
                      title={!on && full ? copy.compareLimit : undefined}
                      onClick={() => setSelected((x) => toggleSelection(x, i.id))}
                    >
                      {on ? `✓ ${copy.compareRemove}` : `+ ${copy.compareAdd}`}
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className={s.compare} id={`${id}-compare`} aria-live="polite">
          <div className={s.compareHead}>
            <h3>{copy.compareTitle}{picked.length ? ` (${picked.length}/${COMPARE_MAX})` : ""}</h3>
            {picked.length ? <button type="button" className={s.textBtn} onClick={() => setSelected([])}>{copy.compareClear}</button> : null}
          </div>
          <div className={s.compareCta}>
            <a className={s.btnWa} href={waUrl} target="_blank" rel="noopener noreferrer">{copy.inquiryCta}</a>
            <p>{copy.inquiryHint}</p>
          </div>
          {picked.length === 0 ? (
            <p className={s.compareEmpty}>{copy.compareEmpty}</p>
          ) : (
            <div className={s.compareGrid} style={{ ["--cols" as string]: picked.length }}>
              {picked.map((i) => (
                <article key={i.id} className={s.compareCol}>
                  <h4><a href={i.href}>{i.title}</a></h4>
                  <dl>
                    <dt>{copy.rows.region}</dt><dd>{label(regions, i.region)}</dd>
                    <dt>{copy.rows.format}</dt><dd>{label(formats, i.format)}</dd>
                    <dt>{copy.rows.price}</dt><dd><b>{i.priceText}</b>{i.priceSub ? <><br /><small>{i.priceSub}</small></> : null}</dd>
                    <dt>{copy.rows.summary}</dt><dd>{i.summary}</dd>
                    <dt>{copy.rows.points}</dt><dd><ul>{i.points.map((p) => <li key={p}>{p}</li>)}</ul></dd>
                    <dt>{copy.rows.note}</dt><dd><small>{i.note}</small></dd>
                  </dl>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
