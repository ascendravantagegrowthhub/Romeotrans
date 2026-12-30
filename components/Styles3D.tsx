const CSS = `
.card3d{transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s,border-color .2s;transform-style:preserve-3d}
.card3d:hover{transform:perspective(900px) rotateX(3deg) rotateY(-5deg) translateY(-6px);box-shadow:0 28px 44px -22px rgba(37,99,235,.45)}
.icon3d{display:inline-flex;align-items:center;justify-content:center;width:52px;height:52px;border-radius:16px;color:rgb(var(--on-primary));background:linear-gradient(145deg,rgb(var(--primary)),rgb(var(--primary-hover)));box-shadow:inset 0 2px 0 rgba(255,255,255,.4),inset 0 -3px 0 rgba(0,0,0,.18),0 14px 22px -8px rgba(37,99,235,.65)}
.ring3d{position:absolute;border-radius:9999px;border:3px solid rgb(var(--primary)/.35);transform:rotateX(70deg) rotateZ(0deg);animation:ring-spin 16s linear infinite;pointer-events:none}
@keyframes ring-spin{to{transform:rotateX(70deg) rotateZ(360deg)}}

/* hero background picture, blended into the page so it works in light and dark mode */
.hero-bg{position:absolute;top:0;bottom:0;right:0;width:min(100%,880px);pointer-events:none;
  -webkit-mask-image:linear-gradient(to right,transparent 0%,#000 40%),linear-gradient(to bottom,#000 65%,transparent 100%);
  -webkit-mask-composite:source-in;
  mask-image:linear-gradient(to right,transparent 0%,#000 40%),linear-gradient(to bottom,#000 65%,transparent 100%);
  mask-composite:intersect;
  mix-blend-mode:multiply;opacity:.6}
.hero-bg img{display:block;width:100%;height:100%;object-fit:cover;object-position:right center}
.dark .hero-bg{mix-blend-mode:screen;opacity:.7;filter:invert(1) hue-rotate(180deg)}
@media (max-width:767px){.hero-bg{opacity:.25}.dark .hero-bg{opacity:.3}}

/* layered isometric stack */
.iso-scene{perspective:1400px;display:flex;justify-content:center;padding:70px 0 90px}
.iso{position:relative;width:min(400px,78vw);height:250px;transform-style:preserve-3d;transform:rotateX(58deg) rotateZ(-38deg);transition:transform .7s cubic-bezier(.2,.8,.2,1);animation:iso-float 8s ease-in-out infinite}
.iso:hover{transform:rotateX(48deg) rotateZ(-30deg)}
.iso-layer{position:absolute;border-radius:22px;border:1px solid rgb(var(--border));background:rgb(var(--card));box-shadow:0 36px 50px -22px rgba(8,20,38,.5);padding:20px;transition:transform .7s cubic-bezier(.2,.8,.2,1)}
.iso-layer.l1{inset:0;transform:translateZ(0)}
.iso-layer.l2{inset:12% 6% 12% 6%;transform:translateZ(70px)}
.iso-layer.l3{inset:auto 3% 6% 34%;height:92px;transform:translateZ(140px);background:rgb(var(--primary));color:rgb(var(--on-primary));border-color:transparent}
.iso:hover .l2{transform:translateZ(95px)}
.iso:hover .l3{transform:translateZ(190px)}
@keyframes iso-float{0%,100%{translate:0 0}50%{translate:0 -14px}}
@media (prefers-reduced-motion:reduce){.ring3d,.iso{animation:none}}
`;

export default function Styles3D() {
  return <style>{CSS}</style>;
}
