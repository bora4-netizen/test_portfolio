import { motion, type Variants } from 'framer-motion';
import { portfolio, type EducationItem } from '../data/portfolio';
import { SectionHeading } from './ui/SectionHeading';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const cardVariants: Variants = {
  hidden: (isLeft: boolean) => ({
    opacity: 0,
    x: isLeft ? -38 : 38,
    y: 20,
  }),
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration: 0.72, ease: EASE },
  },
};

const DESKTOP_OFFSETS = ['', 'md:mt-16', 'md:-mt-5', 'md:mt-16'];

function StatusPill({ item }: { item: EducationItem }) {
  const isCurrent = /current|ongoing|always/i.test(item.status);

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[8.5px] font-semibold uppercase tracking-[0.15em] ${
        item.editable
          ? 'border-dashed border-white/15 bg-white/[0.03] text-slate-400'
          : isCurrent
            ? 'border-emerald-400/25 bg-emerald-400/10 text-emerald-200'
            : 'border-cyan-400/20 bg-cyan-400/[0.07] text-cyan-200'
      }`}
    >
      <span
        className={`relative flex h-1.5 w-1.5 rounded-full ${
          item.editable ? 'bg-slate-500' : isCurrent ? 'bg-emerald-400' : 'bg-cyan-300'
        }`}
      >
        {isCurrent ? (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
        ) : null}
      </span>
      {item.status}
    </span>
  );
}

export function Education() {
  const { education } = portfolio.sections;

  return (
    <section id="education" className="section-shell">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute left-1/2 top-[20%] h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-emerald-500/[0.055] blur-[140px]" />
        <div className="absolute -left-[10%] bottom-[12%] h-[380px] w-[380px] rounded-full bg-cyan-500/[0.05] blur-[120px]" />
      </div>

      <div className="container-wide relative">
        <SectionHeading
          label={education.label}
          title={education.title}
          subtitle={education.subtitle}
        />

        <div className="relative mx-auto mt-14 max-w-5xl md:mt-16">
          <div
            className="absolute inset-y-2 left-[22px] w-px bg-gradient-to-b from-transparent via-white/[0.09] to-transparent md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          >
            <motion.div
              className="absolute inset-0 origin-top bg-gradient-to-b from-emerald-400 via-teal-400 to-cyan-400 opacity-70 shadow-[0_0_14px_rgba(52,211,153,0.5)]"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 1.9, ease: EASE }}
            />
          </div>

          <ol className="relative space-y-8 md:space-y-0">
            {education.items.map((item, index) => {
              const Icon = item.icon;
              const isLeft = index % 2 === 0;

              return (
                <li key={item.id} className="relative">
                  <div className={`relative ${DESKTOP_OFFSETS[index] ?? ''}`}>
                    <div
                      className={`pl-12 md:w-[calc(50%-2.75rem)] md:pl-0 ${
                        isLeft ? 'md:mr-auto' : 'md:ml-auto'
                      }`}
                    >
                      <motion.article
                        custom={isLeft}
                        variants={cardVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.25, margin: '0px 0px -60px 0px' }}
                        whileHover={{ y: -5 }}
                        className={`glass-card group relative overflow-hidden rounded-[26px] p-6 transition-[border-color,box-shadow] duration-500 hover:border-emerald-400/25 hover:shadow-[0_32px_80px_-36px_rgba(0,0,0,0.95),0_0_50px_-24px_rgba(16,185,129,0.45)] sm:p-7 ${
                          item.editable ? 'border-dashed border-white/[0.1]' : ''
                        }`}
                      >
                        <div
                          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100"
                          aria-hidden="true"
                        />
                        <div
                          className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-emerald-500/[0.09] blur-3xl transition-colors duration-500 group-hover:bg-emerald-500/[0.16]"
                          aria-hidden="true"
                        />
                        <span
                          className="pointer-events-none absolute right-4 top-2 font-display text-[4.5rem] font-bold leading-none tracking-[-0.07em] text-white/[0.035]"
                          aria-hidden="true"
                        >
                          {item.index}
                        </span>

                        <div className="relative flex items-start justify-between gap-3">
                          <span className="icon-tile h-12 w-12 rounded-2xl text-emerald-300 transition-all duration-500 group-hover:border-emerald-400/35 group-hover:bg-emerald-400/10 group-hover:shadow-[0_0_28px_-8px_rgba(52,211,153,0.8)]">
                            <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                          </span>
                          <StatusPill item={item} />
                        </div>

                        <p className="mt-5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.22em] text-emerald-300/90">
                          {item.period}
                        </p>
                        <h3 className="mt-2.5 font-display text-[1.2rem] font-semibold leading-snug tracking-[-0.022em] text-heading sm:text-[1.32rem]">
                          {item.title}
                        </h3>

                        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span
                            className={`text-sm font-medium ${
                              item.editable ? 'text-slate-300' : 'text-slate-200'
                            }`}
                          >
                            {item.institution}
                          </span>
                          {item.school ? (
                            <>
                              <span className="text-slate-600" aria-hidden="true">
                                /
                              </span>
                              <span className="text-sm text-slate-400">{item.school}</span>
                            </>
                          ) : null}
                        </div>

                        {item.field ? (
                          <p className="mt-2 flex items-center gap-2 text-[13px] text-slate-400">
                            <span
                              className="h-1 w-1 shrink-0 rounded-full bg-emerald-400/80"
                              aria-hidden="true"
                            />
                            {item.field}
                          </p>
                        ) : null}

                        <p className="mt-4 text-sm leading-[1.75] text-slate-400">
                          {item.description}
                        </p>

                        {item.highlights.length > 0 ? (
                          <div className="mt-4 flex flex-wrap gap-2">
                            {item.highlights.map((highlight) => (
                              <span
                                key={highlight}
                                className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-slate-400"
                              >
                                {highlight}
                              </span>
                            ))}
                          </div>
                        ) : null}
                      </motion.article>
                    </div>

                    <div className="absolute left-[22px] top-8 z-10 -translate-x-1/2 md:left-1/2">
                      <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-emerald-400/45 bg-[#071012] shadow-[0_0_0_5px_rgba(7,11,14,0.96),0_0_24px_2px_rgba(16,185,129,0.35)]">
                        {index === 0 ? (
                          <span
                            className="absolute -inset-2 animate-ping rounded-full border border-emerald-400/25"
                            style={{ animationDuration: '3.4s' }}
                            aria-hidden="true"
                          />
                        ) : null}
                        <span className="absolute inset-[3px] rounded-full bg-emerald-400/10" aria-hidden="true" />
                        <span className="relative font-mono text-[9px] font-bold tracking-[0.02em] text-emerald-200">
                          {item.index}
                        </span>
                      </span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
