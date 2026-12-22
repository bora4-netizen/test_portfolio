import { useEffect, useRef } from 'react';

interface Point {
  x: number;
  y: number;
  px: number;
  py: number;
  w: number;
}

const CARD_STYLES = `
  .hc {
    position: relative;
    width: min(80vw, 308px);
    margin: 0 auto;
    color: #d1fae5;
    transition: opacity 0.4s, visibility 0.4s;
  }

  .hc.hc-hidden {
    opacity: 0;
    visibility: hidden;
  }

  .hc-strap {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
    pointer-events: none;
  }

  .hc-holder {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    transform-origin: 50% 8px;
    perspective: 1100px;
    cursor: grab;
    user-select: none;
  }

  .hc-holder,
  .hc-holder * {
    touch-action: pan-y !important;
  }

  .hc-spin {
    position: relative;
    transform-style: preserve-3d;
  }

  .hc-front {
    display: flex;
    flex-direction: column;
    align-items: center;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
  }

  .hc-back {
    position: absolute;
    left: 0;
    right: 0;
    top: 63px;
    bottom: 0;
    display: grid;
    place-content: center;
    text-align: center;
    border-radius: 26px;
    border: 1px solid rgba(196, 181, 253, 0.45);
    background: linear-gradient(145deg, #17132d, #090d20 55%, #21112d);
    color: #e9d5ff;
    font: 700 14px/2 monospace;
    letter-spacing: 0.16em;
    transform: rotateY(180deg);
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 0 35px rgba(167, 139, 250, 0.2);
  }

  .hc-text-gradient {
    color: transparent;
    background: linear-gradient(90deg, #34d399, #22d3ee);
    -webkit-background-clip: text;
    background-clip: text;
  }

  .hc-strap [data-edge] {
    stroke: rgba(167, 139, 250, 0.38);
    filter: drop-shadow(0 0 8px rgba(192, 132, 252, 0.42));
  }

  .hc-strap [data-rope] {
    stroke: #171329;
  }

  .hc-strap text {
    fill: rgba(240, 230, 255, 0.9);
  }

  /* ===== HOLOGRAPHIC ID CARD THEME ===== */
  .hc-glow-frame {
    isolation: isolate;
    border: 1px solid transparent;
    background:
      linear-gradient(145deg, rgba(18, 15, 39, 0.97), rgba(8, 13, 29, 0.98) 48%, rgba(26, 12, 38, 0.97)) padding-box,
      linear-gradient(125deg, #67e8f9, #a78bfa 24%, #f0abfc 48%, #f9a8d4 68%, #67e8f9) border-box;
    box-shadow:
      0 42px 90px -30px rgba(0, 0, 0, 0.96),
      0 0 34px rgba(167, 139, 250, 0.25),
      0 0 70px rgba(103, 232, 249, 0.13),
      inset 0 1px 0 rgba(255, 255, 255, 0.22);
  }

  .hc-glow-frame::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 1;
    pointer-events: none;
    border-radius: inherit;
    opacity: 0.24;
    background: linear-gradient(
      118deg,
      transparent 5%,
      rgba(103, 232, 249, 0.5) 18%,
      transparent 31%,
      rgba(216, 180, 254, 0.48) 49%,
      transparent 63%,
      rgba(249, 168, 212, 0.38) 78%,
      transparent 92%
    );
    background-size: 220% 220%;
    animation: hc-holo-drift 9s ease-in-out infinite alternate;
    mix-blend-mode: screen;
  }

  .hc-glow-frame::after {
    content: "";
    position: absolute;
    inset: -70% -45%;
    z-index: 2;
    pointer-events: none;
    background: linear-gradient(
      112deg,
      transparent 43%,
      rgba(255, 255, 255, 0.13) 49%,
      rgba(165, 243, 252, 0.16) 51%,
      transparent 57%
    );
    transform: translateX(-65%) rotate(8deg);
    animation: hc-holo-shine 7s ease-in-out infinite;
  }

  .hc-glow-frame > .relative.z-10 {
    position: relative;
    z-index: 3;
  }

  .hc-glow-frame .text-emerald-300,
  .hc-glow-frame .text-emerald-400 {
    color: #c4b5fd;
  }

  .hc-glow-frame .text-emerald-100\\/90 {
    color: #e9d5ff;
  }

  .hc-glow-frame .border-emerald-400\\/25,
  .hc-glow-frame .border-emerald-400\\/20 {
    border-color: rgba(196, 181, 253, 0.42);
  }

  .hc-glow-frame .bg-emerald-400\\/10,
  .hc-glow-frame .bg-emerald-400\\/\\[0\\.08\\] {
    background-color: rgba(167, 139, 250, 0.16);
  }

  .hc-glow-frame .bg-gradient-to-r,
  .hc-glow-frame .bg-gradient-to-l {
    filter: hue-rotate(55deg) saturate(1.25);
  }

  .hc-glow-frame .grid-lines {
    opacity: 0.42;
    background-image:
      linear-gradient(to right, rgba(196, 181, 253, 0.16) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(103, 232, 249, 0.14) 1px, transparent 1px);
  }

  .hc-glow-frame img {
    filter: saturate(1.12) contrast(1.04);
  }

  .hc-scan-line {
    animation: hc-scan 3.5s linear infinite;
  }

  @keyframes hc-holo-drift {
    from { background-position: 0% 20%; }
    to { background-position: 100% 80%; }
  }

  @keyframes hc-holo-shine {
    0%, 18% { transform: translateX(-65%) rotate(8deg); opacity: 0; }
    35% { opacity: 0.8; }
    62%, 100% { transform: translateX(65%) rotate(8deg); opacity: 0; }
  }

  @keyframes hc-scan {
    0% { transform: translateY(-100%); }
    100% { transform: translateY(600%); }
  }

  @media (prefers-reduced-motion: reduce) {
    .hc-glow-frame::before,
    .hc-glow-frame::after {
      animation: none;
    }
  }

  .hc-portrait-frame {
    position: relative;
    background:
      radial-gradient(ellipse at 50% 25%, rgba(103, 232, 249, 0.22), transparent 45%),
      linear-gradient(145deg, #211538, #0b1023 65%, #301338);
  }

  .hc-portrait-frame.portrait-missing::after {
    content: "CHORK BORA";
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    color: rgba(233, 213, 255, 0.88);
    font: 700 13px/1 monospace;
    letter-spacing: 0.18em;
    text-shadow: 0 0 18px rgba(103, 232, 249, 0.65);
    background: radial-gradient(circle at center, rgba(167, 139, 250, 0.14), transparent 55%);
  }
`;

export default function HangingCard() {
  const rootRef = useRef<HTMLDivElement>(null);
  const holderRef = useRef<HTMLDivElement>(null);
  const spinRef = useRef<HTMLDivElement>(null);
  const ropeRef = useRef<SVGPathElement>(null);
  const edgeRef = useRef<SVGPathElement>(null);
  const wordsRef = useRef<SVGTextPathElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const holder = holderRef.current;
    const spin = spinRef.current;
    const rope = ropeRef.current;
    const edge = edgeRef.current;
    const words = wordsRef.current;

    if (!root || !holder || !spin || !rope || !edge || !words) {
      return;
    }

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const N = 8;
    const LENGTH = 110;
    const seg = LENGTH / N;

    let width = root.offsetWidth;
    let card = holder.offsetHeight;

    const resize = () => {
      width = root.offsetWidth;
      card = holder.offsetHeight;
      root.style.height = `${LENGTH + card}px`;
    };

    resize();

    const sizes = new ResizeObserver(resize);
    sizes.observe(holder);

    const p: Point[] = [];

    for (let i = 0; i <= N + 1; i += 1) {
      const tilt = calm || i === 0 ? 0 : i * 12;
      const x = width / 2 + tilt;
      const y = i <= N ? i * seg : LENGTH + card;

      p.push({ x, y, px: x, py: y, w: i === 0 ? 0 : i >= N ? 0.15 : 1 });
    }

    let held: {
      dx: number;
      dy: number;
      x: number;
      y: number;
      originX: number;
      originY: number;
    } | null = null;
    let lastX: number | null = null;
    let turn = 0;
    let speed = 0;
    let target = 0;
    let flow = 0;
    let visible = true;

    const local = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };

    const down = (event: PointerEvent) => {
      const mouse = local(event);
      held = {
        dx: p[N].x - mouse.x,
        dy: p[N].y - mouse.y,
        x: p[N].x,
        y: p[N].y,
        originX: event.clientX,
        originY: event.clientY,
      };
      holder.setPointerCapture(event.pointerId);
    };

    const move = (event: PointerEvent) => {
      if (held) {
        const mouse = local(event);
        held.x = mouse.x + held.dx;
        held.y = mouse.y + held.dy;

        if (!calm && Math.abs(target - turn) < 10) {
          const totalX = event.clientX - held.originX;
          const totalY = event.clientY - held.originY;

          if (Math.abs(totalX) >= 36 && Math.abs(totalX) > Math.abs(totalY) * 1.2) {
            target += Math.sign(totalX) * 360;
            held = null;
            lastX = null;

            if (holder.hasPointerCapture(event.pointerId)) {
              holder.releasePointerCapture(event.pointerId);
            }
          }
        }
        return;
      }

      const dx = lastX === null ? 0 : event.clientX - lastX;
      lastX = event.clientX;
      p[N + 1].px -= Math.max(-6, Math.min(6, dx * 0.15));

      if (!calm && Math.abs(dx) >= 12 && Math.abs(target - turn) < 10) {
        target += Math.sign(dx) * 360;
      }
    };

    const up = () => {
      held = null;
      lastX = null;
    };

    const pointerUpEvents = ['pointerup', 'pointercancel', 'pointerleave'];

    holder.addEventListener('pointerdown', down);
    holder.addEventListener('pointermove', move);
    pointerUpEvents.forEach((name) => holder.addEventListener(name, up));

    let lastY = window.scrollY;

    const scroll = () => {
      const push = Math.max(-60, Math.min(60, window.scrollY - lastY));
      lastY = window.scrollY;

      if (held || calm) return;

      for (let i = 1; i < p.length; i += 1) {
        p[i].px -= push * 0.018 * (i / N);
        p[i].py += push * 0.025;
      }
    };

    window.addEventListener('scroll', scroll, { passive: true });

    const home = document.getElementById('home') ?? root.parentElement;
    const onHome = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        root.classList.toggle('hc-hidden', !visible);
      },
      { rootMargin: '-40% 0px 0px 0px' },
    );

    if (home) onHome.observe(home);

    const step = (dt: number) => {
      for (let i = 1; i < p.length; i += 1) {
        const point = p[i];
        const vx = (point.x - point.px) * 0.985;
        const vy = (point.y - point.py) * 0.985;

        point.px = point.x;
        point.py = point.y;
        point.x += vx;
        point.y += vy + 1800 * dt * dt;
      }

      if (held) {
        const dx = held.x - p[0].x;
        const dy = held.y - p[0].y;
        const k = Math.min(1, (LENGTH * 1.35) / (Math.hypot(dx, dy) || 1));

        p[N].x = p[0].x + dx * k;
        p[N].y = p[0].y + dy * k;
      }

      p[0].x = width / 2;

      for (let n = 0; n < 40; n += 1) {
        for (let i = 0; i <= N; i += 1) {
          const a = p[i];
          const b = p[i + 1];
          const len = i < N ? seg : card;
          const wa = held && i === N ? 0 : a.w;
          const wb = held && i + 1 === N ? 0 : b.w;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 1;
          const f = (d - len) / d / (wa + wb || 1);

          a.x += dx * f * wa;
          a.y += dy * f * wa;
          b.x -= dx * f * wb;
          b.y -= dy * f * wb;
        }
      }

      speed += (12 * (target - turn) - 5 * speed) * dt;
      turn += speed * dt;
    };

    const draw = () => {
      const d = `M${p.slice(0, N + 1).map((point) => `${point.x},${point.y}`).join('L')}`;

      edge.setAttribute('d', d);
      rope.setAttribute('d', d);

      flow = (flow + 0.2) % 60;
      words.setAttribute('startOffset', String(flow - 60));

      const end = p[N];
      const low = p[N + 1];
      const angle = -Math.atan2(low.x - end.x, low.y - end.y);

      holder.style.transform = `translate(${end.x - width / 2}px, ${end.y - 8}px) rotate(${angle}rad)`;
      spin.style.transform = Math.abs(target - turn) > 0.3 ? `rotateY(${turn}deg)` : '';
    };

    let frame = 0;
    let before = performance.now();
    let rest = 0;

    const loop = (now: number) => {
      rest += Math.max(0, Math.min((now - before) / 1000, 0.05));
      before = now;

      while (rest >= 1 / 60) {
        if (visible) step(1 / 60);
        rest -= 1 / 60;
      }

      if (visible) draw();
      frame = requestAnimationFrame(loop);
    };

    draw();
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      onHome.disconnect();
      window.removeEventListener('scroll', scroll);
      holder.removeEventListener('pointerdown', down);
      holder.removeEventListener('pointermove', move);
      pointerUpEvents.forEach((name) => holder.removeEventListener(name, up));
    };
  }, []);

  return (
    <>
      <style>{CARD_STYLES}</style>

      <div className="hc" ref={rootRef}>
        <svg className="hc-strap" aria-hidden="true">
          <path data-edge ref={edgeRef} fill="none" stroke="rgba(52,211,153,.3)" strokeWidth="30" />
          <path data-rope ref={ropeRef} id="hc-rope" fill="none" stroke="#0a1417" strokeWidth="28" />
          <text
            fill="rgba(209,250,229,.75)"
            fontSize="6"
            fontWeight="600"
            letterSpacing="1.6"
            dominantBaseline="middle"
            fontFamily="monospace"
          >
            <textPath data-words ref={wordsRef} href="#hc-rope">
              CHORK BORA • CHORK BORA • CHORK BORA • CHORK BORA • CHORK BORA • CHORK BORA • CHORK BORA • CHORK BORA •{' '}
            </textPath>
          </text>
        </svg>

        <div className="hc-holder" ref={holderRef}>
          <div className="hc-spin" ref={spinRef}>
            <div className="hc-front">
              <div
                className="relative z-20 -mt-[37px] h-[88px] w-[60px] drop-shadow-[0_16px_18px_rgba(0,0,0,0.65)]"
                aria-hidden="true"
              >
                <svg viewBox="0 0 60 90" className="h-full w-full overflow-visible" fill="none">
                  <defs>
                    <linearGradient
                      id="clip-metal"
                      x1="11"
                      y1="4"
                      x2="48"
                      y2="84"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#F8FAFC" />
                      <stop offset="0.22" stopColor="#94A3B8" />
                      <stop offset="0.46" stopColor="#E2E8F0" />
                      <stop offset="0.7" stopColor="#64748B" />
                      <stop offset="1" stopColor="#CBD5E1" />
                    </linearGradient>
                    <linearGradient
                      id="clip-dark"
                      x1="14"
                      y1="25"
                      x2="45"
                      y2="82"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#64748B" />
                      <stop offset="0.35" stopColor="#334155" />
                      <stop offset="0.72" stopColor="#1E293B" />
                      <stop offset="1" stopColor="#475569" />
                    </linearGradient>
                  </defs>
                  <rect
                    x="23.5"
                    y="2"
                    width="13"
                    height="26"
                    rx="6.5"
                    stroke="url(#clip-metal)"
                    strokeWidth="4"
                  />
                  <rect
                    x="24.9"
                    y="3.4"
                    width="10.2"
                    height="23.2"
                    rx="5.1"
                    stroke="rgba(255,255,255,0.55)"
                    strokeWidth="0.9"
                  />
                  <rect
                    x="14.5"
                    y="24"
                    width="31"
                    height="18"
                    rx="6.5"
                    fill="url(#clip-dark)"
                    stroke="url(#clip-metal)"
                    strokeWidth="1.6"
                  />
                  <rect
                    x="18.5"
                    y="26.6"
                    width="23"
                    height="2.2"
                    rx="1.1"
                    fill="rgba(255,255,255,0.3)"
                  />
                  <circle
                    cx="30"
                    cy="34.5"
                    r="3.2"
                    fill="#050B0D"
                    stroke="url(#clip-metal)"
                    strokeWidth="1.4"
                  />
                  <circle cx="30" cy="34.5" r="1.05" fill="#34D399" />
                  <rect x="27" y="41" width="6" height="11" fill="url(#clip-metal)" />
                  <path
                    d="M17.5 50.5h25l4.8 7.8v19.2a5 5 0 0 1-5 5H17.7a5 5 0 0 1-5-5V58.3l4.8-7.8Z"
                    fill="url(#clip-dark)"
                    stroke="url(#clip-metal)"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M17.5 51.5h25"
                    stroke="rgba(255,255,255,0.55)"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M18.5 55.8h23"
                    stroke="rgba(0,0,0,0.55)"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                  <rect
                    x="20"
                    y="66.5"
                    width="20"
                    height="4.2"
                    rx="2.1"
                    fill="#030708"
                    stroke="url(#clip-metal)"
                    strokeWidth="1.1"
                  />
                  <path
                    d="M15.6 62.5v13"
                    stroke="rgba(255,255,255,0.18)"
                    strokeWidth="1"
                    strokeLinecap="round"
                  />
                  <circle cx="43.6" cy="75.5" r="1.5" fill="#34D399" />
                </svg>
              </div>

              <div className="relative -mt-[25px] w-[min(80vw,308px)]">
                <div
                  className="absolute -inset-5 -z-10 rounded-[44px] bg-[radial-gradient(ellipse_at_top,rgba(52,211,153,0.34),rgba(13,148,136,0.12)_46%,transparent_74%)] blur-2xl"
                  aria-hidden="true"
                />
                <div
                  className="hc-glow-frame group/card relative overflow-hidden rounded-[26px] border border-white/[0.1] bg-[linear-gradient(155deg,#122529_0%,#0A1619_42%,#070F12_100%)] p-4 shadow-[0_46px_90px_-32px_rgba(0,0,0,0.96),0_0_80px_-30px_rgba(16,185,129,0.55),inset_0_1px_0_rgba(255,255,255,0.1)] will-change-transform"
                  aria-label="CHORK BORA, Full-Stack Developer — developer ID card"
                  draggable="false"
                >
                  <div
                    className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/80 to-transparent"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 z-20 opacity-0 mix-blend-screen transition-opacity duration-500 group-hover/card:opacity-100"
                    aria-hidden="true"
                    style={{
                      background:
                        'radial-gradient(340px, rgba(94, 234, 212, 0.2), rgba(52, 211, 153, 0.07) 36%, transparent 64%)',
                    }}
                  />
                  <div className="relative z-10">
                    <div
                      className="mx-auto mb-2.5 flex h-3 w-14 items-center justify-center rounded-full border border-white/[0.09] bg-ink-950 shadow-[inset_0_2px_4px_rgba(0,0,0,0.95),0_1px_0_rgba(255,255,255,0.08)]"
                      aria-hidden="true"
                    >
                      <span className="h-1 w-9 rounded-full bg-black/90" />
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="grid h-7 w-7 place-items-center rounded-[9px] border border-emerald-400/25 bg-emerald-400/10 font-cinzel text-[11px] font-bold text-emerald-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                          C
                        </span>
                        <div>
                          <p className="font-cinzel text-[11px] font-bold leading-none tracking-[0.16em] text-heading">
                            CHORK<span className="text-emerald-400">.</span>DEV
                          </p>
                          <p className="mt-1.5 font-mono text-[7px] font-medium uppercase leading-none tracking-[0.22em] text-slate-500">
                            Developer Portfolio
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-mono text-[7px] font-medium uppercase tracking-[0.2em] text-slate-500">
                          ID Number
                        </p>
                        <p className="mt-1 font-mono text-[9px] font-semibold tracking-[0.1em] text-emerald-300">
                          CBY-2026-001
                        </p>
                      </div>
                    </div>
                    <div className="relative mt-3 overflow-hidden rounded-[17px] border border-white/[0.1] bg-ink-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_14px_30px_-18px_rgba(0,0,0,0.9)]">
                      <div className="hc-portrait-frame aspect-[5/4.2] w-full overflow-hidden">
                        <img
                          alt="Portrait of Chork Bora, Full-Stack Developer"
                          width="900"
                          height="1350"
                          loading="eager"
                          decoding="async"
                          fetchPriority="high"
                          draggable="false"
                          className="h-full w-full scale-[1.02] object-cover object-[50%_21%] transition-transform duration-700 ease-out group-hover/card:scale-[1.06]"
                          src="/images/bora-chork.png"
                          onError={(event) => {
                            event.currentTarget.style.display = 'none';
                            event.currentTarget.parentElement?.classList.add('portrait-missing');
                          }}
                        />
                      </div>
                      <div
                        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(6,13,15,0.96)_0%,rgba(6,13,15,0.35)_32%,transparent_58%),radial-gradient(ellipse_at_80%_20%,rgba(34,211,238,0.14),transparent_52%)]"
                        aria-hidden="true"
                      />
                      <div
                        className="grid-lines pointer-events-none absolute inset-0 opacity-30 [background-size:28px_28px] [mask-image:linear-gradient(to_top,#000,transparent_72%)]"
                        aria-hidden="true"
                      />
                      <div
                        className="hc-scan-line pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-transparent via-emerald-300/[0.13] to-transparent"
                        aria-hidden="true"
                      />
                      <span
                        className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 rounded-tl-[4px] border-l border-t border-emerald-300/70"
                        aria-hidden="true"
                      />
                      <span
                        className="pointer-events-none absolute right-2.5 top-2.5 h-3.5 w-3.5 rounded-tr-[4px] border-r border-t border-cyan-300/60"
                        aria-hidden="true"
                      />
                      <span
                        className="pointer-events-none absolute bottom-2.5 left-2.5 h-3.5 w-3.5 rounded-bl-[4px] border-b border-l border-emerald-300/60"
                        aria-hidden="true"
                      />
                      <span
                        className="pointer-events-none absolute bottom-2.5 right-2.5 h-3.5 w-3.5 rounded-br-[4px] border-b border-r border-cyan-300/50"
                        aria-hidden="true"
                      />
                      <div className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-ink-950/65 px-2.5 py-1 backdrop-blur-md">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        </span>
                        <span className="font-mono text-[7px] font-semibold uppercase tracking-[0.18em] text-emerald-100/90">
                          Dev / Active
                        </span>
                      </div>
                      <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2">
                        <span className="font-mono text-[7.5px] font-medium uppercase tracking-[0.22em] text-slate-300/90">
                          Cambodia
                        </span>
                        <span className="font-mono text-[7.5px] font-semibold uppercase tracking-[0.2em] text-emerald-300/90">
                          2026 / Verified
                        </span>
                      </div>
                    </div>
                    <div className="mt-3.5 flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-mono text-[7.5px] font-medium uppercase tracking-[0.24em] text-emerald-300/80">
                          Developer Identity
                        </p>
                        <h3 className="mt-1.5 truncate font-cinzel text-[24px] font-bold uppercase leading-none tracking-[0.015em] text-heading">
                          CHORK <span className="hc-text-gradient">BORA</span>
                        </h3>
                      </div>
                      <span className="mb-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-emerald-400/20 bg-emerald-400/[0.08] text-emerald-300">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-4 w-4"
                          aria-hidden="true"
                        >
                          <path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" />
                          <path d="M14 13.12c0 2.38 0 6.38-1 8.88" />
                          <path d="M17.29 21.02c.12-.6.43-2.3.5-3.02" />
                          <path d="M2 12a10 10 0 0 1 18-6" />
                          <path d="M2 16h.01" />
                          <path d="M21.8 16c.2-2 .131-5.354 0-6" />
                          <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2" />
                          <path d="M8.65 22c.21-.66.45-1.32.57-2" />
                          <path d="M9 6.8a6 6 0 0 1 9 5.2v2" />
                        </svg>
                      </span>
                    </div>
                    <div className="mt-2.5 flex items-center gap-2.5">
                      <span
                        className="h-px flex-1 bg-gradient-to-r from-emerald-400/40 to-white/10"
                        aria-hidden="true"
                      />
                      <p className="whitespace-nowrap font-mono text-[8.5px] font-semibold uppercase tracking-[0.22em] text-slate-300">
                        FULL-STACK DEVELOPER
                      </p>
                      <span
                        className="h-px flex-1 bg-gradient-to-l from-cyan-400/35 to-white/10"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="mt-3.5 flex items-end justify-between gap-3 border-t border-white/[0.07] pt-3">
                      <div className="grid grid-cols-2 gap-x-4">
                        <div>
                          <p className="font-mono text-[6.5px] font-medium uppercase tracking-[0.2em] text-slate-500">
                            Clearance
                          </p>
                          <p className="mt-1 whitespace-nowrap font-mono text-[8px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
                            FULL-STACK
                          </p>
                        </div>
                        <div>
                          <p className="font-mono text-[6.5px] font-medium uppercase tracking-[0.2em] text-slate-500">
                            Issued
                          </p>
                          <p className="mt-1 font-mono text-[8px] font-semibold uppercase tracking-[0.14em] text-slate-300">
                            2026
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end">
                        <div
                          className="flex h-7 items-end gap-[2px]"
                          role="img"
                          aria-label="Decorative developer ID barcode"
                        >
                          {[2, 1, 1, 3, 1, 1, 2, 1, 3, 1, 1, 2, 2, 1, 1, 3, 1, 2, 1, 1, 3, 1, 1, 2, 1, 3, 1, 1, 2, 1, 1, 2, 3, 1, 1, 2, 1, 1, 3, 1, 2, 1].map(
                            (barWidth, index) => (
                              <span
                                key={index}
                                className="block h-full rounded-[0.5px] bg-slate-200/85"
                                style={{ width: `${barWidth}px` }}
                              />
                            ),
                          )}
                        </div>
                        <p className="mt-1.5 font-mono text-[6px] font-medium tracking-[0.16em] text-slate-500">
                          8 9 0 1 2 6 0 4 2 0 2 6
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="hc-back">
              CHORK.DEV
              <br />
              CBY-2026-001
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
