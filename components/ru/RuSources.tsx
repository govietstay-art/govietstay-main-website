import { ruStyles as s } from "./RuShell";

export type RuSource = { label: string; url: string };

// "Sources and verification" block for RU guides: every practical fact (hours, tickets, travel
// times, season) is tied to a public source and the date the team last checked it.
export default function RuSources({ sources, verified, note }: { sources: RuSource[]; verified: string; note?: string }) {
  return (
    <section className={s.sectionIvory} aria-label="Источники и проверка данных">
      <div className={s.wrap} style={{ maxWidth: 860 }}>
        <div className={`${s.card} ${s.block}`}>
          <p className={s.eyebrow}>Источники и проверка</p>
          <p>Факты в этом материале проверены командой GoVietStay <time dateTime={verified}>{formatRu(verified)}</time>. Часы работы, цены и расписания во Вьетнаме меняются, поэтому перед выездом мы сверяем их ещё раз на вашу дату.</p>
          <ul className={s.check}>
            {sources.map((x) => (
              <li key={x.url}><a href={x.url} target="_blank" rel="noopener noreferrer nofollow">{x.label} ↗</a></li>
            ))}
          </ul>
          {note ? <p>{note}</p> : null}
        </div>
      </div>
    </section>
  );
}

const MONTHS = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
function formatRu(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
