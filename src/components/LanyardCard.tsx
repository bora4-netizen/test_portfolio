import type { PointerEvent as ReactPointerEvent } from 'react';
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { Code2, Fingerprint, MousePointer2, Sparkles } from 'lucide-react';
import { portfolio } from '../data/portfolio';

const BARCODE_BARS = [
  2, 1, 1, 3, 1, 1, 2, 1, 3, 1, 1, 2, 2, 1, 1, 3, 1, 2, 1, 1, 3, 1, 1, 2, 1, 3, 1, 1, 2, 1,
  1, 2, 3, 1, 1, 2, 1, 1, 3, 1, 2, 1,
];

const SPRING = { stiffness: 180, damping: 14, mass: 1 };
const PENDULAR_SPRING = { stiffness: 180, damping: 14, mass: 1 };

export function LanyardCard() {
  const { profile } = portfolio;
  const { about, hero } = portfolio.sections;
  const { idCard } = hero;
  const reduceMotion = useReducedMotion();

  const rotateX = useSpring(0, reduceMotion ? { stiffness: 0 } : SPRING);
  const rotateY = useSpring(0, reduceMotion ? { stiffness: 0 } : SPRING);
  const rotateZ = useSpring(0, reduceMotion ? { stiffness: 0 } : PENDULAR_SPRING);
  const scale = useSpring(1, reduceMotion ? { stiffness: 0 } : SPRING);
  const glareX = useSpring(50, { stiffness: 130, damping: 22 });
  const glareY = useSpring(50, { stiffness: 130, damping: 22 });

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { stiffness: 220, damping: 15, mass: 0.5 });
  const shakeRotate = useTransform(smoothVelocity, [-2200, 0, 2200], [-12, 0, 12]);

  const glareBackground = useMotionTemplate`radial-gradient(340px circle at ${glareX}% ${glareY}%, rgba(94,234,212,0.2), rgba(52,211,153,0.07) 36%, transparent 64%)`;

  const strapCopy = `${profile.firstName} ${profile.lastName}`;
  const fullName = `${profile.firstName} ${profile.lastName}`;

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType === 'touch') {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const pointerX = (event.clientX - rect.left) / rect.width - 0.5;
    const pointerY = (event.clientY - rect.top) / rect.height - 0.5;

    rotateY.set(pointerX * 15);
    rotateX.set(pointerY * -15);
    rotateZ.set(pointerX * 10);
    scale.set(1 + pointerX * 0.02 + pointerY * 0.02);
    glareX.set(50 + pointerX * 70);
    glareY.set(50 + pointerY * 70);
  };

  const handlePointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    rotateZ.set(0);
    scale.set(1);
    glareX.set(50);
    glareY.set(50);
  };

  return (
    <div
      className="lanyard-stage perspective-1200 relative isolate mx-auto flex w-full max-w-[440px] select-none flex-col items-center pb-1 pt-1"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center"
        aria-hidden="true"
      >
        <div className="absolute h-[480px] w-[480px] max-w-[112vw] rounded-full border border-emerald-400/[0.09]" />
        <div className="absolute h-[580px] w-[580px] max-w-[126vw] animate-spin-slower rounded-full border border-dashed border-white/[0.05]" />
        <div className="absolute h-[510px] w-[510px] max-w-[118vw] -rotate-[28deg] rounded-full border border-transparent border-l-cyan-400/15 border-t-emerald-400/25" />
        <div className="absolute h-[330px] w-[330px] rounded-full bg-emerald-500/[0.13] blur-[95px]" />
        <span className="absolute left-[11%] top-[17%] h-1.5 w-1.5 rotate-45 bg-emerald-400/60" />
        <span className="absolute right-[9%] top-[30%] h-1 w-1 rounded-full bg-cyan-300/70 shadow-[0_0_10px_2px_rgba(34,211,238,0.45)]" />
        <span className="absolute bottom-[24%] left-[6%] h-1 w-1 rounded-full bg-emerald-300/60" />
        <span className="absolute bottom-[17%] right-[8%] h-2 w-2 rotate-45 border border-cyan-300/40" />
      </div>

      <div className="lanyard-swing relative z-10">
        <motion.div
          className="flex origin-top flex-col items-center"
          style={{ rotateZ: reduceMotion ? 0 : shakeRotate }}
        >
        <div
          className="relative h-[126px] w-[30px] overflow-hidden"
          style={{
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 24%, #000 100%)',
            maskImage: 'linear-gradient(to bottom, transparent 0%, #000 24%, #000 100%)',
          }}
          aria-hidden="true"
        >
          <div
            className="absolute inset-0 border-x border-emerald-400/25"
            style={{
              backgroundColor: '#0A1417',
              backgroundImage:
                'repeating-linear-gradient(90deg, rgba(255,255,255,0.055) 0px, rgba(255,255,255,0.055) 1px, transparent 1px, transparent 4px), linear-gradient(90deg, rgba(0,0,0,0.5) 0%, rgba(255,255,255,0.09) 22%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0.04) 80%, rgba(0,0,0,0.52) 100%)',
              boxShadow:
                'inset 1px 0 0 rgba(52,211,153,0.25), inset -1px 0 0 rgba(34,211,238,0.16), 0 14px 26px -10px rgba(0,0,0,0.85)',
            }}
          />
          <span className="absolute inset-y-0 left-[5px] w-px bg-emerald-300/25" />
          <span className="absolute inset-y-0 right-[5px] w-px bg-cyan-300/20" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="whitespace-nowrap font-mono text-[5.5px] font-semibold uppercase leading-none tracking-[0.24em] text-emerald-100/75 [writing-mode:vertical-rl]">
              {strapCopy}
            </span>
          </span>
          <span className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-emerald-400/10 to-transparent" />
        </div>

        <div
          className="relative z-20 -mt-[37px] h-[88px] w-[60px] drop-shadow-[0_16px_18px_rgba(0,0,0,0.65)]"
          aria-hidden="true"
        >
          <svg viewBox="0 0 60 90" className="h-full w-full overflow-visible" fill="none">
            <defs>
              <linearGradient id="clip-metal" x1="11" y1="4" x2="48" y2="84" gradientUnits="userSpaceOnUse">
                <stop stopColor="#F8FAFC" />
                <stop offset="0.22" stopColor="#94A3B8" />
                <stop offset="0.46" stopColor="#E2E8F0" />
                <stop offset="0.7" stopColor="#64748B" />
                <stop offset="1" stopColor="#CBD5E1" />
              </linearGradient>
              <linearGradient id="clip-dark" x1="14" y1="25" x2="45" y2="82" gradientUnits="userSpaceOnUse">
                <stop stopColor="#64748B" />
                <stop offset="0.35" stopColor="#334155" />
                <stop offset="0.72" stopColor="#1E293B" />
                <stop offset="1" stopColor="#475569" />
              </linearGradient>
            </defs>

            <rect x="23.5" y="2" width="13" height="26" rx="6.5" stroke="url(#clip-metal)" strokeWidth="4" />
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
            <rect x="18.5" y="26.6" width="23" height="2.2" rx="1.1" fill="rgba(255,255,255,0.3)" />
            <circle cx="30" cy="34.5" r="3.2" fill="#050B0D" stroke="url(#clip-metal)" strokeWidth="1.4" />
            <circle cx="30" cy="34.5" r="1.05" fill="#34D399" />

            <rect x="27" y="41" width="6" height="11" fill="url(#clip-metal)" />

            <path
              d="M17.5 50.5h25l4.8 7.8v19.2a5 5 0 0 1-5 5H17.7a5 5 0 0 1-5-5V58.3l4.8-7.8Z"
              fill="url(#clip-dark)"
              stroke="url(#clip-metal)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path d="M17.5 51.5h25" stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M18.5 55.8h23" stroke="rgba(0,0,0,0.55)" strokeWidth="1.3" strokeLinecap="round" />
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
            <path d="M15.6 62.5v13" stroke="rgba(255,255,255,0.18)" strokeWidth="1" strokeLinecap="round" />
            <circle cx="43.6" cy="75.5" r="1.5" fill="#34D399" />
          </svg>
        </div>

        <div className="relative -mt-[25px] w-[min(80vw,308px)]">
          <div
            className="absolute -inset-5 -z-10 rounded-[44px] bg-[radial-gradient(ellipse_at_top,rgba(52,211,153,0.34),rgba(13,148,136,0.12)_46%,transparent_74%)] blur-2xl"
            aria-hidden="true"
          />

          <motion.div
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            drag
            dragElastic
            dragSnapToOrigin
            style={{ rotateX, rotateY, rotateZ, scale, transformPerspective: 1100, transformOrigin: 'top center' }}
            className="glow-frame group/card relative overflow-hidden rounded-[26px] border border-white/[0.1] bg-[linear-gradient(155deg,#122529_0%,#0A1619_42%,#070F12_100%)] p-4 shadow-[0_46px_90px_-32px_rgba(0,0,0,0.96),0_0_80px_-30px_rgba(16,185,129,0.55),inset_0_1px_0_rgba(255,255,255,0.1)] will-change-transform"
            aria-label={`${fullName}, ${profile.title} — developer ID card`}
          >
            <div
              className="noise-layer pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/80 to-transparent"
              aria-hidden="true"
            />
            <motion.div
              className="pointer-events-none absolute inset-0 z-20 opacity-0 mix-blend-screen transition-opacity duration-500 group-hover/card:opacity-100"
              style={{ background: glareBackground }}
              aria-hidden="true"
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
                  <span className="grid h-7 w-7 place-items-center rounded-[9px] border border-emerald-400/25 bg-emerald-400/10 font-display text-[11px] font-bold text-emerald-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                    {profile.firstName.charAt(0)}
                  </span>
                  <div>
                    <p className="font-display text-[11px] font-bold leading-none tracking-[0.16em] text-heading">
                      {profile.firstName}
                      <span className="text-emerald-400">.</span>DEV
                    </p>
                    <p className="mt-1.5 font-mono text-[7px] font-medium uppercase leading-none tracking-[0.22em] text-slate-500">
                      {profile.portfolioLabel}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[7px] font-medium uppercase tracking-[0.2em] text-slate-500">
                    ID Number
                  </p>
                  <p className="mt-1 font-mono text-[9px] font-semibold tracking-[0.1em] text-emerald-300">
                    {idCard.idNumber}
                  </p>
                </div>
              </div>

              <div className="relative mt-3 overflow-hidden rounded-[17px] border border-white/[0.1] bg-ink-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_14px_30px_-18px_rgba(0,0,0,0.9)]">
                <div className="aspect-[5/4.2] w-full overflow-hidden">
                  <img
                    src={about.portrait}
                    alt={about.portraitAlt}
                    width={900}
                    height={1350}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    draggable={false}
                    className="h-full w-full scale-[1.02] object-cover object-[50%_21%] transition-transform duration-700 ease-out group-hover/card:scale-[1.06]"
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
                  className="pointer-events-none absolute inset-x-0 top-0 h-12 animate-scan-line bg-gradient-to-b from-transparent via-emerald-300/[0.13] to-transparent"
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
                    {profile.location}
                  </span>
                  <span className="font-mono text-[7.5px] font-semibold uppercase tracking-[0.2em] text-emerald-300/90">
                    {idCard.issued} / Verified
                  </span>
                </div>
              </div>

              <div className="mt-3.5 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-[7.5px] font-medium uppercase tracking-[0.24em] text-emerald-300/80">
                    Developer Identity
                  </p>
                  <h3 className="mt-1.5 truncate font-display text-[24px] font-bold uppercase leading-none tracking-[0.015em] text-heading">
                    {profile.firstName} <span className="text-gradient">{profile.lastName}</span>
                  </h3>
                </div>
                <span className="mb-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-emerald-400/20 bg-emerald-400/[0.08] text-emerald-300">
                  <Fingerprint className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                </span>
              </div>

              <div className="mt-2.5 flex items-center gap-2.5">
                <span className="h-px flex-1 bg-gradient-to-r from-emerald-400/40 to-white/10" aria-hidden="true" />
                <p className="whitespace-nowrap font-mono text-[8.5px] font-semibold uppercase tracking-[0.22em] text-slate-300">
                  {idCard.role}
                </p>
                <span className="h-px flex-1 bg-gradient-to-l from-cyan-400/35 to-white/10" aria-hidden="true" />
              </div>

              <div className="mt-3.5 flex items-end justify-between gap-3 border-t border-white/[0.07] pt-3">
                <div className="grid grid-cols-2 gap-x-4">
                  <div>
                    <p className="font-mono text-[6.5px] font-medium uppercase tracking-[0.2em] text-slate-500">
                      Clearance
                    </p>
                    <p className="mt-1 whitespace-nowrap font-mono text-[8px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
                      {idCard.clearance}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[6.5px] font-medium uppercase tracking-[0.2em] text-slate-500">
                      Issued
                    </p>
                    <p className="mt-1 font-mono text-[8px] font-semibold uppercase tracking-[0.14em] text-slate-300">
                      {idCard.issued}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-end">
                  <div
                    className="flex h-7 items-end gap-[2px]"
                    role="img"
                    aria-label="Decorative developer ID barcode"
                  >
                    {BARCODE_BARS.map((width, index) => (
                      <span
                        key={index}
                        className="block h-full rounded-[0.5px] bg-slate-200/85"
                        style={{ width: `${width}px` }}
                      />
                    ))}
                  </div>
                  <p className="mt-1.5 font-mono text-[6px] font-medium tracking-[0.16em] text-slate-500">
                    {idCard.barcodeDigits}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
        </motion.div>
      </div>

      <div
        className="pointer-events-none absolute left-0 top-[43%] z-30 hidden animate-float lg:block"
        style={{ animationDelay: '-2.2s' }}
        aria-hidden="true"
      >
        <div className="glass-subtle flex items-center gap-2.5 rounded-2xl px-3 py-2.5 shadow-[0_20px_44px_-22px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.07)]">
          <span className="grid h-8 w-8 place-items-center rounded-xl border border-emerald-400/25 bg-emerald-400/10 text-emerald-300">
            <Code2 className="h-4 w-4" strokeWidth={1.8} />
          </span>
          <span>
            <span className="block font-mono text-[7.5px] font-medium uppercase tracking-[0.2em] text-slate-500">
              Focus
            </span>
            <span className="mt-0.5 block font-display text-[11px] font-semibold text-heading">
              Full-Stack
            </span>
          </span>
        </div>
      </div>

      <div
        className="pointer-events-none absolute right-0 top-[65%] z-30 hidden animate-float-slow lg:block"
        style={{ animationDelay: '-4.4s' }}
        aria-hidden="true"
      >
        <div className="glass-subtle flex items-center gap-2.5 rounded-2xl px-3 py-2.5 shadow-[0_20px_44px_-22px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.07)]">
          <span className="grid h-8 w-8 place-items-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
            <Sparkles className="h-4 w-4" strokeWidth={1.8} />
          </span>
          <span>
            <span className="block font-mono text-[7.5px] font-medium uppercase tracking-[0.2em] text-slate-500">
              Mindset
            </span>
            <span className="mt-0.5 block font-display text-[11px] font-semibold text-heading">
              Always building
            </span>
          </span>
        </div>
      </div>

      <div className="relative z-20 mt-2 hidden items-center gap-2 font-mono text-[9px] font-medium uppercase tracking-[0.24em] text-slate-500 lg:flex">
        <MousePointer2 className="h-3 w-3 text-emerald-400/80" aria-hidden="true" />
        Move to tilt · Scroll to swing
      </div>
    </div>
  );
}
