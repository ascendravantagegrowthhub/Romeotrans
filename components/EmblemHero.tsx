"use client";

import { useRef } from "react";

// Position and size of each sound-wave bar, in the 1536x1024 pixel space of the emblem image.
const BARS: [number, number, number, number][] = [
  [602, 397, 22, 60],
  [644, 365, 29, 122],
  [691, 322, 34, 202],
  [745, 267, 41, 298],
  [802, 316, 39, 207],
  [856, 357, 33, 130],
  [908, 389, 23, 68],
];

const CSS = `
.em-stage{perspective:1100px}
.em-tilt{position:relative;transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .2s ease-out;transform-style:preserve-3d}
.em-glow{position:absolute;inset:-12% -8%;background:radial-gradient(closest-side,rgba(37,99,235,.55),transparent 70%);filter:blur(30px);animation:em-pulse 4s ease-in-out infinite;z-index:0}
.em-float{position:relative;z-index:1;animation:em-float 7s ease-in-out infinite}
.em-frame{position:relative;aspect-ratio:3/2;border-radius:28px;overflow:hidden;background:#020817;box-shadow:0 40px 80px -30px rgba(37,99,235,.65),0 0 0 1px rgba(96,165,250,.25)}
.em-frame img{display:block;width:100%;height:100%;object-fit:cover}
.em-bars{position:absolute;inset:0;width:100%;height:100%;filter:drop-shadow(0 0 9px rgba(56,189,248,.9))}
.em-bar{transform-box:fill-box;transform-origin:center;animation:em-eq 1.3s ease-in-out infinite alternate}
.em-frame::after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.14) 50%,transparent 65%);transform:translateX(-120%);animation:em-shine 7s ease-in-out infinite;pointer-events:none}
@keyframes em-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
@keyframes em-pulse{0%,100%{opacity:.5}50%{opacity:1}}
@keyframes em-eq{from{transform:scaleY(.25)}to{transform:scaleY(1)}}
@keyframes em-shine{0%,55%{transform:translateX(-120%)}100%{transform:translateX(120%)}}
.reveal:not(.in) .word,.reveal:not(.in) .flag-word{animation-play-state:paused}
@media (prefers-reduced-motion:reduce){.em-float,.em-glow,.em-bar,.em-frame::after{animation:none}}
`;

export default function EmblemHero() {
  const tilt = useRef<HTMLDivElement>(null);

  function move(e: React.PointerEvent<HTMLDivElement>) {
    const el = tilt.current;
    if (!el || e.pointerType === "touch") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${x * 12}deg`);
    el.style.setProperty("--rx", `${-y * 9}deg`);
  }

  function leave() {
    const el = tilt.current;
    if (!el) return;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
  }

  return (
    <div className="em-stage" onPointerMove={move} onPointerLeave={leave}>
      <style>{CSS}</style>
      <div ref={tilt} className="em-tilt">
        <div className="em-glow" aria-hidden />
        <div className="em-float">
          <div className="em-frame">
            <img
              src="/emblem.webp"
              alt="Romeotrans: headphones with a live sound wave"
              width={1200}
              height={800}
              fetchPriority="high"
            />
            <svg className="em-bars" viewBox="0 0 1536 1024" preserveAspectRatio="none" aria-hidden>
              <defs>
                <linearGradient id="em-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#9BE9FF" />
                  <stop offset="0.5" stopColor="#22B5FF" />
                  <stop offset="1" stopColor="#0A84F0" />
                </linearGradient>
              </defs>
              {BARS.map(([x, y, bw, bh], i) => (
                <rect
                  key={i}
                  className="em-bar"
                  x={x}
                  y={y}
                  width={bw}
                  height={bh}
                  rx={bw / 2}
                  fill="url(#em-grad)"
                  stroke="#C9F3FF"
                  strokeOpacity="0.6"
                  strokeWidth="2"
                  style={{ animationDelay: `${-i * 0.27}s`, animationDuration: `${0.95 + (i % 4) * 0.22}s` }}
                />
              ))}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
