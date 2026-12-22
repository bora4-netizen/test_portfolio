import { motion } from 'framer-motion';
import { Building2, CalendarDays, Check } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { SectionHeading } from './ui/SectionHeading';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Experience() {
  const { experience } = portfolio.sections;

  return (
    <section id="experience" className="section-shell">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-[8%] top-[16%] h-[420px] w-[420px] rounded-full bg-emerald-500/[0.065] blur-[130px]" />
        <div className="absolute -right-[8%] bottom-[10%] h-[420px] w-[420px] rounded-full bg-cyan-500/[0.05] blur-[130px]" />
      </div>

      <div className="container-wide relative">
        <SectionHeading
          label={experience.label}
          title={experience.title}
          subtitle={experience.subtitle}
        />

        <div className="mt-12 grid gap-5 md:mt-16 lg:grid-cols-2 lg:gap-6">
          {experience.items.map((item, index) => {
            const Icon = item.icon;
            const isEmerald = item.accent === 'emerald';

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2, margin: '0px 0px -60px 0px' }}
                transition={{ duration: 0.72, delay: index * 0.1, ease: EASE }}
                whileHover={{ y: -5 }}
                className="glass-card group relative flex h-full flex-col overflow-hidden rounded-[28px] p-6 transition-[border-color,box-shadow] duration-500 hover:border-emerald-400/25 hover:shadow-[0_36px_90px_-40px_rgba(0,0,0,0.96),0_0_56px_-26px_rgba(16,185,129,0.45)] sm:p-8"
              >
                <div
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${
                    isEmerald
                      ? 'from-emerald-400 via-teal-400 to-transparent'
                      : 'from-cyan-400 via-teal-400 to-transparent'
                  }`}
                  aria-hidden="true"
                />
                <div
                  className={`pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full blur-[70px] transition-opacity duration-500 group-hover:opacity-100 ${
                    isEmerald ? 'bg-emerald-500/[0.13]' : 'bg-cyan-500/[0.11]'
                  }`}
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute -bottom-4 -right-2 select-none font-display text-[10rem] font-bold leading-none tracking-[-0.08em] text-white/[0.026] sm:text-[12.5rem]"
                  aria-hidden="true"
                >
                  {item.index}
                </span>

                <div className="relative flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`icon-tile h-12 w-12 rounded-2xl ${
                        isEmerald
                          ? 'border-emerald-400/25 bg-emerald-400/10 text-emerald-300 shadow-[0_0_30px_-10px_rgba(52,211,153,0.65)]'
                          : 'border-cyan-400/25 bg-cyan-400/10 text-cyan-300 shadow-[0_0_30px_-10px_rgba(34,211,238,0.65)]'
                      }`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] ${
                        isEmerald
                          ? 'border-emerald-400/25 bg-emerald-400/[0.07] text-emerald-200'
                          : 'border-cyan-400/25 bg-cyan-400/[0.07] text-cyan-200'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isEmerald ? 'bg-emerald-400' : 'bg-cyan-300'
                        }`}
                        aria-hidden="true"
                      />
                      {item.type}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-ink-950/50 px-3 py-1.5 font-mono text-[9.5px] font-medium tracking-[0.06em] text-slate-300">
                    <CalendarDays
                      className={`h-3.5 w-3.5 ${isEmerald ? 'text-emerald-300' : 'text-cyan-300'}`}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    {item.period}
                  </span>
                </div>

                <div className="relative mt-7">
                  <p
                    className={`font-mono text-[9.5px] font-semibold uppercase tracking-[0.24em] ${
                      isEmerald ? 'text-emerald-300/85' : 'text-cyan-300/85'
                    }`}
                  >
                    Experience {item.index}
                  </p>
                  <h3 className="mt-3 font-display text-[1.55rem] font-semibold leading-[1.15] tracking-[-0.03em] text-heading sm:text-[1.72rem]">
                    {item.role}
                  </h3>
                  <p className="mt-2.5 flex items-start gap-2.5 text-sm font-medium text-slate-300 sm:text-[15px]">
                    <Building2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400/80"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                    {item.organization}
                  </p>
                </div>

                <p className="relative mt-5 text-sm leading-[1.8] text-slate-400 sm:text-[15px]">
                  {item.description}
                </p>

                {item.bullets && item.bullets.length > 0 ? (
                  <ul className="relative mt-5 space-y-3">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-sm leading-[1.65] text-slate-400">
                        <span className="mt-0.5 grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
                          <Check className="h-2.5 w-2.5" strokeWidth={2.4} aria-hidden="true" />
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {item.technologies.length > 0 ? (
                  <div className="relative mt-auto pt-7">
                    <div className="hairline mb-4 opacity-60" aria-hidden="true" />
                    <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                      Technologies used
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-100/90 transition-colors duration-300 group-hover:border-emerald-400/35 group-hover:bg-emerald-400/10"
                        >
                          <span className="h-1 w-1 rounded-full bg-emerald-400" aria-hidden="true" />
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
