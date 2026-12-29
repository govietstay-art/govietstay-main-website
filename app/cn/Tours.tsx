import programs from "./tours.json";
import terms from "./terms.json";
const localize = (v: string) => terms[v as keyof typeof terms] ?? v;
import { EN_TOURS } from "../../lib/enTourCatalog";
import { tours } from "../../lib/homeTours";
import { PHU_QUOC_TOUR_DETAILS } from "../../lib/phuQuocTourDetails";
import photos from "../in/photos.json";
import s from "../in/Hub.module.css";
import Message from "./Message";
const money = (n: number) => n.toLocaleString("en-US") + " VND";
export default function Tours() {
  return (
    <section className="w sec" id="tours">
      <p className="ey">岘港 · 会安 · 顺化 · 富国岛</p>
      <h2>一日游费用和行程明细</h2>
      <p>
        以下为英文站标准产品，按成人、儿童分别计价。拼团会与其他客人同行。想单独用车、指定中文导游或申请试运营价，请另行询价，勿把不同套餐的价格相加。
      </p>
      <div className={s.lists}>
        {(["central", "phu-quoc"] as const).map((region) => (
          <div key={region} id={region}>
            <h3>{region === "central" ? "岘港、会安和顺化" : "富国岛"}</h3>
            {EN_TOURS.filter((t) => t.region === region).map((t) => {
              const local = tours.find((x) => x.title === t.name);
              const island =
                PHU_QUOC_TOUR_DETAILS[t.code.slice(3).replaceAll("-", " ")];
              const format = ["DN-HAIVAN", "DN-ATV", "DN-OMAKASE"].includes(
                t.code,
              )
                ? "私人安排"
                : t.code === "DN-SUNSET"
                  ? "游船套餐"
                  : "拼团";
              const { steps, title } =
                programs[t.code as keyof typeof programs];
              return (
                <details key={t.code} data-code={t.code}>
                  <summary>
                    <img
                      className={s.thumb}
                      loading="lazy"
                      alt=""
                      src={photos[t.code as keyof typeof photos]}
                    />
                    {title}
                    <small>
                      {format} · {localize(local?.duration ?? island.time)}
                    </small>
                    <strong>
                      {t.mode === "quote"
                        ? "需询价"
                        : "成人 " +
                          money(Math.min(...t.options.map((o) => o.adult))) +
                          " 起"}
                    </strong>
                  </summary>
                  <div className={s.program}>
                    {t.mode === "estimate" &&
                      t.options.map((o) => (
                        <p key={o.id}>
                          <b>{localize(o.label)}</b> · 成人 {money(o.adult)} ·
                          儿童{" "}
                          {o.child && !o.childByQuote
                            ? money(o.child)
                            : "需询价"}
                          <br />
                          4位成人 · {money(4 * o.adult)}
                        </p>
                      ))}
                    <p>请提供儿童年龄和身高，按出行日期复核票价和接送范围。</p>
                    <a href={"#tour-" + t.code}>
                      {t.mode === "quote"
                        ? "填写询价表（英文）"
                        : "按人数估算总价（英文表单）"}{" "}
                      →
                    </a>
                    <Message
                      text={`您好，我想咨询 /cn 标准产品 ${title}（${t.code}）。出行日期：… 成人：… 儿童年龄和身高：… 酒店：… 请分别确认标准套餐和私人安排的总价及包含项目。`}
                    />
                    <ol>
                      {steps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                    <p>
                      <b>包含</b> ·{" "}
                      {(local?.included ?? island.includesEn)
                        .map(localize)
                        .join(" · ")}
                    </p>
                    {local ? (
                      <>
                        <p>
                          <b>不含</b> ·{" "}
                          {local.notIncluded.map(localize).join(" · ")}
                        </p>
                        <p>
                          儿童规定 ·{" "}
                          {local.childPolicy
                            .filter((x) => !x.includes("VND"))
                            .map(localize)
                            .join(" ")}
                        </p>
                      </>
                    ) : (
                      island.noteEn && <p>{localize(island.noteEn)}</p>
                    )}
                  </div>
                </details>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
