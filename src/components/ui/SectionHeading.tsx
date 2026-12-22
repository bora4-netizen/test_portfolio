import { motion, type Variants } from 'framer-motion';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const container: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.02 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: EASE },
  },
};

interface SectionHeadingProps {
  label: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  label,
  title,
  subtitle,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const centered = align === 'center';

  return (
    <motion.div
      className={`flex flex-col ${centered ? 'items-center text-center' : 'items-start'} ${className}`}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.45, margin: '0px 0px -80px 0px' }}
    >
      <motion.div variants={item} className="inline-flex items-center gap-2.5">
        <span className="relative flex h-2 w-2 items-center justify-center">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_2px_rgba(52,211,153,0.7)]" />
        </span>
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-emerald-300">
          {label}
        </span>
        <span className="h-px w-9 bg-gradient-to-r from-emerald-400/70 to-transparent" aria-hidden="true" />
      </motion.div>

      <motion.h2
        variants={item}
        className="mt-5 max-w-3xl font-display text-[1.9rem] font-semibold leading-[1.12] tracking-[-0.035em] text-heading sm:text-4xl lg:text-[2.85rem]"
      >
        {title}
      </motion.h2>

      {subtitle ? (
        <motion.p
          variants={item}
          className={`mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-400 sm:text-base ${
            centered ? 'mx-auto' : ''
          }`}
        >
          {subtitle}
        </motion.p>
      ) : null}
    </motion.div>
  );
}
