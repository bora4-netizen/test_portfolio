import { useEffect } from 'react';

const STRAP_PIECES = 10;
const CARD_HEIGHT = 310;

export function InteractiveStrapCard() {
  useEffect(() => {
    const doc = document as Document;
    const holder = doc.getElementById('holder') as HTMLDivElement | null;
    const spin = doc.getElementById('spin') as HTMLDivElement | null;
    if (!holder || !spin) return;

    const $ = (id: string) => doc.getElementById(id) as HTMLElement | null;
    const N = STRAP_PIECES;
    const length = Math.max(90, Math.min(220, (window as any).innerHeight - CARD_HEIGHT - 60));
    const seg = length / N;

    let wordsEl: HTMLElement | null = doc.getElementById('words');
    if (!wordsEl) {
      wordsEl = doc.createElement('text');
      wordsEl.setAttribute('fill', '#a7f3d0');
      wordsEl.setAttribute('font-size', '9');
      wordsEl.setAttribute('font-weight', 'bold');
      wordsEl.setAttribute('letter-spacing', '3');
      wordsEl.setAttribute('dominant-baseline', 'middle');
      wordsEl.setAttribute('id', 'words');
      const wordsPath = doc.createElement('path');
      wordsPath.setAttribute('id', 'words');
      wordsPath.setAttribute('href', '#strap');
      const svg = doc.querySelector('svg') as SVGGElement | null;
      if (svg) {
        svg.appendChild(wordsPath);
        svg.appendChild(wordsEl);
      }
    }
    if (wordsEl) wordsEl.textContent = 'CHORK BORA YUTH • '.repeat(5);

    // points 0..N = strap (0 is fixed at the top), point N+1 = bottom of the card
    const p: Array<{x: number, y: number, px: number, py: number, w: number}> = [];
    for (let i = 0; i <= N + 1; i++) {
      const x = (window as any).innerWidth / 2 + i * 14;
      const y = i <= N ? i * seg * 0.6 : N * seg * 0.6 + CARD_HEIGHT;
      p.push({ x, y, px: x, py: y, w: i === 0 ? 0 : i >= N ? 0.15 : 1 });
    }
    p[0].x = p[0].px = (window as any).innerWidth / 2;

    let held: null | {dx: number, dy: number, x: number, y: number} = null;
    let lastX: number | null = null;
    let turn = 0, turnSpeed = 0, target = 0, flow = 0;

    holder.addEventListener('pointerdown', (e: PointerEvent) => {
      held = { dx: p[N].x - e.clientX, dy: p[N].y - e.clientY, x: p[N].x, y: p[N].y };
      holder.setPointerCapture(e.pointerId);
    });
    holder.addEventListener('pointermove', (_e: PointerEvent) => {
      if (held) {
        held.x = _e.clientX + held.dx;
        held.y = _e.clientY + held.dy;
        return;
      }
      const dx = lastX === null ? 0 : _e.clientX - lastX;
      lastX = _e.clientX;
      if (p[N + 1]) p[N + 1].px -= Math.max(-6, Math.min(6, dx * 0.15));
      if (Math.abs(dx) >= 8 && Math.abs(target - turn) < 10) target += Math.sign(dx) * 360;
    });
    const handlePointerUp = () => { held = null; };
    const handlePointerCancel = () => { held = null; };
    const handlePointerLeave = () => { lastX = null; };
    holder.addEventListener('pointerdown', (e: PointerEvent) => {
      held = { dx: p[N].x - e.clientX, dy: p[N].y - e.clientY, x: p[N].x, y: p[N].y };
      holder.setPointerCapture(e.pointerId);
    });
    holder.addEventListener('pointermove', (_e: PointerEvent) => {
      if (held) {
        held.x = _e.clientX + held.dx;
        held.y = _e.clientY + held.dy;
        return;
      }
      const dx = lastX === null ? 0 : _e.clientX - lastX;
      lastX = _e.clientX;
      if (p[N + 1]) p[N + 1].px -= Math.max(-6, Math.min(6, dx * 0.15));
      if (Math.abs(dx) >= 8 && Math.abs(target - turn) < 10) target += Math.sign(dx) * 360;
    });
    holder.addEventListener('pointerup', handlePointerUp);
    holder.addEventListener('pointercancel', handlePointerCancel);
    holder.addEventListener('pointerleave', handlePointerLeave);

    // scroll: push the strap and card
    let lastY = (window as any).scrollY;
    const onScroll = (_e: Event) => {
      const push = Math.max(-60, Math.min(60, (window as any).scrollY - lastY));
      lastY = (window as any).scrollY;
      if (held || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      for (let i = 1; i < p.length; i++) {
        if (p[i]) {
          p[i].px -= push * 0.018 * (i / N);
          p[i].py += push * 0.025;
        }
      }
      flow = (flow + push * 0.3 + 100) % 100;
    };
    (window as any).addEventListener('scroll', onScroll, { passive: true });

    function step(dt: number) {
      for (let i = 1; i < p.length; i++) {
        const a = p[i];
        const vx = (a.x - a.px) * 0.99, vy = (a.y - a.py) * 0.99;
        a.px = a.x; a.py = a.y;
        a.x += vx; a.y += vy + 1800 * dt * dt;
      }
      if (held) {
        let dx = held.x - p[0].x, dy = held.y - p[0].y;
        const k = Math.min(1, length * 1.25 / (Math.hypot(dx, dy) || 1));
        if (p[N]) {
          p[N].x = p[0].x + dx * k;
          p[N].y = p[0].y + dy * k;
        }
      }
      for (let n = 0; n < 40; n++) {
        for (let i = 0; i <= N; i++) {
          const a = p[i], b = p[i + 1], len = i < N ? seg : CARD_HEIGHT;
          const wa = held && i === N ? 0 : a.w, wb = held && i + 1 === N ? 0 : b.w;
          const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
          const f = (d - len) / d / (wa + wb || 1);
          if (a.x !== undefined) a.x += dx * f * wa;
          if (a.y !== undefined) a.y += dy * f * wa;
          if (b.x !== undefined) b.x -= dx * f * wb;
          if (b.y !== undefined) b.y -= dy * f * wb;
        }
      }
      turnSpeed += (12 * (target - turn) - 5 * turnSpeed) * dt;
      turn += turnSpeed * dt;
    }

    function draw() {
      const d = 'M' + p.slice(0, N + 1).map(a => `${a.x},${a.y}`).join('L');
      ['strap', 'edge', 'inner'].forEach(id => {
        const el = $(id);
        if (el) el.setAttribute('d', d);
      });
      if (wordsEl) {
        flow = (flow + 0.25) % 100;
        wordsEl.setAttribute('startOffset', String(flow - 100));
      }
      const end = p[N], low = p[N + 1];
      if (holder && end !== undefined && low !== undefined) {
        const angle = -Math.atan2(low.x - end.x, low.y - end.y);
        holder.style.transform = `translate(${end.x - 110}px, ${end.y}px) rotate(${angle}rad)`;
      }
      if (spin) spin.style.transform = `rotateY(${turn}deg)`;
    }

    let before = performance.now(), rest = 0;
    function loop(now: number) {
      rest += Math.max(0, Math.min((now - before) / 1000, 0.05)); before = now;
      while (rest >= 1 / 60) { step(1 / 60); rest -= 1 / 60; }
      draw();
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);

    // cleanup
    return () => {
      (window as any).removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div id="holder" style={{ position: 'fixed', left: 0, top: 0, width: '220px', height: '310px', transformOrigin: '110px 0', perspective: '1100px', cursor: 'grab' }}>
      <svg style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
        <path id="strap" fill="none" stroke="#0f2a2b" strokeWidth="30" strokeLinejoin="round" />
        <path id="edge" fill="none" stroke="#34d399" strokeOpacity=".35" strokeWidth="30" strokeLinejoin="round" />
        <path id="inner" fill="none" stroke="#0a1719" strokeWidth="27" strokeLinejoin="round" />
        <text fill="#a7f3d0" fontSize="9" fontWeight="bold" letterSpacing="3" dominantBaseline="middle">
          <path id="words" href="#strap"></path>
        </text>
      </svg>
      <div id="spin" style={{ position: 'relative', width: '100%', height: '100%', transformStyle: 'preserve-3d' }}>
        <div className="card" style={{ position: 'absolute', inset: 0, borderRadius: '22px', background: 'linear-gradient(155deg,#122529,#070f12)', border: '1px solid #34d39940', display: 'grid', placeContent: 'center', textAlign: 'center', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', boxShadow: '0 0 80px -30px #10b981' }}>
          <div><b>CHORK BORA YUTH</b><p style={{ position: 'static' }}>FULL-STACK DEVELOPER</p></div>
        </div>
        <div className="card back" style={{ transform: 'rotateY(180deg)', position: 'absolute', inset: 0, borderRadius: '22px', background: 'linear-gradient(155deg,#122529,#070f12)', border: '1px solid #34d39940', display: 'grid', placeContent: 'center', textAlign: 'center', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', boxShadow: '0 0 80px -30px #10b981' }}>
          <div><b>CHORK.DEV</b><br />CBY-2026-001</div>
        </div>
      </div>
    </div>
  );
}