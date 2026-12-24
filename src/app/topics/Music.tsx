"use client";
import { useLayoutEffect, useEffect, useState, useRef } from "react";
import { Groove, pad } from "./Art";
import { Track, type ExampleProps } from "./Controls";
import "./Music.css";
type Song = { name: string; src: string; lines?: string[]; times?: number[] };
const samples: Song[] = [
  {
    name: "河岸的早晨",
    src: "/plates/dawn-zh.mp3",
    lines: [
      "清晨，第一班电车驶过桥头。",
      "河面上，一艘小船慢慢靠岸。",
      "岸边的旧书店开门了。",
    ],
    times: [0, 3.6, 7.1],
  },
  {
    name: "At the River",
    src: "/plates/dawn-en.mp3",
    lines: [
      "The first tram crosses the bridge at dawn.",
      "A boat slips quietly into port.",
      "The old bookshop opens its doors.",
    ],
    times: [0, 2.55, 4.9],
  },
];
const clock = (t: number) =>
  pad(Math.floor(t / 60)) + ":" + pad(Math.floor(t % 60));
export default function Music({ lesson = -1, onStudy }: ExampleProps) {
  const [songs, queue] = useState(samples),
    [at, select] = useState(0),
    [playing, play] = useState(false),
    [duration, length] = useState(0),
    [time, tick] = useState(0),
    [bars, draw] = useState<number[]>([]),
    [compact, shrink] = useState(
      lesson === 7 || lesson === 4 || lesson === 2 || lesson === 5,
    ),
    [repeat, loop] = useState(false),
    [error, warn] = useState(""),
    [gain, volume] = useState(0.65),
    [silent, mute] = useState(lesson === 3);
  const [cue, mark] = useState<number | null>(null);
  const audio = useRef<HTMLAudioElement>(null),
    upload = useRef<HTMLInputElement>(null),
    urls = useRef<string[]>([]);
  const song = songs[at],
    active = song.times?.reduce((a, t, i) => (t <= time ? i : a), 0);
  useEffect(() => {
    const el = audio.current!;
    el.volume = gain;
    el.muted = silent;
  }, [gain, silent]);
  useEffect(
    () => () => urls.current.forEach((u) => URL.revokeObjectURL(u)),
    [],
  );
  useEffect(() => {
    let live = true;
    const controller = new AbortController();
    draw([]);
    async function read() {
      const response = await fetch(song.src, { signal: controller.signal });
      if (Number(response.headers.get("content-length")) > 32e6) {
        await response.body?.cancel();
        return;
      }
      const bytes = await response.arrayBuffer();
      if (!live || bytes.byteLength > 32e6) return;
      const ctx = new OfflineAudioContext(1, 1, 22050);
      const data = (await ctx.decodeAudioData(bytes)).getChannelData(0);
      const peaks = Array.from({ length: 116 }, (_, i) => {
        const size = Math.floor(data.length / 116);
        let peak = 0;
        for (let j = i * size; j < (i + 1) * size; j += 4)
          peak = Math.max(peak, Math.abs(data[j]));
        return peak;
      });
      const max = Math.max(0.001, ...peaks);
      if (live) draw(peaks.map((v) => Math.sqrt(v / max)));
    }
    read().catch(() => {
      if (live) draw([]);
    });
    return () => {
      live = false;
      controller.abort();
    };
  }, [song.src]);
  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    function follow() {
      const player = audio.current;
      if (!player || player.paused) return;
      tick(player.currentTime);
      frame = requestAnimationFrame(follow);
    }
    frame = requestAnimationFrame(follow);
    return () => cancelAnimationFrame(frame);
  }, [playing, song.src]);
  function start() {
    warn("");
    audio.current?.play().catch((e) => {
      if (e.name !== "AbortError") warn("无法播放这个文件，请选择其他音频。");
    });
  }
  function seek(t: number) {
    if (!duration) return;
    audio.current!.currentTime = t;
    tick(t);
  }
  function go(i: number, list = songs, resume = playing) {
    const j = (i + list.length) % list.length;
    const a = audio.current!;
    a.pause();
    play(false);
    warn("");
    select(j);
    tick(0);
    length(0);
    a.src = list[j].src;
    a.load();
    if (resume) start();
  }
  const rows = useRef<HTMLDivElement>(null),
    before = useRef(new Map<Element, number>());
  useLayoutEffect(() => {
    for (const [node, top] of before.current) {
      const delta = top - node.getBoundingClientRect().top;
      if (delta)
        node.animate(
          [{ translate: "0 " + delta + "px" }, { translate: "0 0" }],
          { duration: 430, easing: "cubic-bezier(.18,.8,.22,1)" },
        );
    }
    before.current.clear();
  }, [songs]);
  useLayoutEffect(() => {
    const panel = rows.current;
    const current = panel?.querySelector<HTMLElement>(
      "[aria-pressed=true]",
    )?.parentElement;
    if (!panel || !current || panel.scrollHeight <= panel.clientHeight) return;
    const y = current.offsetTop;
    const sticky = panel.firstElementChild?.clientHeight || 0;
    if (
      y < panel.scrollTop + sticky ||
      y + current.offsetHeight > panel.scrollTop + panel.clientHeight
    )
      panel.scrollTop =
        y - (panel.clientHeight + sticky - current.offsetHeight) / 2;
  }, [song]);
  function shift(i: number, d: number) {
    const j = i + d;
    if (j < 0 || j >= songs.length) return;
    onStudy?.(7);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      rows.current?.querySelectorAll(".track-row").forEach((row, k) => {
        if (k !== i && k !== j) return;
        const top = row.getBoundingClientRect().top;
        row.getAnimations().forEach((a) => a.cancel());
        before.current.set(row, top);
      });
    }
    const list = [...songs];
    [list[i], list[j]] = [list[j], list[i]];
    queue(list);
    select(list.indexOf(song));
  }
  return (
    <section className={"listening" + (compact ? " miniature" : "")}>
      <audio
        hidden
        ref={audio}
        src={samples[0].src}
        preload="metadata"
        loop={repeat}
        onPlaying={() => play(true)}
        onPause={() => play(false)}
        onTimeUpdate={(e) => tick(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => length(e.currentTarget.duration || 0)}
        onEnded={() => {
          if (!repeat && at < songs.length - 1) go(at + 1, songs, true);
        }}
        onError={() => warn("音频无法读取，请换一首。")}
      />
      <div className="turntable">
        <span className={"strobe-led" + (playing ? " on" : "")} aria-hidden />
        <Groove playing={playing} hue={at} />
        <div
          className="arm"
          data-on={playing}
          style={{
            transform: playing
              ? "rotate(" +
                ((duration ? time / duration : 0) * 13 + 23) +
                "deg)"
              : "rotate(0deg)",
          }}
        />
      </div>
      <div className="deck" inert={lesson === 6}>
        <div className="issue-row">
          <small>RASTER　/　{pad(at + 1)}</small>
          <button
            onClick={() => {
              shrink(!compact);
              onStudy?.(4);
            }}
          >
            {compact ? "展开 ↗" : "迷你播放 ↘"}
          </button>
        </div>
        <div>
          <h2 aria-label={song.name}>
            {song.name.length > 19 ? (
              <>
                <span>{song.name.slice(0, -10)}</span>
                <span>{song.name.slice(-10)}</span>
              </>
            ) : (
              song.name
            )}
          </h2>
          <p>{song.lines ? "朗读样本" : "本地音频"}</p>
        </div>
        <div
          className="sound-strip"
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            mark(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)));
          }}
          onPointerLeave={() => mark(null)}
        >
          {cue !== null && duration > 0 && (
            <>
              <span className="cue-line" style={{ left: 100 * cue + "%" }} aria-hidden />
              <output style={{ left: 100 * cue + "%" }}>
                <span style={{ transform: "translateX(-" + cue * 100 + "%)" }}>
                  {clock(duration * cue)}.{Math.floor(duration * cue * 10) % 10}
                </span>
              </output>
            </>
          )}
          <Track
            label="播放进度"
            max={duration || 1}
            value={time}
            step={0.1}
            desc={clock(time)}
            set={(t) => {
              seek(t);
              onStudy?.(1);
            }}
          >
            {bars.length ? (
              <div className="audio-bars">
                {bars.map((v, i) => (
                  <i
                    key={i}
                    style={{
                      height: 4 + 96 * v + "%",
                      opacity: i / 116 <= time / duration ? 1 : 0.44,
                    }}
                  />
                ))}
              </div>
            ) : null}
          </Track>
          <div className="issue-row stamps">
            <span>{clock(time)}</span>
            <span>{clock(duration)}</span>
          </div>
        </div>
        <div className="transport">
          <button aria-label="上一首" onClick={() => go(at - 1)}>
            <svg viewBox="0 0 22 20">
              <path d="M2 2h2v16H2z M19 2L5 10l14 8z" />
            </svg>
          </button>
          <button
            className="play-record"
            aria-label={playing ? "暂停" : "播放"}
            onClick={() => {
              onStudy?.(0);
              if (playing) audio.current?.pause();
              else start();
            }}
          >
            <svg viewBox="0 0 22 20">
              <path
                d={playing ? "M4 2H9V18H4ZM13 2H18V18H13Z" : "M5 1L20 10L5 19Z"}
              />
            </svg>
          </button>
          <button aria-label="下一首" onClick={() => go(at + 1)}>
            <svg viewBox="0 0 22 20">
              <path d="M18 2h2v16h-2z M3 2L17 10 3 18z" />
            </svg>
          </button>
          <button aria-pressed={repeat} onClick={() => loop(!repeat)}>
            {repeat ? "单曲循环" : "顺序播放"}
          </button>
        </div>
        <div className="gain">
          <button
            aria-pressed={silent}
            onClick={() => {
              mute(!silent);
              onStudy?.(3);
            }}
          >
            {silent ? "恢复" : "静音"}
          </button>
          <Track
            label="音量"
            value={silent ? 0 : gain}
            set={(n) => {
              onStudy?.(3);
              volume(n);
              mute(false);
            }}
          />
          <small>{silent ? 0 : Math.round(gain * 100)}</small>
        </div>
        {error && <p role="alert">{error}</p>}
      </div>
      <div ref={rows} className="queue">
        <div className="issue-row">
          <h3>播放队列{songs.length > 5 && <small>{songs.length}</small>}</h3>
          <input
            type="file"
            hidden
            ref={upload}
            accept="audio/*"
            multiple
            onChange={(e) => {
              const tracks = Array.from(e.target.files || []).map((f) => {
                const src = URL.createObjectURL(f);
                urls.current.push(src);
                return { src, name: f.name.replace(/\.[^.]+$/, "") };
              });
              if (tracks.length) {
                const all = [...songs, ...tracks];
                queue(all);
                onStudy?.(2);
                go(songs.length, all, false);
              }
              e.target.value = "";
            }}
          />
          <button onClick={() => upload.current?.click()}>导入音频 ↑</button>
        </div>
        {songs.map((s, i) => (
          <div key={s.src} className="track-row">
            <button
              aria-label={s.name}
              aria-pressed={at === i}
              onClick={() => go(i, songs, true)}
            >
              <small>{pad(i + 1)}</small>
              {s.name.length > 19 ? (
                <>
                  <span>{s.name.slice(0, -10)}</span>
                  <span>{s.name.slice(-10)}</span>
                </>
              ) : (
                s.name
              )}
            </button>
            <button
              disabled={!i}
              aria-label={"上移 " + s.name}
              onClick={() => shift(i, -1)}
            >
              ↑
            </button>
            <button
              disabled={i === songs.length - 1}
              aria-label={"下移 " + s.name}
              onClick={() => shift(i, 1)}
            >
              ↓
            </button>
          </div>
        ))}
      </div>
      {song.lines && (
        <div className="spoken">
          {song.lines.map((line, i) => (
            <button
              key={i}
              aria-current={active === i}
              onClick={() => {
                onStudy?.(5);
                seek(song.times![i]);
                start();
              }}
            >
              {line}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
