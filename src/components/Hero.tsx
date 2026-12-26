import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

import { useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import HangingCard from './HangingCard';
import { useShatterTitle } from './ShatterTitle';
import { SocialLinks } from './ui/SocialLinks';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const reveal = (delay: number, distance = 24, readyState?: boolean) => ({
  initial: { opacity: 0, y: distance },
  animate: readyState ? { opacity: 1, y: 0 } : { opacity: 0, y: distance },
  transition: { duration: 0.72, delay: readyState ? delay : 0, ease: EASE },
});

const techCount = portfolio.sections.techStack.categories.reduce(
  (total, category) => total + category.techs.length,
  0,
);

const stats = [
  { value: String(portfolio.sections.projects.items.length).padStart(2, '0'), label: 'Projects Built' },
  { value: String(techCount).padStart(2, '0'), label: 'Technologies' },
  { value: String(portfolio.sections.experience.items.length).padStart(2, '0'), label: 'Experience' },
];

interface HeroProps {
  ready: boolean;
}

export function Hero({ ready }: HeroProps) {
  const { profile, socials } = portfolio;
  const { hero } = portfolio.sections;
  const reducedMotion = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sizerRef = useRef<HTMLSpanElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '45%']);
  const parallaxOpacity = useTransform(scrollYProgress, [0, 0.8], [0.7, 0]);

  const titleLines = [hero.firstName, hero.lastName];

  useShatterTitle({
    lines: titleLines,
    ready,
    reducedMotion: Boolean(reducedMotion),
    sectionRef,
    canvasRef,
    sizerRef,
    dotRef,
  });

  const [isHoveringSubtitle, setIsHoveringSubtitle] = useState(false);

  const handlePointerEnter = () => {
    if (reducedMotion) return;
    setIsHoveringSubtitle(true);
  };

  const handlePointerLeave = () => {
    if (reducedMotion) return;
    setIsHoveringSubtitle(false);
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 lg:pb-14 lg:pt-28"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-[8%] top-[6%] h-[580px] w-[580px] rounded-full bg-emerald-500/[0.11] blur-[130px]" />
        <div className="absolute -left-[10%] top-[36%] h-[460px] w-[460px] rounded-full bg-teal-500/[0.07] blur-[120px]" />
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-ink-900 via-ink-900/60 to-transparent" />
        <div
          className="absolute right-0 top-0 hidden h-full w-[52%] opacity-70 lg:block"
          style={{
            backgroundImage: 'radial-gradient(rgba(148,163,184,0.2) 1px, transparent 1px)',
            backgroundSize: '25px 25px',
            WebkitMaskImage:
              'radial-gradient(ellipse 62% 58% at 58% 45%, #000 8%, transparent 72%)',
            maskImage: 'radial-gradient(ellipse 62% 58% at 58% 45%, #000 8%, transparent 72%)',
          }}
        />
        <div className="absolute left-1/2 top-[12%] h-px w-[70%] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      </div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-[18%] z-[1] hidden h-[min(58vw,680px)] w-[min(58vw,680px)] rounded-full border border-emerald-300/[0.08] bg-[radial-gradient(circle_at_35%_35%,rgba(52,211,153,0.12),rgba(34,211,238,0.035)_42%,transparent_70%)] blur-[1px] lg:block"
        style={{ y: parallaxY, opacity: parallaxOpacity }}
      />

      <div
        className="pointer-events-none absolute left-6 top-1/2 hidden -translate-y-1/2 items-center gap-4 2xl:flex"
        aria-hidden="true"
      >
        <span className="font-mono text-[9px] font-medium uppercase tracking-[0.42em] text-slate-600 [writing-mode:vertical-rl]">
          {profile.title} — {profile.portfolioLabel}
        </span>
        <span className="h-16 w-px bg-gradient-to-b from-transparent via-emerald-400/50 to-transparent" />
      </div>

      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-[8] block h-full w-full"
        aria-hidden="true"
      />

      <div className="container-wide relative z-10 grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.06fr_0.94fr] lg:gap-4 xl:gap-8">
        <div className="flex min-w-0 flex-col items-start">
          <motion.div {...reveal(0.03, 16, ready)} className="flex flex-wrap items-center gap-x-3 gap-y-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.07] px-3.5 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_2px_rgba(52,211,153,0.7)]" />
              </span>
              <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.17em] text-emerald-100 sm:text-[10px]">
                {profile.availability}
              </span>
            </span>
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-slate-500">
              <span className="mr-1.5 text-emerald-400/70">//</span>
              {profile.location}
            </span>
          </motion.div>

          <motion.p
            {...reveal(0.1, 18, ready)}
            className="mt-7 font-mono text-[10px] font-medium uppercase tracking-[0.28em] text-slate-500 sm:text-[11px]"
          >
            <span className="mr-2 text-emerald-400">{hero.eyebrow}</span>
            <span className="inline-block h-px w-8 translate-y-[-3px] bg-gradient-to-r from-emerald-400/70 to-transparent" />
          </motion.p>

          <h1
            id="hero-heading"
            aria-label={titleLines.join(' ')}
            className="mt-4 w-fit"
          >
            <span
              ref={sizerRef}
              aria-hidden="true"
              className="hero-name block w-fit select-none font-cinzel font-black uppercase text-transparent"
              style={{
                lineHeight: 1.06,
                letterSpacing: '0.03em',
              }}
            >
              {titleLines.map((line, index) => (
                <span key={`${line}-${index}`} className="relative block w-fit whitespace-nowrap">
                  {line}
                  {index === titleLines.length - 1 ? (
                    <span
                      ref={dotRef}
                      aria-hidden="true"
                      className={`title-dot pointer-events-none absolute left-full top-[0.24em] ml-[0.14em] block rounded-full bg-cyan-300 transition-opacity duration-500 ${
                        ready ? 'opacity-100' : 'opacity-0'
                      }`}
                      style={{
                        width: 'clamp(8px, 0.095em, 12px)',
                        height: 'clamp(8px, 0.095em, 12px)',
                      }}
                    />
                  ) : null}
                </span>
              ))}
            </span>
          </h1>

          <motion.div
            {...reveal(0.28, 20, ready)}
            className="relative mt-7 flex flex-wrap items-center gap-3"
            onMouseEnter={handlePointerEnter}
            onMouseLeave={handlePointerLeave}
          >
            <span
              className="h-px w-9 bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400"
              aria-hidden="true"
            />
            <p
              className="font-mono text-[11px] font-semibold uppercase text-emerald-200 sm:text-xs md:text-[13px]"
              style={{ letterSpacing: isHoveringSubtitle ? '0.38em' : '0.27em' }}
            >
              {hero.role}
            </p>
            <span className="hidden h-1 w-1 rounded-full bg-emerald-400/60 md:block" aria-hidden="true" />
            <span
              className={`hidden font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-slate-500 transition-transform duration-300 md:inline-block ${
                isHoveringSubtitle ? 'rotate-90' : ''
              }`}
            >
              Frontend × Backend
            </span>
            <span
              className={`absolute bottom-0 left-1/2 h-px -translate-x-1/2 rounded-full bg-emerald-400/50 transition-all duration-500 ${
                isHoveringSubtitle ? 'w-full' : 'w-0'
              }`}
              aria-hidden="true"
            />
          </motion.div>

          <motion.p
            {...reveal(0.36, 22, ready)}
            className="mt-5 max-w-[36rem] text-[15px] leading-[1.8] text-slate-400 sm:text-base md:text-[16.5px]"
          >
            {hero.intro}
          </motion.p>

          <motion.div {...reveal(0.44, 22, ready)} className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <a href={hero.primaryCta.href} className="btn-primary group w-full sm:w-auto">
              <span className="relative z-10">{hero.primaryCta.label}</span>
              <ArrowRight
                className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <a href={hero.secondaryCta.href} className="btn-ghost group w-full sm:w-auto">
              <Mail
                className="h-4 w-4 text-emerald-300 transition-transform duration-300 group-hover:-rotate-6"
                aria-hidden="true"
              />
              <span>{hero.secondaryCta.label}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-slate-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-300"
                aria-hidden="true"
              />
            </a>
          </motion.div>

          <motion.div {...reveal(0.52, 18, ready)} className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
            <span className="font-mono text-[9.5px] font-medium uppercase tracking-[0.24em] text-slate-500">
              Find me on
            </span>
            <span className="hidden h-px w-7 bg-white/15 sm:block" aria-hidden="true" />
            <SocialLinks links={socials} itemClassName="!h-10 !w-10" />
          </motion.div>

          <motion.dl
            {...reveal(0.6, 18, ready)}
            className="mt-8 flex w-full items-stretch divide-x divide-white/[0.08] rounded-2xl border border-white/[0.07] bg-white/[0.022] px-1 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-sm sm:w-fit sm:max-w-full"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-1 flex-col px-2.5 sm:flex-none sm:px-6">
                <dt className="order-2 mt-1 font-mono text-[8px] font-medium uppercase tracking-[0.19em] text-slate-500 sm:text-[8.5px]">
                  {stat.label}
                </dt>
                <dd className="order-1 font-display text-xl font-bold leading-none tracking-[-0.02em] text-heading">
                  {stat.value}
                  <span className="-ml-0.5 text-emerald-400">.</span>
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          className="relative flex min-w-0 items-center justify-center lg:self-start lg:justify-end xl:justify-center"
          initial={{ opacity: 0, y: 40, scale: 0.94 }}
          animate={ready ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.94 }}
          transition={{ duration: 0.95, delay: ready ? 0.18 : 0, ease: EASE }}
        >
          <HangingCard />
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2.5 2xl:flex"
        aria-label={hero.scrollLabel}
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ delay: 1.15, duration: 0.6 }}
      >
        <span className="font-mono text-[8.5px] font-medium uppercase tracking-[0.28em] text-slate-500">
          {hero.scrollLabel}
        </span>
        <span className="relative flex h-9 w-[22px] justify-center rounded-full border border-white/15 pt-1.5">
          <motion.span
            className="h-1.5 w-1 rounded-full bg-emerald-300 shadow-[0_0_8px_2px_rgba(52,211,153,0.5)]"
            animate={{ y: [0, 12, 0], opacity: [1, 0.35, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
        <ArrowDown className="h-3 w-3 text-emerald-400/70" aria-hidden="true" />
      </motion.a>
    </section>
  );
}
