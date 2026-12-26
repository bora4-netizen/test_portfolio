import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from 'framer-motion';
import { Code2, Quote, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { portfolio } from '../data/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

const CLOSED_PORTRAIT_SRC = '/images/bora-chork-closed.png';
const EYE_AREA = { left: 0.35, right: 0.65, top: 0.29, bottom: 0.38 };
const POINTER_BLINK_MS = 250;
const AUTO_BLINK_MS = 140;

export function About() {
  const { profile } = portfolio;
  const { about } = portfolio.sections;
  const initials = profile.name
    .split(' ')
    .map((part) => part.charAt(0))
    .join('');
  const reducedMotion = useReducedMotion();

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const scaleValue = useMotionValue(1.05);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareBackground = useMotionTemplate`radial-gradient(220px circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.16), transparent 70%)`;
  const portraitRef = useRef<HTMLDivElement>(null);
  const openPortraitRef = useRef<HTMLImageElement>(null);
  const [closedPortraitSrc, setClosedPortraitSrc] = useState<string | null>(null);

  useEffect(() => {
    let disposed = false;
    let loading = false;
    let loaded = false;
    let incompatibleAspectRatio = false;
    let retryCount = 0;
    let retryTimer: number | null = null;
    let closedPortrait: HTMLImageElement | null = null;
    const openPortrait = openPortraitRef.current;

    const checkPortraits = () => {
      const loadedClosedPortrait = closedPortrait;
      if (disposed || !loadedClosedPortrait?.naturalWidth || !openPortrait?.naturalWidth) return;

      const openRatio = openPortrait.naturalWidth / openPortrait.naturalHeight;
      const closedRatio = loadedClosedPortrait.naturalWidth / loadedClosedPortrait.naturalHeight;
      const matchingAspectRatio = Math.abs(openRatio - closedRatio) < 0.001;

      if (!matchingAspectRatio) {
        console.warn('Closed portrait aspect ratio does not match the open portrait; blink effect disabled.');
        incompatibleAspectRatio = true;
        loading = false;
        return;
      }

      loaded = true;
      loading = false;
      if (retryTimer !== null) window.clearTimeout(retryTimer);
      setClosedPortraitSrc(loadedClosedPortrait.src);
    };

    const retryClosedPortrait = () => {
      loading = false;
      if (disposed || loaded || incompatibleAspectRatio || retryTimer !== null) return;

      const delay = Math.min(1000 * 2 ** retryCount, 8000);
      retryCount += 1;
      retryTimer = window.setTimeout(() => {
        retryTimer = null;
        tryLoadClosedPortrait();
      }, delay);
    };

    const tryLoadClosedPortrait = () => {
      if (disposed || loading || loaded || incompatibleAspectRatio) return;

      loading = true;
      const image = new Image();
      closedPortrait = image;
      image.onload = () => {
        if (!image.naturalWidth || !image.naturalHeight) {
          retryClosedPortrait();
          return;
        }
        loading = false;
        checkPortraits();
      };
      image.onerror = retryClosedPortrait;

      const requestUrl = new URL(CLOSED_PORTRAIT_SRC, window.location.href);
      if (retryCount > 0) requestUrl.searchParams.set('retry', String(retryCount));
      image.src = requestUrl.href;
    };

    const retryOnFocus = () => {
      if (document.visibilityState === 'hidden' || loading || loaded || incompatibleAspectRatio) return;
      if (retryTimer !== null) {
        window.clearTimeout(retryTimer);
        retryTimer = null;
      }
      loading = false;
      tryLoadClosedPortrait();
    };

    openPortrait?.addEventListener('load', checkPortraits);
    document.addEventListener('visibilitychange', retryOnFocus);
    window.addEventListener('focus', retryOnFocus);
    tryLoadClosedPortrait();

    return () => {
      disposed = true;
      if (retryTimer !== null) window.clearTimeout(retryTimer);
      if (closedPortrait) {
        closedPortrait.onload = null;
        closedPortrait.onerror = null;
      }
      openPortrait?.removeEventListener('load', checkPortraits);
      document.removeEventListener('visibilitychange', retryOnFocus);
      window.removeEventListener('focus', retryOnFocus);
    };
  }, []);

  useEffect(() => {
    const portrait = portraitRef.current;
    if (!portrait || !closedPortraitSrc) return;

    let openTimer: number | null = null;
    let autoBlinkTimer: number | null = null;
    let pointerBlinkUntil = 0;

    const reopenEyes = () => {
      portrait.classList.remove('is-closed');
      openTimer = null;
      pointerBlinkUntil = 0;
    };

    const blink = (duration: number, isPointerBlink: boolean) => {
      const now = Date.now();
      if (!isPointerBlink && now < pointerBlinkUntil) return;

      if (isPointerBlink) pointerBlinkUntil = now + duration;
      if (openTimer !== null) window.clearTimeout(openTimer);

      portrait.classList.add('is-closed');
      openTimer = window.setTimeout(reopenEyes, duration);
    };

    const checkEyes = (event: PointerEvent) => {
      const rect = portrait.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      if (x > EYE_AREA.left && x < EYE_AREA.right && y > EYE_AREA.top && y < EYE_AREA.bottom) {
        blink(POINTER_BLINK_MS, true);
      }
    };

    const scheduleAutomaticBlink = () => {
      if (reducedMotion) return;

      autoBlinkTimer = window.setTimeout(() => {
        if (Date.now() >= pointerBlinkUntil) blink(AUTO_BLINK_MS, false);
        scheduleAutomaticBlink();
      }, 3000 + Math.random() * 3000);
    };

    document.addEventListener('pointermove', checkEyes, { passive: true });
    document.addEventListener('pointerdown', checkEyes);
    scheduleAutomaticBlink();

    return () => {
      document.removeEventListener('pointermove', checkEyes);
      document.removeEventListener('pointerdown', checkEyes);
      if (openTimer !== null) window.clearTimeout(openTimer);
      if (autoBlinkTimer !== null) window.clearTimeout(autoBlinkTimer);
      portrait.classList.remove('is-closed');
    };
  }, [closedPortraitSrc, reducedMotion]);

  const handlePointerMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    if (!reducedMotion) {
      tiltX.set(x * 20);
      tiltY.set(y * -20);
      scaleValue.set(1.05 + Math.abs(x) * 0.02 + Math.abs(y) * 0.02);
      glareX.set(50 + x * 30);
      glareY.set(50 + y * 30);
    }
  };

  const handlePointerEnter = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  const handlePointerLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
    scaleValue.set(1.05);
    glareX.set(50);
    glareY.set(50);
  };
  return (
    <section id="about" className="section-shell">
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -left-[12%] top-[20%] h-[420px] w-[420px] rounded-full bg-teal-500/[0.07] blur-[120px]" />
        <div className="absolute -right-[8%] bottom-[10%] h-[440px] w-[440px] rounded-full bg-emerald-500/[0.08] blur-[120px]" />
      </div>

      <div className="container-wide relative">
        <SectionHeading label={about.label} title={about.title} subtitle={about.subtitle} />

        <div className="mt-12 grid items-center gap-16 lg:mt-16 lg:grid-cols-[1.04fr_0.96fr] lg:gap-14 xl:gap-20">
          <div>
            <Reveal>
              <div className="relative pl-5 sm:pl-7">
                <span
                  className="absolute left-0 top-1.5 h-20 w-px bg-gradient-to-b from-emerald-400 via-cyan-400/70 to-transparent"
                  aria-hidden="true"
                />
                <span
                  className="absolute -left-[3px] top-1.5 h-[7px] w-[7px] rounded-full bg-emerald-300 shadow-[0_0_14px_4px_rgba(52,211,153,0.55)]"
                  aria-hidden="true"
                />
                <p className="text-[17px] font-medium leading-[1.8] text-slate-200 sm:text-lg md:text-[19px]">
                  {about.paragraphs[0]}
                </p>
                <p className="mt-5 text-[15px] leading-[1.85] text-slate-400 sm:text-base">
                  {about.paragraphs[1]}
                </p>
              </div>
            </Reveal>

            <div className="mt-9 grid gap-3.5 sm:grid-cols-3">
              {about.badges.map((badge, index) => {
                const Icon = badge.icon;
                return (
                  <Reveal key={badge.title} delay={0.1 + index * 0.08} y={20}>
                    <motion.div
                      whileHover={{ y: -5 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                      className="glass-card group h-full rounded-2xl p-4 transition-colors duration-300 hover:border-emerald-400/25 sm:p-4"
                    >
                      <span className="icon-tile h-10 w-10 text-emerald-300 transition-all duration-300 group-hover:border-emerald-400/35 group-hover:bg-emerald-400/10 group-hover:shadow-[0_0_24px_-8px_rgba(52,211,153,0.8)]">
                        <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 font-display text-[13.5px] font-semibold leading-snug tracking-[-0.01em] text-heading">
                        {badge.title}
                      </h3>
                      <p className="mt-1.5 text-[12px] leading-relaxed text-slate-500">
                        {badge.description}
                      </p>
                    </motion.div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.22}>
              <div className="mt-9 border-t border-white/[0.07] pt-6">
                <figure className="flex items-start gap-3">
                  <Quote className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400/70" aria-hidden="true" />
                  <blockquote className="font-mono text-[11px] font-medium uppercase tracking-[0.19em] text-slate-400 sm:text-xs">
                    {about.quote}
                  </blockquote>
                </figure>
                <p className="mt-4 flex items-start gap-2.5 text-[13px] leading-relaxed text-slate-400">
                  <span className="relative mt-[7px] flex h-1.5 w-1.5 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-65" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </span>
                  <span>
                    <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.2em] text-emerald-300/85">
                      {about.statusTitle}
                    </span>
                    <span className="mx-2 text-slate-600" aria-hidden="true">
                      /
                    </span>
                    {about.statusText}
                  </span>
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.14} y={32} className="relative">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[440px]">
              <div
                className="absolute left-1/2 top-[45%] h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/20 blur-[80px]"
                aria-hidden="true"
              />
              <div
                className="absolute left-1/2 top-[45%] aspect-square w-[102%] -translate-x-1/2 -translate-y-1/2 animate-spin-slower rounded-full border border-dashed border-emerald-400/15"
                aria-hidden="true"
              />
              <div
                className="absolute left-1/2 top-[45%] aspect-square w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.05]"
                aria-hidden="true"
              />

              <div className="glass-card absolute inset-x-[6%] bottom-[3%] top-[9%] overflow-hidden rounded-[36px]">
                <div
                  className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_38%,rgba(16,185,129,0.2),transparent_68%),radial-gradient(ellipse_50%_40%_at_85%_5%,rgba(34,211,238,0.1),transparent_70%)]"
                  aria-hidden="true"
                />
                <div
                  className="grid-lines absolute inset-0 opacity-45 [mask-image:linear-gradient(to_bottom,#000,transparent_72%)]"
                  aria-hidden="true"
                />
                <div
                  className="noise-layer absolute inset-0 opacity-[0.045] mix-blend-overlay"
                  aria-hidden="true"
                />
                <span
                  className="absolute right-5 top-5 font-mono text-[10px] font-semibold tracking-[0.18em] text-emerald-300/50"
                  aria-hidden="true"
                >
                  {'</>'}
                </span>
                <div
                  className="absolute left-1/2 top-[45%] aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06]"
                  aria-hidden="true"
                />
                <span
                  className="absolute left-1/2 top-[45%] aspect-square w-[102%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-emerald-300/20 animate-spin-reverse"
                  aria-hidden="true"
                >
                  <span className="absolute left-[14%] top-[10%] h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_3px_rgba(34,211,238,0.55)]" />
                </span>
              </div>

              <div className="absolute left-1/2 top-[45%] aspect-square w-[72%] -translate-x-1/2 -translate-y-1/2">
                <div
                  className="absolute -inset-3 animate-spin-slower rounded-full bg-[conic-gradient(from_160deg,rgba(52,211,153,0.6),rgba(34,211,238,0.28),transparent_40%,rgba(52,211,153,0.55))] opacity-60 blur-2xl"
                  aria-hidden="true"
                />
                <div
                  className="absolute -inset-[6px] rounded-full opacity-60 blur-md"
                  style={{
                    background:
                      'conic-gradient(from 180deg, rgba(52,211,153,0.75), rgba(13,148,136,0.2), rgba(34,211,238,0.6), rgba(52,211,153,0.75))',
                  }}
                  aria-hidden="true"
                />
                <div
                  ref={portraitRef}
                  className="blink portrait-hover-zone relative h-full w-full overflow-hidden rounded-full border-[5px] border-[#071012] bg-ink-900 shadow-[0_0_60px_-8px_rgba(52,211,153,0.55),inset_0_0_30px_rgba(0,0,0,0.8)]"
                  onMouseMove={handlePointerMove}
                  onMouseEnter={handlePointerEnter}
                  onMouseLeave={handlePointerLeave}
                >
                  <motion.img
                    ref={openPortraitRef}
                    src={about.portrait}
                    alt={about.portraitAlt}
                    width={640}
                    height={640}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-[50%_22%]"
                    style={{
                      rotateX: tiltX,
                      rotateY: tiltY,
                      scale: scaleValue,
                      transformPerspective: 900,
                      willChange: 'transform',
                    }}
                  />
                  {closedPortraitSrc ? (
                    <motion.img
                      src={closedPortraitSrc}
                      alt=""
                      aria-hidden="true"
                      width={640}
                      height={640}
                      decoding="async"
                      className="blink-closed pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_22%]"
                      style={{
                        rotateX: tiltX,
                        rotateY: tiltY,
                        scale: scaleValue,
                        transformPerspective: 900,
                        willChange: 'transform, opacity',
                      }}
                    />
                  ) : null}
                  <motion.div
                    className="pointer-events-none absolute inset-0 mix-blend-screen"
                    style={{ background: glareBackground }}
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(7,16,18,0.88)_0%,rgba(7,16,18,0.12)_38%,transparent_60%),radial-gradient(circle_at_75%_28%,rgba(52,211,153,0.2),transparent_44%)]"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_34px_rgba(0,0,0,0.7),inset_0_0_0_1px_rgba(255,255,255,0.09)]"
                    aria-hidden="true"
                  />
                </div>

                <div
                  className="pointer-events-none absolute -inset-4 animate-spin-slow rounded-full border border-dashed border-emerald-300/30"
                  aria-hidden="true"
                >
                  <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-300 shadow-[0_0_16px_4px_rgba(52,211,153,0.6)]" />
                  <span className="absolute bottom-[12%] right-[10%] h-1.5 w-1.5 rounded-full bg-cyan-300/80 shadow-[0_0_10px_3px_rgba(34,211,238,0.5)]" />
                </div>
              </div>

              <div className="glass-subtle absolute inset-x-4 bottom-4 z-10 flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 shadow-[0_20px_44px_-24px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.07)]">
                <div className="min-w-0">
                  <p className="font-mono text-[8px] font-medium uppercase tracking-[0.24em] text-emerald-300/80">
                    {profile.portfolioLabel}
                  </p>
                  <p className="mt-1 truncate font-display text-base font-semibold tracking-[-0.01em] text-heading">
                    {profile.name}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-slate-500">
                    {profile.title}
                  </p>
                </div>
                <span className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-2xl border border-emerald-400/25 bg-[linear-gradient(140deg,rgba(52,211,153,0.24),rgba(34,211,238,0.1))] font-display text-sm font-bold tracking-[-0.02em] text-emerald-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                  {initials}
                </span>
              </div>

              <div className="pointer-events-none absolute -left-1 top-[8%] z-20 animate-float sm:-left-3" style={{ animationDelay: '-1.8s' }}>
                <div className="glass-subtle flex items-center gap-2.5 rounded-2xl px-3 py-2.5 shadow-[0_20px_40px_-22px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.08)]">
                  <span className="grid h-8 w-8 place-items-center rounded-xl border border-emerald-400/25 bg-emerald-400/10 text-emerald-300">
                    <Code2 className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-mono text-[7.5px] font-medium uppercase tracking-[0.2em] text-slate-500">
                      Role
                    </span>
                    <span className="mt-0.5 block whitespace-nowrap font-display text-[11px] font-semibold text-heading">
                      {profile.title}
                    </span>
                  </span>
                </div>
              </div>

              <div
                className="pointer-events-none absolute -right-1 top-[17%] z-20 animate-float-slow sm:-right-3"
                style={{ animationDelay: '-3.6s' }}
              >
                <div className="glass-subtle flex items-center gap-2 rounded-2xl px-3 py-2.5 shadow-[0_20px_40px_-22px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.08)]">
                  <Sparkles className="h-3.5 w-3.5 text-cyan-300" strokeWidth={1.8} aria-hidden="true" />
                  <span className="whitespace-nowrap font-mono text-[8.5px] font-semibold uppercase tracking-[0.16em] text-slate-300">
                    Always learning
                  </span>
                </div>
              </div>

              <div
                className="pointer-events-none absolute -right-1 bottom-[21%] z-20 animate-float sm:-right-3"
                style={{ animationDelay: '-0.9s' }}
              >
                <div className="glass-subtle flex items-center gap-2.5 rounded-2xl px-3 py-2.5 shadow-[0_20px_40px_-22px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.08)]">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-65" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_2px_rgba(52,211,153,0.65)]" />
                  </span>
                  <span className="max-w-[150px] font-mono text-[8.5px] font-semibold uppercase leading-relaxed tracking-[0.13em] text-emerald-100/90">
                    {profile.availability}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
