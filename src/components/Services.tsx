import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { SectionHeading } from './ui/SectionHeading';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Services() {
  const { services } = portfolio.sections;

  return (
    <section id="services" className="section-shell">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute left-1/2 top-[12%] h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-emerald-500/[0.055] blur-[140px]" />
        <div className="absolute -right-[10%] bottom-[8%] h-[440px] w-[440px] rounded-full bg-cyan-500/[0.06] blur-[130px]" />
        <div className="absolute -left-[8%] bottom-[18%] h-[380px] w-[380px] rounded-full bg-teal-500/[0.05] blur-[120px]" />
      </div>

      <div className="container-wide relative">
        <SectionHeading
          label={services.label}
          title={services.title}
          subtitle={services.subtitle}
        />

        <div className="mt-12 space-y-6 md:mt-16 lg:space-y-8">
          {services.items.map((service, index) => {
            const Icon = service.icon;
            const isCyan = service.accent === 'cyan';
            const imageOnRight = index % 2 === 1;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 38 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16, margin: '0px 0px -70px 0px' }}
                transition={{ duration: 0.78, ease: EASE }}
                className="glass-card glow-frame group relative grid overflow-hidden rounded-[32px] transition-[border-color,box-shadow] duration-500 hover:border-emerald-400/25 hover:shadow-[0_42px_105px_-46px_rgba(0,0,0,0.98),0_0_68px_-30px_rgba(16,185,129,0.45)] lg:grid-cols-[1.04fr_0.96fr]"
              >
                <div
                  className={`relative aspect-[800/420] overflow-hidden border-b border-white/[0.07] lg:aspect-auto lg:min-h-[380px] ${
                    imageOnRight
                      ? 'lg:order-2 lg:border-b-0 lg:border-l'
                      : 'lg:border-b-0 lg:border-r'
                  }`}
                  style={{
                    background: isCyan
                      ? 'radial-gradient(ellipse 78% 72% at 50% 50%, rgba(17,50,64,0.55), rgba(5,14,21,0.96) 74%), #050E15'
                      : 'radial-gradient(ellipse 78% 72% at 50% 50%, rgba(16,48,44,0.6), rgba(6,16,18,0.96) 74%), #061012',
                  }}
                >
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    width={800}
                    height={420}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-contain object-center p-0 transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035] lg:px-2 lg:py-3"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(7,11,14,0.6)_0%,transparent_36%)] lg:bg-[linear-gradient(to_top,rgba(7,11,14,0.42)_0%,transparent_28%)]"
                    aria-hidden="true"
                  />
                  <div
                    className={`pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 ${
                      isCyan
                        ? 'bg-[radial-gradient(ellipse_60%_60%_at_78%_18%,rgba(34,211,238,0.15),transparent_68%)]'
                        : 'bg-[radial-gradient(ellipse_60%_60%_at_78%_18%,rgba(52,211,153,0.15),transparent_68%)]'
                    }`}
                    aria-hidden="true"
                  />

                  <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-ink-950/75 px-3 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-200 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.9)] backdrop-blur-md">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isCyan
                          ? 'bg-cyan-300 shadow-[0_0_8px_2px_rgba(34,211,238,0.6)]'
                          : 'bg-emerald-300 shadow-[0_0_8px_2px_rgba(52,211,153,0.6)]'
                      }`}
                      aria-hidden="true"
                    />
                    Service {service.index}
                  </span>

                  <span
                    className={`absolute bottom-5 right-5 hidden h-12 w-12 place-items-center rounded-2xl border bg-ink-950/70 shadow-[0_12px_30px_-14px_rgba(0,0,0,0.95)] backdrop-blur-md sm:grid ${
                      isCyan
                        ? 'border-cyan-400/30 text-cyan-300'
                        : 'border-emerald-400/30 text-emerald-300'
                    }`}
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.7} />
                  </span>
                </div>

                <div
                  className={`relative flex flex-col p-6 sm:p-8 lg:p-10 ${
                    imageOnRight ? 'lg:order-1' : ''
                  }`}
                >
                  <div
                    className={`pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full blur-[70px] transition-opacity duration-500 group-hover:opacity-100 ${
                      isCyan ? 'bg-cyan-500/[0.13]' : 'bg-emerald-500/[0.13]'
                    }`}
                    aria-hidden="true"
                  />

                  <div className="relative flex items-center gap-3">
                    <span
                      className={`icon-tile h-12 w-12 rounded-2xl ${
                        isCyan
                          ? 'border-cyan-400/25 bg-cyan-400/10 text-cyan-300 shadow-[0_0_30px_-10px_rgba(34,211,238,0.65)]'
                          : 'border-emerald-400/25 bg-emerald-400/10 text-emerald-300 shadow-[0_0_30px_-10px_rgba(52,211,153,0.65)]'
                      }`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <div>
                      <p
                        className={`font-mono text-[9px] font-semibold uppercase tracking-[0.22em] ${
                          isCyan ? 'text-cyan-300/85' : 'text-emerald-300/85'
                        }`}
                      >
                        Service {service.index}
                      </p>
                      <p className="mt-1 text-[12.5px] font-medium text-slate-400">
                        {service.tagline}
                      </p>
                    </div>
                  </div>

                  <h3 className="relative mt-6 font-display text-[1.65rem] font-semibold leading-[1.14] tracking-[-0.032em] text-heading sm:text-[1.9rem] lg:text-[2.05rem]">
                    {service.title}
                  </h3>

                  <p className="relative mt-4 text-sm leading-[1.82] text-slate-400 sm:text-[15px]">
                    {service.description}
                  </p>

                  <div className="relative mt-7">
                    <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                      {services.includesLabel}
                    </p>
                    <ul className="mt-4 grid gap-x-5 gap-y-3 sm:grid-cols-2">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2.5 text-[13px] leading-snug text-slate-300"
                        >
                          <span
                            className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border ${
                              isCyan
                                ? 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300'
                                : 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
                            }`}
                          >
                            <Check className="h-2.5 w-2.5" strokeWidth={2.6} aria-hidden="true" />
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative mt-auto pt-8">
                    <div className="hairline mb-6 opacity-60" aria-hidden="true" />
                    <a
                      href={service.ctaHref}
                      className={`group/cta inline-flex items-center gap-2 rounded-full px-5 py-3 font-display text-[13px] font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
                        isCyan
                          ? 'bg-gradient-to-r from-cyan-300 via-cyan-400 to-emerald-400 text-ink-950 shadow-[0_12px_30px_-12px_rgba(34,211,238,0.8),inset_0_1px_0_rgba(255,255,255,0.35)] hover:shadow-[0_16px_38px_-12px_rgba(34,211,238,0.9),inset_0_1px_0_rgba(255,255,255,0.4)]'
                          : 'bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-400 text-ink-950 shadow-[0_12px_30px_-12px_rgba(16,185,129,0.85),inset_0_1px_0_rgba(255,255,255,0.35)] hover:shadow-[0_16px_38px_-12px_rgba(16,185,129,0.95),inset_0_1px_0_rgba(255,255,255,0.4)]'
                      }`}
                    >
                      {service.ctaLabel}
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-1"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </a>
                    <a
                      href="#contact"
                      className="ml-4 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-slate-400 transition-colors duration-300 hover:text-emerald-200"
                    >
                      Start a conversation
                      <ArrowUpRight
                        className="h-3.5 w-3.5"
                        strokeWidth={1.9}
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
