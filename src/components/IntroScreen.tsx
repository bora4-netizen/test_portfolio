import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Atom,
  Braces,
  Database,
  GitBranch,
  Globe,
  Layers,
  Server,
  Terminal,
  X,
  type LucideIcon,
} from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';

const DISPLAY_MS = 1800;
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface FloatingBadge {
  label: string;
  icon: LucideIcon;
  position: string;
  duration: number;
  delay: number;
  hideOnSmall?: boolean;
}

const FLOATING_BADGES: FloatingBadge[] = [
  {
    label: 'React',
    icon: Atom,
    position: 'left-[6%] top-[18%] md:left-[12%] md:top-[19%]',
    duration: 6.4,
    delay: 0.1,
  },
  {
    label: 'TypeScript',
    icon: Braces,
    position: 'right-[6%] top-[25%] md:right-[13%] md:top-[20%]',
    duration: 7.2,
    delay: 0.5,
  },
  {
    label: 'SQL',
    icon: Database,
    position: 'bottom-[19%] left-[7%] md:bottom-[17%] md:left-[16%]',
    duration: 6.8,
    delay: 0.9,
  },
  {
    label: 'Git',
    icon: GitBranch,
    position: 'bottom-[16%] right-[7%] md:bottom-[18%] md:right-[14%]',
    duration: 7.6,
    delay: 0.3,
  },
  {
    label: 'UI Craft',
    icon: Layers,
    position: 'left-[4%] top-[46%] lg:left-[7%]',
    duration: 8,
    delay: 0.7,
    hideOnSmall: true,
  },
  {
    label: 'API',
    icon: Server,
    position: 'right-[4%] top-[47%] lg:right-[7%]',
    duration: 6.9,
    delay: 1.1,
    hideOnSmall: true,
  },
  {
    label: 'Web',
    icon: Globe,
    position: 'bottom-[7%] left-[29%]',
    duration: 7.4,
    delay: 0.4,
    hideOnSmall: true,
  },
  {
    label: 'CLI',
    icon: Terminal,
    position: 'bottom-[6%] right-[27%]',
    duration: 6.5,
    delay: 0.8,
    hideOnSmall: true,
  },
];

const wordmarkContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.045, delayChildren: 0.18 } },
};

const wordmarkLetter = {
  hidden: { opacity: 0, y: 72, rotateX: -70, filter: 'blur(10px)' },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, ease: EASE },
  },
};

function mixHsl(index: number, total: number) {
  const t = total <= 1 ? 0 : index / (total - 1);
  const hue = 158 + t * 30;
  const lightness = 63 - t * 9;
  return `hsl(${hue.toFixed(1)} 84% ${lightness.toFixed(1)}%)`;
}

interface IntroScreenProps {
  onComplete: () => void;
}

export function IntroScreen({ onComplete }: IntroScreenProps) {
  const reduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const { profile } = portfolio;
  const { intro } = portfolio.sections;
  const letters = intro.wordmark.split('');
  const displayName = `${profile.firstName} ${profile.lastName}`;

  useBodyScrollLock(!reduceMotion);

  useEffect(() => {
    if (reduceMotion) {
      onComplete();
      return;
    }

    const timeout = window.setTimeout(onComplete, DISPLAY_MS + 180);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onComplete();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onComplete, reduceMotion]);

  useEffect(() => {
    if (reduceMotion) {
      return;
    }

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const ratio = Math.min(1, (now - start) / (DISPLAY_MS - 120));
      const next = Math.round(ratio * 100);
      setProgress((previous) => (previous === next ? previous : next));
      if (ratio < 1) {
        frame = window.requestAnimationFrame(tick);
      }
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [reduceMotion]);

  if (reduceMotion) {
    return null;
  }

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio introduction"
      className="fixed inset-0 z-[100] overflow-hidden bg-[#050A0C]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(14px)', scale: 1.035 }}
      transition={{ duration: 0.7, ease: EASE }}
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_52%_at_50%_42%,rgba(16,185,129,0.22),transparent_64%),radial-gradient(ellipse_40%_40%_at_88%_12%,rgba(34,211,238,0.12),transparent_70%),radial-gradient(ellipse_45%_38%_at_6%_90%,rgba(13,148,136,0.16),transparent_72%)]" />
        <div className="grid-lines absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_72%_64%_at_50%_48%,#000_12%,transparent_78%)]" />
        <div className="noise-layer absolute inset-0 opacity-[0.045] mix-blend-overlay" />
        <div className="absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/15 blur-[110px] sm:h-[640px] sm:w-[640px]" />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#050A0C] to-transparent" />
      </div>

      <button
        type="button"
        onClick={onComplete}
        className="group absolute right-5 top-5 z-30 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-slate-400 backdrop-blur-md transition-all duration-300 hover:border-emerald-400/40 hover:bg-emerald-400/10 hover:text-emerald-200 sm:right-8 sm:top-8"
        aria-label="Skip intro animation"
      >
        {intro.skipLabel}
        <X className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-90" aria-hidden="true" />
      </button>

      <div
        className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
        aria-hidden="true"
      >
        <div className="relative flex aspect-square w-[min(76vw,660px)] items-center justify-center">
          <div className="absolute inset-0 animate-spin-slower rounded-full border border-dashed border-emerald-400/[0.17]" />
          <div className="absolute inset-[9%] animate-spin-reverse rounded-full border border-white/[0.05]" />
          <div className="absolute inset-[9%] animate-spin-slow rounded-full border border-transparent border-r-cyan-400/30 border-t-emerald-400/45" />
          <div className="absolute inset-[21%] rounded-full border border-white/[0.06]" />
          <div className="absolute inset-[30%] rounded-full bg-emerald-400/[0.07] blur-2xl" />
          <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-emerald-300 shadow-[0_0_14px_4px_rgba(52,211,153,0.65)]" />
          <span className="absolute bottom-[9%] right-[14%] h-1 w-1 rounded-full bg-cyan-300 shadow-[0_0_12px_3px_rgba(34,211,238,0.65)]" />
        </div>
      </div>

      <div
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
        aria-hidden="true"
      >
        {FLOATING_BADGES.map((badge, index) => {
          const Icon = badge.icon;
          return (
            <motion.div
              key={badge.label}
              className={`absolute ${badge.position} ${badge.hideOnSmall ? 'hidden sm:block' : ''}`}
              initial={{ opacity: 0, scale: 0.55 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25 + index * 0.06, duration: 0.55, ease: EASE }}
            >
              <motion.div
                animate={{ y: [0, -15, 0], rotate: [-4, 4, -4] }}
                transition={{
                  duration: badge.duration,
                  delay: badge.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="flex items-center gap-2.5 rounded-2xl border border-white/[0.09] bg-[#0B1518]/75 px-3 py-2.5 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.07)] backdrop-blur-xl sm:px-4 sm:py-3"
              >
                <span className="grid h-8 w-8 place-items-center rounded-xl border border-emerald-400/20 bg-emerald-400/[0.08] text-emerald-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] sm:h-9 sm:w-9">
                  <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={1.8} />
                </span>
                <span className="hidden font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-slate-300 sm:inline">
                  {badge.label}
                </span>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      <div className="relative z-20 flex min-h-[100svh] flex-col items-center justify-center px-5 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.09] bg-white/[0.03] px-4 py-1.5 backdrop-blur-md"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          <span className="font-mono text-[9px] font-medium uppercase tracking-[0.26em] text-slate-300 sm:text-[10px]">
            {displayName} <span className="mx-1 text-emerald-400/70">/</span> {profile.portfolioLabel}
          </span>
        </motion.div>

        <motion.h1
          variants={wordmarkContainer}
          initial="hidden"
          animate="visible"
          className="mt-7 flex select-none items-baseline font-display text-[clamp(3.25rem,12.5vw,9.75rem)] font-bold leading-[0.92] tracking-[-0.065em] [perspective:900px]"
          aria-label={intro.wordmark}
        >
          {letters.map((letter, index) => (
            <motion.span
              key={`${letter}-${index}`}
              variants={wordmarkLetter}
              aria-hidden="true"
              className="inline-block will-change-transform"
              style={{
                color: mixHsl(index, letters.length),
                textShadow: '0 0 46px rgba(52,211,153,0.24)',
              }}
            >
              {letter}
            </motion.span>
          ))}
          <motion.span
            aria-hidden="true"
            className="ml-1.5 inline-block h-2.5 w-2.5 rounded-full bg-gradient-to-br from-emerald-300 to-cyan-400 shadow-[0_0_22px_5px_rgba(52,211,153,0.55)] sm:ml-2 sm:h-3.5 sm:w-3.5"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9, duration: 0.5, ease: EASE }}
          />
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6, ease: EASE }}
          className="mt-7 flex w-full max-w-xl items-center justify-center gap-4 sm:gap-6"
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-emerald-400/60" aria-hidden="true" />
          <p className="whitespace-nowrap pl-[0.34em] font-mono text-[10px] font-semibold uppercase tracking-[0.34em] text-emerald-200 sm:text-xs">
            {intro.subtitle}
          </p>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-cyan-400/50" aria-hidden="true" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6, ease: EASE }}
          className="mt-12 w-60 max-w-[72vw] sm:w-72"
        >
          <div className="flex items-center justify-between gap-4 font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-slate-500">
            <span>{intro.statusText}</span>
            <span className="tabular-nums text-emerald-300">{String(progress).padStart(2, '0')}%</span>
          </div>
          <div className="mt-2.5 h-[3px] overflow-hidden rounded-full bg-white/[0.07]">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 shadow-[0_0_18px_2px_rgba(52,211,153,0.55)]"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: (DISPLAY_MS - 120) / 1000, ease: [0.35, 0, 0.25, 1] }}
            />
          </div>
        </motion.div>
      </div>

      <div
        className="pointer-events-none absolute inset-x-5 bottom-5 z-20 flex items-end justify-between font-mono text-[9px] font-medium uppercase tracking-[0.22em] text-slate-600 sm:inset-x-8 sm:bottom-7 sm:text-[10px]"
        aria-hidden="true"
      >
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
          {profile.location}
        </span>
        <span className="hidden sm:inline">{profile.title}</span>
        <span>{new Date().getFullYear()}</span>
      </div>

      <div className="pointer-events-none absolute left-8 top-8 hidden h-5 w-5 border-l border-t border-white/15 sm:block" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-8 right-8 hidden h-5 w-5 border-b border-r border-white/15 sm:block" aria-hidden="true" />
    </motion.div>
  );
}
