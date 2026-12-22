import { useEffect, type RefObject } from 'react';

interface ShatterTitleOptions {
  lines: string[];
  ready: boolean;
  reducedMotion: boolean;
  sectionRef: RefObject<HTMLElement | null>;
  canvasRef: RefObject<HTMLCanvasElement | null>;
  sizerRef: RefObject<HTMLSpanElement | null>;
  dotRef: RefObject<HTMLSpanElement | null>;
}

interface TextProperties {
  fontSize: number;
  lineHeight: number;
  fontFamily: string;
  fontWeight: string;
  letterSpacing: string;
}

interface Shard {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  r: number;
  g: number;
  b: number;
  tint: [number, number, number];
  energy: number;
  spring: number;
  friction: number;
  isTriangle: boolean;
}

interface Ember {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  decay: number;
  size: number;
  color: string;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  life: number;
}

const LINE_GRADIENTS: [string, string, string][] = [
  ['#fde68a', '#f8fafc', '#94a3b8'],
  ['#34d399', '#2dd4bf', '#3b82f6'],
  ['#22d3ee', '#34d399', '#e2e8f0'],
];

const LINE_TINTS: [number, number, number][] = [
  [253, 230, 138],
  [52, 211, 153],
  [34, 211, 238],
];

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, label, [role="button"], [contenteditable="true"]';

function drawTitle(
  target: CanvasRenderingContext2D,
  originX: number,
  originY: number,
  lines: string[],
  text: TextProperties,
) {
  const { fontSize, lineHeight, fontFamily, fontWeight, letterSpacing } = text;

  target.save();
  target.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
  target.textAlign = 'left';
  target.textBaseline = 'top';
  target.letterSpacing = letterSpacing;

  const halfLeading = Math.max(0, (lineHeight - fontSize) / 2);

  lines.forEach((line, index) => {
    const y = originY + index * lineHeight + halfLeading;
    const lineWidth = target.measureText(line).width;
    const colors = LINE_GRADIENTS[index % LINE_GRADIENTS.length];
    const gradient = target.createLinearGradient(originX, y, originX + lineWidth, y + fontSize);

    gradient.addColorStop(0, colors[0]);
    gradient.addColorStop(0.5, colors[1]);
    gradient.addColorStop(1, colors[2]);

    target.fillStyle = gradient;
    target.fillText(line, originX, y);
  });

  target.restore();
}

export function useShatterTitle({
  lines,
  ready,
  reducedMotion,
  sectionRef,
  canvasRef,
  sizerRef,
  dotRef,
}: ShatterTitleOptions) {
  const linesKey = lines.join(' ');

  useEffect(() => {
    if (!ready) return;

    const canvas = canvasRef.current;
    const section = sectionRef.current;
    const sizer = sizerRef.current;
    if (!canvas || !section || !sizer) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let disposed = false;
    let width = 0;
    let height = 0;
    let shards: Shard[] = [];
    let embers: Ember[] = [];
    const shockwaves: Shockwave[] = [];
    let rafId = 0;
    let dotTimer = 0;
    let resizeTimer = 0;

    const activeLines = linesKey.split(' ');

    const pointer = {
      x: -9999,
      y: -9999,
      px: -9999,
      py: -9999,
      vx: 0,
      vy: 0,
      active: false,
    };

    const getTextProperties = (): TextProperties => {
      const style = window.getComputedStyle(sizer);
      const fontSize = parseFloat(style.fontSize) || 64;

      return {
        fontSize,
        lineHeight: parseFloat(style.lineHeight) || fontSize * 1.06,
        fontFamily: style.fontFamily || 'Cinzel, serif',
        fontWeight: style.fontWeight || '900',
        letterSpacing: style.letterSpacing === 'normal' ? '0px' : style.letterSpacing || '0px',
      };
    };

    const getPlacement = () => {
      const canvasRect = canvas.getBoundingClientRect();
      const sizerRect = sizer.getBoundingClientRect();

      return {
        offsetX: sizerRect.left - canvasRect.left,
        offsetY: sizerRect.top - canvasRect.top,
        boxWidth: Math.max(1, Math.ceil(sizerRect.width)),
        boxHeight: Math.max(1, Math.ceil(sizerRect.height)),
        text: getTextProperties(),
      };
    };

    const resizeCanvas = () => {
      const rect = section.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const pulseDot = () => {
      const dot = dotRef.current;
      if (!dot) return;

      dot.style.transform = 'scale(1.8)';
      window.clearTimeout(dotTimer);
      dotTimer = window.setTimeout(() => {
        if (dotRef.current) dotRef.current.style.transform = 'scale(1)';
      }, 280);
    };

    const spawnEmber = (x: number, y: number, vx: number, vy: number, tint: [number, number, number]) => {
      if (embers.length > 240) return;

      embers.push({
        x,
        y,
        vx: vx * 0.28 + (Math.random() - 0.5) * 1.4,
        vy: vy * 0.28 + (Math.random() - 0.5) * 1.4 - 0.3,
        life: 1,
        decay: 0.025 + Math.random() * 0.028,
        size: 1.5 + Math.random() * 2.2,
        color: tint.join(', '),
      });
    };

    const buildShards = () => {
      shards = [];
      embers = [];
      shockwaves.length = 0;

      const { offsetX, offsetY, boxWidth, boxHeight, text } = getPlacement();

      const offscreen = document.createElement('canvas');
      offscreen.width = boxWidth;
      offscreen.height = boxHeight;
      const offscreenCtx = offscreen.getContext('2d');
      if (!offscreenCtx) return;

      drawTitle(offscreenCtx, 0, 0, activeLines, text);
      const imageData = offscreenCtx.getImageData(0, 0, boxWidth, boxHeight).data;

      const step = boxWidth < 360 ? 3 : 4;
      const shardSize = step * 0.9;
      const half = Math.floor(step / 2);

      for (let y = 0; y < boxHeight; y += step) {
        for (let x = 0; x < boxWidth; x += step) {
          const sx = Math.min(boxWidth - 1, x + half);
          const sy = Math.min(boxHeight - 1, y + half);
          const index = (sy * boxWidth + sx) * 4;

          if (imageData[index + 3] <= 110) continue;

          const lineIndex = Math.min(
            activeLines.length - 1,
            Math.max(0, Math.floor(sy / text.lineHeight)),
          );
          const tint = LINE_TINTS[lineIndex % LINE_TINTS.length];
          const homeX = offsetX + x + step / 2;
          const homeY = offsetY + y + step / 2;

          shards.push({
            homeX,
            homeY,
            x: homeX,
            y: homeY,
            vx: 0,
            vy: 0,
            size: shardSize * (0.88 + Math.random() * 0.28),
            rot: 0,
            vRot: 0,
            r: imageData[index],
            g: imageData[index + 1],
            b: imageData[index + 2],
            tint,
            energy: 0,
            spring: 0.072 + Math.random() * 0.032,
            friction: 0.82 + Math.random() * 0.04,
            isTriangle: Math.random() < 0.35,
          });
        }
      }
    };

    const triggerIntroShatter = () => {
      const { offsetX, offsetY, boxWidth, boxHeight } = getPlacement();
      const cx = offsetX + boxWidth / 2;
      const cy = offsetY + boxHeight / 2;

      shards.forEach((shard) => {
        const dx = shard.homeX - cx;
        const dy = shard.homeY - cy;
        const distance = Math.hypot(dx, dy) || 1;
        const nx = dx / distance;
        const ny = dy / distance;
        const burst = 140 + Math.random() * 220;

        shard.x = shard.homeX + nx * burst + (Math.random() - 0.5) * 80;
        shard.y = shard.homeY + ny * burst + (Math.random() - 0.5) * 80;
        shard.vx = nx * (3 + Math.random() * 7);
        shard.vy = ny * (3 + Math.random() * 7);
        shard.rot = (Math.random() - 0.5) * Math.PI * 2;
        shard.vRot = (Math.random() - 0.5) * 0.22;
        shard.energy = 1;

        if (Math.random() < 0.08) {
          spawnEmber(shard.x, shard.y, shard.vx, shard.vy, shard.tint);
        }
      });

      pulseDot();
    };

    const triggerShockwave = (x: number, y: number) => {
      shockwaves.push({
        x,
        y,
        radius: 10,
        maxRadius: Math.max(width, height) * 0.55,
        life: 1,
      });

      shards.forEach((shard) => {
        const dx = shard.x - x;
        const dy = shard.y - y;
        const distance = Math.hypot(dx, dy) || 1;

        if (distance < 320) {
          const power = Math.pow(1 - distance / 320, 1.2) * 22;
          shard.vx += (dx / distance) * power;
          shard.vy += (dy / distance) * power;
          shard.vRot += (Math.random() - 0.5) * 0.35;
          shard.energy = 1;

          if (Math.random() < 0.06) {
            spawnEmber(shard.x, shard.y, shard.vx * 0.6, shard.vy * 0.6, shard.tint);
          }
        }
      });

      pulseDot();
    };

    const toLocalPoint = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      return { x: clientX - rect.left, y: clientY - rect.top };
    };

    const movePointer = (clientX: number, clientY: number) => {
      const { x, y } = toLocalPoint(clientX, clientY);

      if (pointer.active) {
        pointer.vx = Math.max(-45, Math.min(45, x - pointer.px));
        pointer.vy = Math.max(-45, Math.min(45, y - pointer.py));
      } else {
        pointer.vx = 0;
        pointer.vy = 0;
      }

      pointer.px = pointer.x;
      pointer.py = pointer.y;
      pointer.x = x;
      pointer.y = y;
      pointer.active = true;
    };

    const releasePointer = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
      pointer.vx = 0;
      pointer.vy = 0;
    };

    const handleMouseMove = (event: MouseEvent) => movePointer(event.clientX, event.clientY);
    const handleTouchStart = (event: TouchEvent) => {
      if (event.touches[0]) {
        pointer.active = false;
        movePointer(event.touches[0].clientX, event.touches[0].clientY);
      }
    };
    const handleTouchMove = (event: TouchEvent) => {
      if (event.touches[0]) movePointer(event.touches[0].clientX, event.touches[0].clientY);
    };
    const handleClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest(INTERACTIVE_SELECTOR)) return;

      const { x, y } = toLocalPoint(event.clientX, event.clientY);
      if (x < 0 || y < 0 || x > width || y > height) return;

      triggerShockwave(x, y);
    };

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      ctx.clearRect(0, 0, width, height);

      for (let i = embers.length - 1; i >= 0; i -= 1) {
        const ember = embers[i];
        ember.x += ember.vx;
        ember.y += ember.vy;
        ember.life -= ember.decay;

        if (ember.life <= 0) {
          embers.splice(i, 1);
          continue;
        }

        ctx.fillStyle = `rgba(${ember.color}, ${(ember.life * 0.65).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(ember.x, ember.y, ember.size * ember.life, 0, Math.PI * 2);
        ctx.fill();
      }

      pointer.vx *= 0.88;
      pointer.vy *= 0.88;

      for (let i = shockwaves.length - 1; i >= 0; i -= 1) {
        const wave = shockwaves[i];
        wave.radius += 18;
        wave.life = Math.max(0, 1 - wave.radius / wave.maxRadius);

        if (wave.life <= 0) {
          shockwaves.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(wave.x, wave.y, wave.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(34, 211, 238, ${(wave.life * 0.45).toFixed(3)})`;
        ctx.lineWidth = 2.5 * wave.life;
        ctx.stroke();
      }

      const shatterRadius = width < 640 ? 78 : 112;

      for (let i = 0; i < shards.length; i += 1) {
        const shard = shards[i];

        if (pointer.active) {
          const dx = shard.x - pointer.x;
          const dy = shard.y - pointer.y;
          const distance = Math.hypot(dx, dy);

          if (distance < shatterRadius && distance > 0.001) {
            const force = Math.pow(1 - distance / shatterRadius, 1.45);
            const nx = dx / distance;
            const ny = dy / distance;

            shard.vx += nx * force * 6.5 + pointer.vx * force * 0.36;
            shard.vy += ny * force * 6.5 + pointer.vy * force * 0.36;
            shard.vRot += (Math.random() - 0.5) * force * 0.35;
            shard.energy = Math.min(1, shard.energy + force * 0.55);

            if (Math.random() < 0.045 * force) {
              spawnEmber(shard.x, shard.y, shard.vx, shard.vy, shard.tint);
            }
          }
        }

        const hx = shard.homeX - shard.x;
        const hy = shard.homeY - shard.y;
        shard.vx = (shard.vx + hx * shard.spring) * shard.friction;
        shard.vy = (shard.vy + hy * shard.spring) * shard.friction;

        shard.x += shard.vx;
        shard.y += shard.vy;

        shard.vRot = (shard.vRot - shard.rot * 0.08) * 0.82;
        shard.rot += shard.vRot;

        shard.energy *= 0.94;

        let cr = shard.r;
        let cg = shard.g;
        let cb = shard.b;

        if (shard.energy > 0.05) {
          cr = Math.round(cr + (shard.tint[0] - cr) * shard.energy * 0.65);
          cg = Math.round(cg + (shard.tint[1] - cg) * shard.energy * 0.65);
          cb = Math.round(cb + (shard.tint[2] - cb) * shard.energy * 0.65);
        }

        ctx.fillStyle = `rgb(${cr}, ${cg}, ${cb})`;

        const drawSize = shard.size + shard.energy * 1.1;

        if (Math.abs(shard.rot) < 0.02 && !shard.isTriangle) {
          ctx.fillRect(shard.x - drawSize / 2, shard.y - drawSize / 2, drawSize, drawSize);
        } else {
          ctx.save();
          ctx.translate(shard.x, shard.y);
          ctx.rotate(shard.rot);

          if (shard.isTriangle) {
            ctx.beginPath();
            ctx.moveTo(0, -drawSize * 0.62);
            ctx.lineTo(drawSize * 0.62, drawSize * 0.55);
            ctx.lineTo(-drawSize * 0.62, drawSize * 0.55);
            ctx.closePath();
            ctx.fill();
          } else {
            ctx.fillRect(-drawSize / 2, -drawSize / 2, drawSize, drawSize);
          }

          ctx.restore();
        }
      }
    };

    const drawStaticTitle = () => {
      ctx.clearRect(0, 0, width, height);
      const { offsetX, offsetY, text } = getPlacement();
      drawTitle(ctx, offsetX, offsetY, activeLines, text);
    };

    const start = async () => {
      try {
        if (document.fonts?.load) {
          const fontSize = getTextProperties().fontSize;
          await document.fonts.load(`900 ${fontSize}px Cinzel`);
        }
        if (document.fonts?.ready) {
          await document.fonts.ready;
        }
      } catch {
        // Fall back to the system serif if the display font is unavailable.
      }

      if (disposed) return;

      resizeCanvas();

      if (reducedMotion) {
        drawStaticTitle();
      } else {
        buildShards();
        triggerIntroShatter();
        animate();

        window.addEventListener('mousemove', handleMouseMove);
        document.documentElement.addEventListener('mouseleave', releasePointer);
        window.addEventListener('blur', releasePointer);
        window.addEventListener('touchstart', handleTouchStart, { passive: true });
        window.addEventListener('touchmove', handleTouchMove, { passive: true });
        window.addEventListener('touchend', releasePointer);
        window.addEventListener('touchcancel', releasePointer);
        window.addEventListener('click', handleClick);
      }

      const resizeObserver = new ResizeObserver(() => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
          if (disposed) return;

          resizeCanvas();

          if (reducedMotion) {
            drawStaticTitle();
          } else {
            buildShards();
          }
        }, 120);
      });

      resizeObserver.observe(section);

      return () => resizeObserver.disconnect();
    };

    let resizeObserverCleanup: (() => void) | undefined;
    void start().then((cleanup) => {
      if (disposed) {
        cleanup?.();
      } else {
        resizeObserverCleanup = cleanup;
      }
    });

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(dotTimer);
      window.clearTimeout(resizeTimer);
      resizeObserverCleanup?.();

      window.removeEventListener('mousemove', handleMouseMove);
      document.documentElement.removeEventListener('mouseleave', releasePointer);
      window.removeEventListener('blur', releasePointer);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', releasePointer);
      window.removeEventListener('touchcancel', releasePointer);
      window.removeEventListener('click', handleClick);
    };
  }, [ready, reducedMotion, linesKey, canvasRef, sectionRef, sizerRef, dotRef]);
}
