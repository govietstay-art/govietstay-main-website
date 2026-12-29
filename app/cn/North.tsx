import { NORTH_TOURS } from "../../lib/northTours";
import s from "../in/Hub.module.css";
import Message from "./Message";
const programs: Record<string, [string, string[]]> = {
  "HN-CITY": [
    "河内市区一日游",
    [
      "约08:00–08:30接人，游镇国寺、胡志明陵周边及独柱寺。",
      "参观民族学博物馆、文庙和火炉监狱，约16:15–16:30结束。含英语导游、门票、午餐和水，闭馆日先确认替代安排。",
    ],
  ],
  "NB-HOALU": [
    "宁平 · 华闾古都与三谷",
    [
      "从河内老城区出发，参观华闾，骑行并享用自助午餐。",
      "三谷乘船约1.5小时，舞洞观景台需爬近500级台阶。约19:00返回河内。",
    ],
  ],
  "NB-BAIDINH": [
    "宁平 · 白亭寺与长安",
    [
      "从河内出发，白亭寺含往返电瓶车，午餐为自助餐。",
      "长安乘船约2小时，穿过溶洞，再到舞洞爬近500级台阶。约19:30返回河内。",
    ],
  ],
  "HL-DAY": [
    "下龙湾一日游船",
    [
      "约07:45–08:45河内老城区接人，中午前后在巡洲港上船。",
      "海上约6小时，船上午餐后游惊讶洞、穿洞和天堂岛，参加日落活动。提前核对皮划艇或竹船安排。",
    ],
  ],
  "SAPA-2D": [
    "沙坝两天一晚 · 吉吉村与番西邦峰",
    [
      "首日从河内乘车到沙坝，吉吉村往返步行约6公里，住沙坝。",
      "次日乘缆车后仍需爬约600级台阶至峰顶区域。午餐后约15:30返程，约21:15到河内市区。单房差、儿童及升级用车另询。",
    ],
  ],
  "HN-NOIBAI": [
    "河内内排机场专车",
    [
      "提供航班号、航站楼、酒店地址、人数及行李件数。",
      "接机时在国内航站楼T1或国际航站楼T2到达厅外举牌等候。到市中心通常约40分钟，视路况而定。提前核对等候和夜间费用。",
    ],
  ],
};
const labels: Record<string, string> = {
  "Full day with lunch": "全天含午餐",
  "Small group of up to 17 guests": "最多17人小团",
  "Standard coach": "普通大巴",
  "Limousine, group of 17–22": "商务车，17至22人团",
  "Hotel: Golden Villa, May Hotel or similar, two sharing":
    "Golden Villa、May Hotel 或同级，两人一间",
  "4-star hotel, two sharing (we confirm the hotel)":
    "四星酒店，两人一间，酒店待确认",
  "4-seat car": "4座",
  "7-seat car": "7座",
  "16-seat van": "16座",
};
function label(v: string) {
  return (
    labels[v] ??
    v
      .replace("4-star", "四星")
      .replace("5-star", "五星")
      .replace("set-menu lunch", "午餐套餐")
      .replace("buffet lunch", "自助午餐")
      .replace("standard coach", "普通大巴")
      .replace("limousine", "商务车")
  );
}
export default function North() {
  return (
    <section className="w sec" id="north">
      <p className="ey">越南北部 · 从河内出发</p>
      <h2>一天去下龙湾，还是留两天去沙坝？</h2>
      <p>
        带父母出行，先看看台阶数和回程时间。以下是英文站公布的参考价，节假日可能加价，儿童及全团总价需按日期确认。
      </p>
      <div className={s.lists}>
        {[NORTH_TOURS.slice(0, 3), NORTH_TOURS.slice(3)].map((group) => (
          <div key={group[0].code}>
            {group.map((t) => {
              const [title, steps] = programs[t.code];
              const car = t.kind === "transfer";
              const image = t.cardPhoto || t.heroPhoto || t.photo;
              return (
                <details key={t.code} data-code={t.code}>
                  <summary>
                    {image.credit ? (
                      <span className={s.thumb} aria-hidden="true">
                        ✈
                      </span>
                    ) : (
                      <img
                        loading="lazy"
                        className={s.thumb}
                        alt=""
                        src={image.src + "-640w.webp"}
                      />
                    )}
                    {title}
                    <small>{car ? "单程专车" : "河内出发"}</small>
                    <strong>确认报价</strong>
                  </summary>
                  <div className={s.program}>
                    <ol>
                      {steps.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ol>
                    {t.prices.map((p) => (
                      <p key={p.label}>
                        {label(p.label)} · {p.vnd.toLocaleString("en-US")} VND /{" "}
                        {p.unit === "per adult" ? "成人" : "单程每车"}
                      </p>
                    ))}
                    {!t.noChildRule && (
                      <p>
                        儿童按身高分档，满1.2米计成人。每两名成人可带一名儿童享相应儿童价，第二名儿童按成人价的
                        {t.secondChildFull ? "100%" : "50%"}
                        计算。请提供每位孩子的身高。
                      </p>
                    )}
                    <a href={"/tours/northern-vietnam/" + t.slug}>
                      查看完整行程和条款（英文）
                    </a>
                    <a href={"#tour-" + t.code}>填写询价表（英文） →</a>
                    <Message
                      text={`您好，想咨询 /cn ${title}（${t.code}）。日期、人数、儿童身高、酒店及需求：… 请确认接送范围和总价。`}
                    />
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
