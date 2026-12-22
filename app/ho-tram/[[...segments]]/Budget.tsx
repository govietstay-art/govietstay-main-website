"use client";
import {useState} from "react";
import s from "./HoTram.module.css";

export default function Budget({ru}:{ru:boolean}){
 const [days,setDays]=useState(30);
 const [inputs,setInputs]=useState(["","","",""]);
 const [rent,food,rides,extra]=inputs.map(Number);
 const total=rent*days/30+(food+rides)*days+extra;
 const labels=ru?["Жильё и счета за 30 дней","Питание в день","Транспорт в день","Разовые расходы за поездку"]:["Room and bills per 30 days","Daily food","Daily transport","One-off trip expenses"];
 return <section className={s.budget}>
 <h2>{ru?"Бюджет всей группы":"Your group budget"} · VND</h2>
 <label>{ru?"Дней":"Days"} <select value={days} onChange={e=>setDays(Number(e.target.value))}>{[30,60,90].map(n=><option key={n}>{n}</option>)}</select></label>
 {labels.map((label,i)=><label key={label}>{label}<input inputMode="numeric" placeholder="0" value={inputs[i]} onChange={e=>{
 const value=e.target.value.replace(/\D/g,"").slice(0,11);
 setInputs(inputs.map((x,k)=>k===i?value:x));
 }}/></label>)}
 <output aria-live="polite">{ru?"Итого":"Total"} · {total.toLocaleString(ru?"ru-RU":"en-US")} VND</output>
 <small>{ru?"Пустые поля считаются нулём. Это ваш расчёт, не предложение цены.":"Blank fields count as zero. This estimate uses your entries only."}</small>
 </section>
}