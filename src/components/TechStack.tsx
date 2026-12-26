import type { CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { portfolio, type TechCategory } from '../data/portfolio';
import { SectionHeading } from './ui/SectionHeading';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const CIRCUIT_PATHS = [
  'M580 320 H424 V192 H360',
  'M580 320 H424 V523 H340',
  'M580 320 H736 V192 H800',
  'M580 320 H736 V490 H820',
];

const CIRCUIT_NODES = [
  { x: 424, y: 192 },
  { x: 424, y: 523 },
  { x: 736, y: 192 },
  { x: 736, y: 490 },
];

function CategoryCard({
  category,
  delay,
  className = '',
}: {
  category: TechCategory;
  delay: number;
  className?: string;
}) {
  const Icon = category.icon;
  const accentStyle = {
    color: category.accent,
    borderColor: `${category.accent}33`,
    backgroundColor: `${category.accent}12`,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16, margin: '0px 0px -50px 0px' }}
      transition={{ duration: 0.68, delay, ease: EASE }}
      className={`glass-card group/category relative overflow-hidden rounded-[24px] p-4 transition-colors duration-500 hover:border-emerald-400/20 sm:p-5 ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent opacity-60 transition-opacity duration-500 group-hover/category:opacity-100"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full opacity-60 blur-3xl transition-opacity duration-500 group-hover/category:opacity-100"
        style={{ backgroundColor: `${category.accent}14` }}
        aria-hidden="true"
      />

      <div className="relative flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span
            className="icon-tile h-10 w-10 shrink-0 rounded-xl"
            style={accentStyle}
          >
            <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h3 className="font-display text-[15px] font-semibold leading-tight tracking-[-0.015em] text-heading">
              {category.title}
            </h3>
            <p className="mt-1 truncate text-[11.5px] text-slate-500">{category.subtitle}</p>
          </div>
        </div>
        <span className="hidden shrink-0 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[8.5px] font-medium uppercase tracking-[0.14em] text-slate-500 sm:inline-flex">
          {String(category.techs.length).padStart(2, '0')} tools
        </span>
      </div>

      <div className="relative mt-4 grid grid-cols-2 gap-2 sm:gap-2.5">
        {category.techs.map((tech) => {
          const TechIcon = tech.icon;
          return (
            <div
              key={tech.name}
              className="tech-tile flex items-start rounded-2xl border border-white/[0.07] bg-white/[0.025] p-2.5 sm:p-3"
              style={{ '--tech-color': tech.color } as CSSProperties}
            >
              <div className="relative z-10 flex min-w-0 items-start gap-2.5">
                <span
                  className="tech-icon grid h-8 w-8 shrink-0 place-items-center rounded-[10px] border border-white/[0.08] bg-white/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                  style={{ color: tech.color }}
                >
                  <TechIcon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div className="min-w-0 pt-0.5">
                  <p className="truncate font-display text-[12px] font-semibold leading-tight tracking-[-0.005em] text-slate-100 xl:text-[12.5px]">
                    {tech.name}
                  </p>
                  <p className="mt-1 text-[10.5px] leading-[1.45] text-slate-500 transition-colors duration-300 group-hover/category:text-slate-400 xl:text-[11px]">
                    {tech.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

export function TechStack() {
  const { techStack } = portfolio.sections;
  const categories = Object.fromEntries(
    techStack.categories.map((category) => [category.id, category]),
  ) as Record<TechCategory['id'], TechCategory>;
  const totalTechs = techStack.categories.reduce((total, category) => total + category.techs.length, 0);
  const hubWords = techStack.hubLabel.split(' ');
  const hubFirst = hubWords[0] ?? techStack.hubLabel;
  const hubSecond = hubWords.slice(1).join(' ');

  return (
    <section id="skills" className="section-shell">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute left-1/2 top-[38%] h-[620px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/[0.07] blur-[150px]" />
        <div className="absolute right-[-10%] top-[10%] h-[380px] w-[380px] rounded-full bg-cyan-500/[0.05] blur-[120px]" />
      </div>

      <div className="container-wide relative">
        <SectionHeading
          label={techStack.label}
          title={techStack.title}
          subtitle={techStack.subtitle}
        />

        <div className="relative mt-12 grid grid-cols-1 gap-5 md:mt-16 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_240px_minmax(0,1fr)] lg:gap-x-6 lg:gap-y-6 xl:grid-cols-[minmax(0,1fr)_280px_minmax(0,1fr)] xl:gap-x-8">
          <svg
            className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full lg:block"
            viewBox="0 0 1160 640"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="tech-bus-left" x1="580" y1="320" x2="340" y2="320" gradientUnits="userSpaceOnUse">
                <stop stopColor="#22D3EE" stopOpacity="0.12" />
                <stop offset="0.42" stopColor="#34D399" stopOpacity="0.8" />
                <stop offset="1" stopColor="#34D399" stopOpacity="0.18" />
              </linearGradient>
              <linearGradient id="tech-bus-right" x1="580" y1="320" x2="820" y2="320" gradientUnits="userSpaceOnUse">
                <stop stopColor="#22D3EE" stopOpacity="0.12" />
                <stop offset="0.42" stopColor="#34D399" stopOpacity="0.8" />
                <stop offset="1" stopColor="#22D3EE" stopOpacity="0.22" />
              </linearGradient>
            </defs>

            <g
              stroke="url(#tech-bus-left)"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              opacity="0.72"
            >
              <path d={CIRCUIT_PATHS[0]} vectorEffect="non-scaling-stroke" />
              <path d={CIRCUIT_PATHS[1]} vectorEffect="non-scaling-stroke" />
            </g>
            <g
              stroke="url(#tech-bus-right)"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              opacity="0.72"
            >
              <path d={CIRCUIT_PATHS[2]} vectorEffect="non-scaling-stroke" />
              <path d={CIRCUIT_PATHS[3]} vectorEffect="non-scaling-stroke" />
            </g>

            <g
              className="animate-dash-flow"
              stroke="#5EEAD4"
              strokeWidth="1.5"
              strokeDasharray="4 12"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.95"
              style={{ filter: 'drop-shadow(0 0 5px rgba(52,211,153,0.6))' }}
            >
              {CIRCUIT_PATHS.map((path) => (
                <path key={path} d={path} vectorEffect="non-scaling-stroke" />
              ))}
            </g>

            {CIRCUIT_NODES.map((node) => (
              <g key={`${node.x}-${node.y}`}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="5.2"
                  fill="#071012"
                  stroke="#34D399"
                  strokeOpacity="0.65"
                  strokeWidth="1.3"
                />
                <circle cx={node.x} cy={node.y} r="1.8" fill="#5EEAD4" />
              </g>
            ))}
          </svg>

          <div className="relative z-10 order-1 flex flex-col items-center justify-center md:col-span-2 lg:order-none lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="relative flex h-[224px] w-[224px] items-center justify-center sm:h-[264px] sm:w-[264px] lg:h-[232px] lg:w-[232px] xl:h-[280px] xl:w-[280px]"
            >
              <div
                className="absolute inset-[12%] rounded-full bg-emerald-500/25 blur-[54px]"
                aria-hidden="true"
              />
              <div
                className="absolute -inset-1 rounded-full border border-emerald-400/[0.07]"
                aria-hidden="true"
              />

              <div
                className="absolute inset-0 animate-spin-slower rounded-full border border-dashed border-emerald-400/25"
                aria-hidden="true"
              >
                <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-300 shadow-[0_0_14px_4px_rgba(52,211,153,0.6)]" />
                <span className="absolute bottom-[12%] right-[12%] h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_3px_rgba(34,211,238,0.55)]" />
              </div>

              <div
                className="absolute inset-[17px] animate-spin-reverse rounded-full border border-white/[0.08]"
                aria-hidden="true"
              >
                <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-emerald-300/90 shadow-[0_0_10px_2px_rgba(52,211,153,0.5)]" />
              </div>

              <div
                className="absolute inset-[7px] animate-spin-slow rounded-full border border-transparent border-r-emerald-400/70 border-t-cyan-400/40"
                aria-hidden="true"
              />
              <div
                className="absolute inset-[30px] rounded-full border border-emerald-400/15 shadow-[inset_0_0_36px_rgba(52,211,153,0.1)]"
                aria-hidden="true"
              />

              <span
                className="absolute left-0 top-1/2 hidden h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald-300/60 bg-ink-900 shadow-[0_0_14px_3px_rgba(52,211,153,0.5)] lg:block"
                aria-hidden="true"
              />
              <span
                className="absolute right-0 top-1/2 hidden h-2.5 w-2.5 -translate-y-1/2 translate-x-1/2 rounded-full border border-cyan-300/60 bg-ink-900 shadow-[0_0_14px_3px_rgba(34,211,238,0.5)] lg:block"
                aria-hidden="true"
              />

              <div className="relative flex h-[164px] w-[164px] flex-col items-center justify-center overflow-hidden rounded-full border border-emerald-400/35 bg-[radial-gradient(circle_at_34%_24%,rgba(52,211,153,0.3),rgba(9,20,22,0.97)_56%,rgba(5,10,12,0.99))] shadow-[0_0_62px_-10px_rgba(16,185,129,0.65),0_0_0_8px_rgba(7,11,14,0.55),0_0_0_9px_rgba(52,211,153,0.16),inset_0_1px_0_rgba(255,255,255,0.16),inset_0_-22px_44px_rgba(0,0,0,0.6)] sm:h-[174px] sm:w-[174px] lg:h-[150px] lg:w-[150px] xl:h-[174px] xl:w-[174px]">
                <span
                  className="noise-layer pointer-events-none absolute inset-0 rounded-full opacity-[0.07] mix-blend-overlay"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-emerald-200/70 to-transparent"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute inset-x-10 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-300/40 to-transparent"
                  aria-hidden="true"
                />

                <span className="relative font-mono text-[12px] font-bold leading-none text-cyan-300 xl:text-[13px]">
                  {'</>'}
                </span>
                <p className="relative mt-2 font-display text-[21px] font-bold uppercase leading-none tracking-[0.035em] text-heading lg:text-[18px] xl:text-[22px]">
                  {hubFirst}
                </p>
                {hubSecond ? (
                  <p className="text-gradient relative font-display text-[21px] font-bold uppercase leading-[1.14] tracking-[0.035em] lg:text-[18px] xl:text-[22px]">
                    {hubSecond}
                  </p>
                ) : null}
                <span
                  className="relative mt-2.5 h-px w-8 bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
                  aria-hidden="true"
                />
                <p className="relative mt-2 px-4 text-center font-mono text-[7.5px] font-medium uppercase leading-tight tracking-[0.15em] text-slate-400 xl:text-[8px]">
                  {totalTechs} {techStack.hubCaption}
                </p>
              </div>
            </motion.div>

            <div className="mt-5 flex flex-col items-center lg:hidden" aria-hidden="true">
              <span className="h-11 w-px bg-gradient-to-b from-emerald-400/60 via-emerald-400/20 to-transparent" />
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/60 shadow-[0_0_10px_2px_rgba(52,211,153,0.45)]" />
            </div>
          </div>

          <div className="contents lg:col-start-1 lg:row-start-1 lg:flex lg:flex-col lg:gap-6 lg:self-center">
            <CategoryCard category={categories.frontend} delay={0.04} className="order-2 lg:order-none" />
            <CategoryCard category={categories.database} delay={0.14} className="order-4 lg:order-none" />
          </div>

          <div className="contents lg:col-start-3 lg:row-start-1 lg:flex lg:flex-col lg:gap-6 lg:self-center">
            <CategoryCard category={categories.backend} delay={0.09} className="order-3 lg:order-none" />
            <CategoryCard category={categories.tools} delay={0.19} className="order-5 lg:order-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
