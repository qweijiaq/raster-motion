"use client";
import { useEffect, useRef, useState } from "react";
import { useAnimatedNumber } from "@/components/demos/AnimatedValue";
import { TicketArt, pad } from "./Art";
import { Segments, type ExampleProps } from "./Controls";
import "./Booking.css";
const times = ["10:00", "13:30", "16:00"];
const steps = ["选择场次", "联系信息", "核对预约", "领取样票"];
function dates() {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return {
      label: d.getMonth() + 1 + " 月 " + d.getDate() + " 日",
      day: "日一二三四五六"[d.getDay()],
      date: pad(d.getDate()),
      month: d.getMonth() + 1,
    };
  });
}
export default function Booking({ lesson = -1, onStudy }: ExampleProps) {
  const [days, fill] = useState<ReturnType<typeof dates>>(() => dates()),
    [tilt, setTilt] = useState({ rx: 0, ry: 0 }),
    [day, choose] = useState(0),
    [slot, time] = useState(lesson === 1 ? 2 : 0),
    [num, count] = useState(lesson === 2 ? 4 : lesson >= 4 ? 2 : 1),
    [step, move] = useState(Math.min(3, Math.max(0, lesson - 2))),
    [name, identify] = useState(lesson >= 3 ? "林溪" : ""),
    [email, contact] = useState(
      lesson >= 4 ? "lin@example.org" : lesson === 3 ? "lin@" : "",
    ),
    [touched, touch] = useState([false, lesson === 3]),
    [notice, say] = useState("");
  const title = useRef<HTMLHeadingElement>(null),
    n = useRef<HTMLInputElement>(null),
    mail = useRef<HTMLInputElement>(null),
    changed = useRef(false);
  useEffect(() => fill(dates()), []);
  useEffect(() => {
    if (changed.current) title.current?.focus({ preventScroll: true });
  }, [step]);
  const spaces = (d: number) => [4 - (d % 3), d % 2 ? 2 : 0, 1 + (d % 4)];
  const remaining = spaces(day),
    limit = remaining[slot],
    total = 80 * num;
  const animTotal = Math.round(useAnimatedNumber(total, 260));
  const errors = [
    name.trim() ? "" : "请填写称呼",
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
      ? ""
      : "请填写完整的邮箱地址",
  ];
  const [prior, remember] = useState<{
    day: number;
    slot: number;
    num: number;
  } | null>(null);
  function adjust(d: number, i: number) {
    const capacity = spaces(d)[i];
    remember(num > capacity ? { day, slot, num } : null);
    choose(d);
    time(i);
    count(Math.min(num, capacity));
  }
  function restore() {
    if (!prior) return;
    choose(prior.day);
    time(prior.slot);
    count(prior.num);
    say("已恢复 " + times[prior.slot] + "，共 " + prior.num + " 位");
    remember(null);
    title.current?.focus({ preventScroll: true });
  }
  const [editing, edit] = useState(false);
  const [back, reverse] = useState(false);
  function go(i: number) {
    reverse(i < step);
    changed.current = true;
    say("");
    remember(null);
    move(i);
  }
  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (step === 1) {
      onStudy?.(3);
      touch([true, true]);
      if (errors[0] || errors[1]) {
        (errors[0] ? n : mail).current?.focus();
        return;
      }
    }
    if (editing) {
      edit(false);
      go(2);
    } else if (step < 3) go(step + 1);
  }
  function reset() {
    choose(0);
    time(0);
    count(1);
    identify("");
    contact("");
    touch([false, false]);
    go(0);
    onStudy?.(0);
  }
  function save() {
    onStudy?.(5);
    const lines = Array.from(
      { length: 13 },
      (_, i) =>
        `<path d="M${i * 24 - 12},200 L${i * 17 + 66},0 h${1 + i * 0.95} L${i * 24 + 7},200Z" fill="#f4e6ba"/>`,
    ).join("");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="944" viewBox="0 0 360 472"><rect width="360" height="472" fill="#faf6e9"/><g fill="#1c1b17" font-family="Helvetica Neue,Arial,PingFang SC,sans-serif"><text x="30" y="41" font-size="14" font-weight="bold">Raster Gallery</text><text x="330" y="41" font-size="14" text-anchor="end">06</text><text x="26" y="132" font-size="72" font-weight="bold" letter-spacing="-5">纸上建筑</text><svg x="30" y="158" width="300" height="200" overflow="hidden"><rect width="300" height="200" fill="#161616"/>${lines}</svg><text x="30" y="399" font-size="16" font-weight="bold">${days[day]?.label}　${times[slot]}</text><text x="330" y="399" font-size="16" text-anchor="end">${num} 位</text><text x="30" y="438" font-size="13">演示样票 · 不可入场</text><text x="330" y="438" font-size="16" text-anchor="end">¥ ${total}</text></g></svg>`;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([svg], { type: "image/svg+xml;charset=utf-8" }),
    );
    a.download = "纸上建筑-演示样票.svg";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1800);
  }
  return (
    <section className={"booking phase-" + step}>
      <div
        className="box-office"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          setTilt({ rx: -py * 8, ry: px * 10 });
        }}
        onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      >
        <article
          className="admission"
          style={{
            "--rx": tilt.rx + "deg",
            "--ry": tilt.ry + "deg",
          } as React.CSSProperties}
        >
          <div className="issue-row">
            <b>Raster Gallery</b>
            <span>06</span>
          </div>
          <h2>纸上建筑</h2>
          <TicketArt />
          <div className="issue-row">
            <strong key={day}>
              {days[day]?.label}　{times[slot]}
            </strong>
            <span>{num} 位</span>
          </div>
          <div className="issue-row">
            <small>
              {step === 3 ? "演示样票 · 不可入场" : "建筑与平面设计展"}
            </small>
            <b>¥ {animTotal}</b>
          </div>
          <span className={"ticket-stamp" + (step === 3 ? " is-on" : "")} aria-hidden>
            已出票
          </span>
        </article>
      </div>
      <form noValidate onSubmit={submit}>
        <div className="booking-progress" aria-hidden>
          <i style={{ width: ((step + 1) / 4) * 100 + "%" }} />
        </div>
        <div className="issue-row">
          <span>0{step + 1} / 04</span>
          <small>预约演示 · 不发送信息</small>
        </div>
        <div className="ticket-phase" data-back={back} key={step}>
          <h3 tabIndex={-1} ref={title}>
            {lesson === 2 ? "换场与余票" : steps[step]}
          </h3>
          {step === 0 ? (
            <>
              <p>参观日期　{days[day]?.month} 月</p>
              <div className="days">
                {days.map((d, i) => (
                  <button
                    type="button"
                    key={d.label}
                    aria-label={d.label}
                    aria-pressed={day === i}
                    onClick={() => {
                      const s = spaces(i),
                        t = s[slot] ? slot : 0;
                      onStudy?.(t !== slot ? 1 : num > s[t] ? 2 : 0);
                      adjust(i, t);
                      say(
                        [
                          t !== slot ? "原场次已满，已选 " + times[t] : "",
                          num > s[t] ? "人数已调整为 " + s[t] + " 位" : "",
                        ]
                          .filter(Boolean)
                          .join("，"),
                      );
                    }}
                  >
                    <small>{d.day}</small>
                    {d.date}
                  </button>
                ))}
              </div>
              <p>入场时间</p>
              <div>
                <Segments
                  label="入场时间"
                  options={times.map(
                    (t, i) => t + (remaining[i] ? "" : " 已满"),
                  )}
                  value={slot}
                  set={(i) => {
                    onStudy?.(num > remaining[i] ? 2 : 1);
                    adjust(day, i);
                    say(
                      num > remaining[i]
                        ? "人数已调整为 " + remaining[i] + " 位"
                        : "",
                    );
                  }}
                  disabled={remaining.map((n, i) => (n ? -1 : i))}
                />
              </div>
              <div className="issue-row party">
                <span>
                  参观人数　<small>余 {limit} 位</small>
                </span>
                <div>
                  <button
                    type="button"
                    disabled={num === 1}
                    aria-label="减少人数"
                    onClick={() => {
                      onStudy?.(2);
                      count(num - 1);
                      remember(null);
                      say("");
                    }}
                  >
                    −
                  </button>
                  <b key={num}>{num}</b>
                  <button
                    type="button"
                    disabled={num >= limit}
                    aria-label="增加人数"
                    onClick={() => {
                      onStudy?.(2);
                      count(num + 1);
                      remember(null);
                      say("");
                    }}
                  >
                    ＋
                  </button>
                </div>
              </div>
              <small role="status">{notice}</small>
              {prior && (
                <button type="button" className="undo-limit" onClick={restore}>
                  恢复原场次与 {prior.num} 位 ↶
                </button>
              )}
            </>
          ) : step === 1 ? (
            <>
              {["称呼", "电子邮箱"].map((label, i) => (
                <label key={i}>
                  {label}
                  <input
                    ref={i ? mail : n}
                    autoComplete="off"
                    inputMode={i ? "email" : "text"}
                    maxLength={i ? 120 : 40}
                    placeholder={i ? "name@example.com" : "你的称呼"}
                    value={i ? email : name}
                    onChange={(e) => (i ? contact : identify)(e.target.value)}
                    aria-invalid={touched[i] && !!errors[i]}
                    aria-describedby={
                      (lesson >= 0 ? "sample-" : "") + "booking-error-" + i
                    }
                    onBlur={() => {
                      onStudy?.(3);
                      touch((old) => old.map((v, j) => v || i === j));
                    }}
                  />
                  <small
                    role="status"
                    id={(lesson >= 0 ? "sample-" : "") + "booking-error-" + i}
                  >
                    {touched[i] && errors[i]}
                  </small>
                </label>
              ))}
            </>
          ) : step === 2 ? (
            <dl>
              {[
                ["场次", days[day]?.label + " " + times[slot]],
                ["人数", num + " 位"],
                ["称呼", name.trim()],
                ["邮箱", email.trim()],
                ["总计", "¥ " + total],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt>
                    {k}
                    {(k === "场次" || k === "称呼") && (
                      <button
                        type="button"
                        className="ticket-edit"
                        aria-label={k === "场次" ? "修改场次" : "修改联系信息"}
                        onClick={() => {
                          onStudy?.(4);
                          edit(true);
                          go(k === "场次" ? 0 : 1);
                        }}
                      >
                        修改
                      </button>
                    )}
                  </dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <>
              <p>样票已生成。预约信息仅用于本次演示，未提交至场馆。</p>
              <button type="button" className="save-ticket" onClick={save}>
                保存样票 SVG ↓
              </button>
            </>
          )}
        </div>
        <div className="issue-row" hidden={lesson === 2}>
          {!editing && step > 0 && step < 3 ? (
            <button type="button" onClick={() => go(step - 1)}>
              ← 上一步
            </button>
          ) : (
            <span />
          )}
          {step === 3 ? (
            <button key="reset" type="button" className="solid" onClick={reset}>
              重新体验
            </button>
          ) : (
            <button key="submit" type="submit" className="solid">
              {editing ? "返回核对 →" : step === 2 ? "生成样票" : "下一步 →"}
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
