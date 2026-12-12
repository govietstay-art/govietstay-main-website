"use client";

import Link from "next/link";
import { destinationFor, matchingTimes, plannerSelection, programmeFilters } from "../../../lib/planner/programmes";
import { PRODUCTS } from "../../../lib/russia/discovery";
import { useMemo, useRef, useState } from "react";
import { RU_CONTACT, ruTelegram } from "../../../lib/russia/channels";
import { discoveryCatalog } from "../../../lib/planner/discovery-catalog";
import { buildPlan } from "../../../lib/planner/engine";
import { ALL_INTERESTS, validateRequest } from "../../../lib/planner/validate";
import type { Interest, PlannerRequest, Transport, Pace } from "../../../lib/planner/contract";
import s from "./planner.module.css";

const INTEREST_RU: Record<Interest, string> = {
  beach: "Пляж", sightseeing: "Достопримечательности", culture: "Культура и история", food: "Еда",
  nature: "Природа", family_fun: "Семейные развлечения", relax: "Спокойный отдых",
  adventure: "Активный отдых", shopping: "Шопинг", cruise_port: "Заход круизного лайнера",
};
const DEST = [
  ["da-nang", "Дананг / Хойан / Хюэ"], ["phu-quoc", "Фукуок"], ["nha-trang", "Нячанг"],
  ["mui-ne", "Муйне"], ["saigon", "Хошимин"], ["other", "Другое"],
] as const;
const TRANSPORT_RU: Record<Transport, string> = {
  undecided: "Пока не решил(а)", private_car: "Частный автомобиль", shared_tour: "Групповые экскурсии",
  taxi_grab: "Такси / Grab", own_motorbike: "Свой мотобайк",
};
const ISSUE_RU: Record<string, string> = {
  destination_required: "Выберите направление", date_invalid: "Укажите дату", date_order: "Выезд должен быть позже приезда",
  date_past: "Дата приезда уже прошла", cruise_invalid: "Проверьте дату захода и время «все на борт»", stay_too_long: "Не более 60 ночей", adults_range: "От 1 до 20 взрослых",
  children_range: "Слишком много детей", child_age_range: "Возраст ребёнка: 0–17", budget_range: "Проверьте бюджет",
  interest_unknown: "Неизвестный интерес", special_needs_too_long: "Не более 300 символов",
};

const today = () => new Date().toISOString().slice(0, 10);

export default function PlannerClient({tours="",part="",hours=""}:{tours?:string;part?:string;hours?:string}) {
  const [keep,setKeep]=useState(Boolean(tours));
  const selected=useMemo(()=>plannerSelection(tours),[tours]);
  const filters=useMemo(()=>programmeFilters(part,hours),[part,hours]);
  const selection=useMemo(()=>keep?{...filters,ids:selected.map(p=>p.id)}:undefined,[keep,filters,selected]);
  const schedule=(id:string)=>{
    const p=PRODUCTS.find(x=>x.id===id);
    return p?matchingTimes(p,selection?.part,selection?.hours).map(t=>t.text).join(" или "):"";
  };
  const [r, setR] = useState<PlannerRequest>({
    destination: selected.length ? destinationFor(selected[0]) : "da-nang", arrival: "", departure: "", adults: 2, childAges: [], interests: [], pace: "balanced",
    needsHotel: true, flightBooked: false, hotelBooked: false, transport: "undecided", language: "ru",
  });
  const result = useRef<HTMLElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const set = <K extends keyof PlannerRequest>(k: K, v: PlannerRequest[K]) => { setCopied(false); setR((p) => ({ ...p, [k]: v })); };

  const issues = useMemo(() => validateRequest(r, today()), [r]);
  const err = (f: keyof PlannerRequest) => issues.find((i) => i.field === f);
  const plan = useMemo(() => (submitted && !issues.length && !(keep&&!selected.length) ?
    buildPlan(r,{catalog:discoveryCatalog(r,selection),oneProgrammePerDay:true,quotingEnabled:false}) : null), [submitted,issues,r,selection,keep,selected]);
  const requested=keep ? selected : [];
  const remaining=requested.filter(p=>!plan?.days.some(day=>day.items.some(item=>item.slug===p.id)));
  const brief=plan?[plan.handoffText,
    ...plan.days.flatMap(day=>day.items.map(item=>"Желаемая дата: "+day.date+" · "+item.title+" · "+schedule(item.slug))),
    ...remaining.map(p=>"Хочу уточнить: "+p.title+" · "+(schedule(p.id)||"время уточняется")),
  ].join("\n"):"";
  const wa = plan ? "https://wa.me/84937762607?text="+encodeURIComponent(brief) : RU_CONTACT.whatsapp;
  const copy = async () => {
    if (!plan) return;
    try { await navigator.clipboard.writeText(brief); setCopied(true); } catch { setCopied(false); }
  };

  return (
    <main className={s.wrap}>
      <h1>Планировщик поездки</h1>
      <p className={s.lead}>Расскажите о поездке. Команда GoVietStay подготовит программу, а цены, наличие и гида подтвердит лично — до оплаты.</p>

      {keep && <section className={s.shortlist}>
        <h2>Ваш выбор</h2>
        {!selected.length && <p role="alert">Подборка недоступна. Вернитесь к сравнению или начните заново.</p>}
        {selected.map(p=><p key={p.id}><b>{p.title}</b><br/>{schedule(p.id)||"Время нужно уточнить"}</p>)}
        <Link href="/ru/discover">К экскурсиям</Link>
        <button type="button" onClick={()=>{setKeep(false);setCopied(false);setSubmitted(false)}}>Снять выбор</button>
      </section>}
      <ol className={s.stages} aria-label="Этапы">
        <li><b>1. Предложение маршрута</b><span>Идея программы. Не обязательство.</span></li>
        <li><b>2. Предварительный расчёт</b><span>Только из проверенных цен. Не бронь.</span></li>
        <li><b>3. Подтверждённая бронь</b><span>Только после подтверждения командой.</span></li>
      </ol>

      <form className={s.form} onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
        const form=e.currentTarget;
        requestAnimationFrame(()=>{
          if(!issues.length) result.current?.focus();
          else form.querySelector<HTMLElement>("em")?.scrollIntoView({block:"center"});
        });
      }} noValidate>
        <label>Направление
          <select disabled={keep&&selected.length>0} value={r.destination} onChange={(e) => set("destination", e.target.value)}>
            {DEST.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
        <div className={s.row}>
          <label>Приезд<input type="date" min={today()} value={r.arrival} onChange={(e) => set("arrival", e.target.value)} />
            {submitted && err("arrival") && <em>{ISSUE_RU[err("arrival")!.code]}</em>}</label>
          <label>Выезд<input type="date" min={r.arrival || today()} value={r.departure} onChange={(e) => set("departure", e.target.value)} />
            {submitted && err("departure") && <em>{ISSUE_RU[err("departure")!.code]}</em>}</label>
        </div>
        <div className={s.row}>
          <label>Взрослые<input type="number" min={1} max={20} value={r.adults} onChange={(e) => set("adults", Number(e.target.value))} />
            {submitted && err("adults") && <em>{ISSUE_RU.adults_range}</em>}</label>
          <label>Дети (кол-во)<input type="number" min={0} max={10} value={r.childAges.length}
            onChange={(e) => { const n = Math.max(0, Math.min(10, Number(e.target.value) || 0)); set("childAges", Array.from({ length: n }, (_, i) => r.childAges[i] ?? 5)); }} /></label>
        </div>
        {r.childAges.length > 0 && (
          <div className={s.row}>
            {r.childAges.map((a, i) => (
              <label key={i}>Возраст ребёнка {i + 1}
                <input type="number" min={0} max={17} value={a}
                  onChange={(e) => set("childAges", r.childAges.map((x, j) => (j === i ? Number(e.target.value) : x)))} /></label>
            ))}
          </div>
        )}
        {submitted && err("childAges") && <em>{ISSUE_RU[err("childAges")!.code]}</em>}
        <label>Бюджет на человека, USD (необязательно)
          <input type="number" min={0} value={r.budgetUsdPerPerson ?? ""} onChange={(e) => set("budgetUsdPerPerson", e.target.value === "" ? undefined : Number(e.target.value))} /></label>
        <label className={s.chk}><input type="checkbox" checked={!!r.cruise}
          onChange={(e) => set("cruise", e.target.checked ? { date: r.arrival, allAboard: "17:00" } : undefined)} />Я приеду на круизном лайнере (один день в порту)</label>
        {r.cruise && (
          <div className={s.row}>
            <label>Дата захода<input type="date" value={r.cruise.date} onChange={(e) => set("cruise", { ...r.cruise!, date: e.target.value })} /></label>
            <label>«Все на борт» (время судна)<input type="time" value={r.cruise.allAboard} onChange={(e) => set("cruise", { ...r.cruise!, allAboard: e.target.value })} /></label>
            {submitted && err("cruise") && <em>{ISSUE_RU.cruise_invalid}</em>}
          </div>
        )}
        <fieldset><legend>Интересы</legend>
          {ALL_INTERESTS.map((i) => (
            <label key={i} className={s.chk}><input type="checkbox" checked={r.interests.includes(i)}
              onChange={(e) => set("interests", e.target.checked ? [...r.interests, i] : r.interests.filter((x) => x !== i))} />{INTEREST_RU[i]}</label>
          ))}
        </fieldset>
        <label>Темп поездки
          <select value={r.pace} onChange={(e) => set("pace", e.target.value as Pace)}>
            <option value="relaxed">Спокойный</option><option value="balanced">Умеренный</option><option value="active">Насыщенный</option>
          </select></label>
        <label>Транспорт
          <select value={r.transport} onChange={(e) => set("transport", e.target.value as Transport)}>
            {Object.entries(TRANSPORT_RU).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select></label>
        <label className={s.chk}><input type="checkbox" checked={r.needsHotel} onChange={(e) => set("needsHotel", e.target.checked)} />Нужна помощь с отелем</label>
        <label className={s.chk}><input type="checkbox" checked={r.hotelBooked} onChange={(e) => set("hotelBooked", e.target.checked)} />Отель уже забронирован</label>
        <label className={s.chk}><input type="checkbox" checked={r.flightBooked} onChange={(e) => set("flightBooked", e.target.checked)} />Авиабилеты уже куплены</label>
        <label>Особые пожелания (необязательно)
          <textarea maxLength={300} rows={3} value={r.specialNeeds ?? ""} onChange={(e) => set("specialNeeds", e.target.value)} />
          <small>Не указывайте паспортные данные, телефон и данные карт.</small></label>
        <button type="submit" disabled={keep&&!selected.length} className={s.cta}>Подготовить заявку</button>
      </form>

      {plan && (
        <section ref={result} tabIndex={-1} className={s.result} aria-live="polite">
          <h2>Ваша заявка готова</h2>
          <p><b>Статус: предложение маршрута.</b> Это не бронь и не цена. Расчёт стоимости пока недоступен — цены подтверждает команда.</p>
          {plan.days.length>0 && <p>Дни приезда и отъезда оставили свободными. Время программы указано без дороги до места встречи.</p>}
          {plan.days.map(day=><article className={s.day} key={day.date}>
            <b>{new Intl.DateTimeFormat("ru-RU",{day:"numeric",month:"long",weekday:"long",timeZone:"UTC"}).format(new Date(day.date))}</b>
            {day.items.map(item=><p key={item.productId}>{item.title}<br/><strong>{schedule(item.slug)}</strong>
              {item.longDay && <><br/>Длинный день для выбранного темпа.</>}</p>)}
          </article>)}
          {remaining.length>0 && <p>Отдельно уточним с вами, как включить в маршрут следующие экскурсии — {remaining.map(p=>p.title).join(" · ")}.</p>}
          {r.cruise && <p>Для выхода с лайнера нужно сверить причал, время высадки и возвращения на борт.</p>}
          {r.childAges.length>0 && <p>Проверим возрастные ограничения и условия для детей.</p>}
          {plan.days.length>0?<p>Время выезда, совместимость программ и дорогу проверит команда.</p>:<p>Для ваших условий маршрут подберём вручную.</p>}
          <pre className={s.brief}>{brief}</pre>
          <p>Нужно подтвердить: цены, наличие мест, гида и билеты{plan.needsConfirmation.includes("hotel") ? ", отель" : ""}{plan.needsConfirmation.includes("flights") ? ", перелёт" : ""}.</p>
          <div className={s.actions}>
            <a href={ruTelegram("ru_planner")} target="_blank" rel="noopener noreferrer">Написать в Telegram</a>
            <a href={wa} target="_blank" rel="noopener noreferrer">Отправить в WhatsApp</a>
            <button type="button" onClick={copy}>{copied ? "Скопировано" : "Скопировать заявку"}</button>
          </div>
        </section>
      )}
    </main>
  );
}
