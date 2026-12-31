import "../../components/b/home/BHome.css";
import m from "./Market.module.css";
import styles from "../in/Hub.module.css";
import Postcard from "./Postcard";
import Contact from "./Contact";
export const payPath = "/be/vietnam-payment-guide";
export const paymentHelp =
  "https://wa.me/84937762607?text=" +
  encodeURIComponent(
    "Здравствуйте! Я из Беларуси. Прошу проверить статус заказа и доступные способы оплаты до новой попытки. Номер заказа: … Сумма и валюта: … Время и статус операции: …",
  );
const menu = {
  "vietnam-travel": "В’етнам",
  "phu-quoc": "Фукуок",
  "phu-quoc-tours": "Астравы",
  "da-nang-hoi-an": "Дананг і Хойан",
  "hue-central-vietnam": "Хюэ",
  "vietnam-payment-guide": "Аплата",
};
export default function Heading({
  slug,
  title,
  lead,
  wa,
  children,
}: {
  slug: string;
  title: string;
  lead: string;
  wa: string;
  children: React.ReactNode;
}) {
  const pay = slug === "vietnam-payment-guide";
  const [start, end] = title.split(": ");
  return (
    <div className={`gvsb ${styles.hub} ${m.market}`}>
      <header className="w top">
        <a className="brand" href="/">
          <img
            src="/b/img/logo.webp"
            width="44"
            height="44"
            loading="lazy"
            alt=""
          />
          <span>
            GoVietStay<small>Па-беларуску</small>
          </span>
        </a>
        <nav>
          <a href="/be/vietnam-travel">Даведнік</a>
          <a href={payPath}>Аплата</a>
          <a href="#byn">Разлік у BYN</a>
        </nav>
        <div className="rt">
          <a className="hdr-wa" href={wa}>
            WhatsApp
          </a>
        </div>
      </header>
      <section className="w hero2">
        <div className="htxt">
          <p className="ey2">
            <span className="dot" />
            В’етнам · Падтрымка па-руску
          </p>
          <h1>
            {start}: <i>{end}</i>
          </h1>
          <p className={styles.note}>{lead}</p>
          <div className="hcta2">
            <a className="go" href={pay ? wa : "#tours"}>
              {pay ? "Праверыць статус" : "Выбраць экскурсію"}
            </a>
            <a href={pay ? "#help" : "#guide"}>
              {pay ? "Што рабіць далей" : "Чытаць даведнік"} ↓
            </a>
          </div>
        </div>
        <Postcard market={slug} />
      </section>
      <nav className={`w ${styles.jump}`} aria-label="Раздзелы">
        {Object.entries(menu).map(([key, label]) => (
          <a
            key={key}
            href={"/be/" + key}
            aria-current={slug === key ? "page" : undefined}
          >
            {label}
          </a>
        ))}
        {!pay && (
          <>
            <a href="#tickets">Квіткі</a>
            <a href="#cars">Аўто</a>
            <a href="#routes">Планы</a>
            <a href="#inquiry">Запыт</a>
          </>
        )}
        <a href="#byn">VND → BYN</a>
        <a href="#questions">Пытанні</a>
      </nav>
      {children}
      <Contact wa={wa} />
    </div>
  );
}
