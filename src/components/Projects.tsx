import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Lock } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { BrandIcon } from './ui/BrandIcon';
import { SectionHeading } from './ui/SectionHeading';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const actionBase =
  'inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 font-display text-[12.5px] font-semibold leading-none transition-all duration-300';

export function Projects() {
  const { projects } = portfolio.sections;
  const projectCount = String(projects.items.length).padStart(2, '0');

  return (
    <section id="projects" className="section-shell">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-[10%] top-[8%] h-[460px] w-[460px] rounded-full bg-emerald-500/[0.07] blur-[130px]" />
        <div className="absolute -right-[8%] top-[42%] h-[480px] w-[480px] rounded-full bg-cyan-500/[0.06] blur-[140px]" />
        <div className="absolute bottom-[6%] left-[30%] h-[380px] w-[380px] rounded-full bg-teal-500/[0.05] blur-[120px]" />
      </div>

      <div className="container-wide relative">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            label={projects.label}
            title={projects.title}
            subtitle={projects.subtitle}
          />
          <div className="hidden shrink-0 items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] px-4 py-3 backdrop-blur-sm md:flex">
            <span className="grid h-9 w-9 place-items-center rounded-xl border border-emerald-400/25 bg-emerald-400/[0.08] font-mono text-[11px] font-bold text-emerald-300">
              {projectCount}
            </span>
            <span className="font-mono text-[9px] font-medium uppercase leading-relaxed tracking-[0.2em] text-slate-500">
              Selected
              <br />
              Projects
            </span>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2 lg:gap-7">
          {projects.items.map((project, index) => {
            const isCyan = index % 2 === 1;
            const hasLive = project.liveUrl.trim().length > 0;
            const hasCode = project.githubUrl.trim().length > 0;
            const accentText = isCyan ? 'text-cyan-300' : 'text-emerald-300';
            const accentBorder = isCyan ? 'border-cyan-400/25' : 'border-emerald-400/25';

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18, margin: '0px 0px -60px 0px' }}
                transition={{ duration: 0.72, delay: (index % 2) * 0.09, ease: EASE }}
                whileHover={{ y: -6 }}
                className="glass-card glow-frame group relative flex h-full flex-col overflow-hidden rounded-[30px] transition-[border-color,box-shadow] duration-500 hover:border-emerald-400/25 hover:shadow-[0_38px_95px_-42px_rgba(0,0,0,0.98),0_0_60px_-28px_rgba(16,185,129,0.5)]"
              >
                <div
                  className={`pointer-events-none absolute inset-x-12 top-0 z-10 h-px bg-gradient-to-r from-transparent ${
                    isCyan ? 'via-cyan-400/70' : 'via-emerald-400/70'
                  } to-transparent`}
                  aria-hidden="true"
                />

                <div className="relative aspect-[16/10] overflow-hidden border-b border-white/[0.07] bg-ink-950">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    width={800}
                    height={500}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(7,11,14,0.72)_0%,rgba(7,11,14,0.08)_42%,transparent_68%)]"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background: isCyan
                        ? 'radial-gradient(ellipse 70% 60% at 80% 10%, rgba(34,211,238,0.14), transparent 65%)'
                        : 'radial-gradient(ellipse 70% 60% at 80% 10%, rgba(52,211,153,0.14), transparent 65%)',
                    }}
                    aria-hidden="true"
                  />

                  <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-ink-950/75 px-3 py-1.5 font-mono text-[9px] font-semibold tracking-[0.18em] text-slate-200 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.9)] backdrop-blur-md">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isCyan
                          ? 'bg-cyan-300 shadow-[0_0_8px_2px_rgba(34,211,238,0.6)]'
                          : 'bg-emerald-300 shadow-[0_0_8px_2px_rgba(52,211,153,0.6)]'
                      }`}
                      aria-hidden="true"
                    />
                    {project.index}
                  </span>

                  <span
                    className={`absolute right-4 top-4 inline-flex items-center rounded-full border bg-ink-950/75 px-3 py-1.5 font-mono text-[8.5px] font-semibold uppercase tracking-[0.17em] shadow-[0_8px_24px_-12px_rgba(0,0,0,0.9)] backdrop-blur-md ${accentBorder} ${accentText}`}
                  >
                    {project.category}
                  </span>
                </div>

                <div className="relative flex flex-1 flex-col p-6 sm:p-7 lg:p-8">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                      Project {project.index}
                    </span>
                    <span
                      className="h-px flex-1 bg-gradient-to-r from-white/[0.12] to-transparent"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-3.5 font-display text-[1.45rem] font-semibold leading-[1.18] tracking-[-0.03em] text-heading transition-colors duration-300 group-hover:text-white sm:text-[1.6rem]">
                    {project.title}
                  </h3>

                  <p className="mt-3 max-w-[46ch] text-sm leading-[1.8] text-slate-400 sm:text-[15px]">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[9.5px] font-medium uppercase tracking-[0.1em] text-slate-300 transition-colors duration-300 group-hover:border-white/[0.14]"
                      >
                        <span
                          className={`h-1 w-1 rounded-full ${
                            isCyan ? 'bg-cyan-300/80' : 'bg-emerald-300/80'
                          }`}
                          aria-hidden="true"
                        />
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-7">
                    <div className="hairline opacity-60" aria-hidden="true" />
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      {hasLive ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${projects.liveLabel}: ${project.title} (opens in a new tab)`}
                          className={`${actionBase} group/live bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-400 text-ink-950 shadow-[0_10px_28px_-12px_rgba(16,185,129,0.85),inset_0_1px_0_rgba(255,255,255,0.35)] hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-12px_rgba(16,185,129,0.95),inset_0_1px_0_rgba(255,255,255,0.4)]`}
                        >
                          <ExternalLink className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                          {projects.liveLabel}
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform duration-300 group-hover/live:-translate-y-0.5 group-hover/live:translate-x-0.5"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                        </a>
                      ) : (
                        <button
                          type="button"
                          disabled
                          title={projects.comingSoonLabel}
                          aria-label={`${projects.liveLabel} — ${projects.comingSoonLabel}`}
                          className={`${actionBase} cursor-not-allowed border border-white/[0.07] bg-white/[0.025] text-slate-500`}
                        >
                          <Lock className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                          {projects.liveLabel}
                          <span className="rounded-full border border-white/[0.08] bg-white/[0.04] px-1.5 py-0.5 font-mono text-[8px] font-medium uppercase tracking-[0.12em] text-slate-500">
                            Soon
                          </span>
                        </button>
                      )}

                      {hasCode ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${projects.codeLabel}: ${project.title} (opens in a new tab)`}
                          className={`${actionBase} group/code border border-white/[0.12] bg-white/[0.035] text-slate-200 hover:-translate-y-0.5 hover:border-emerald-400/40 hover:bg-emerald-400/[0.08] hover:text-emerald-200`}
                        >
                          <BrandIcon id="github" className="h-3.5 w-3.5" />
                          {projects.codeLabel}
                          <ArrowUpRight
                            className="h-3.5 w-3.5 text-slate-500 transition-all duration-300 group-hover/code:-translate-y-0.5 group-hover/code:translate-x-0.5 group-hover/code:text-emerald-300"
                            aria-hidden="true"
                          />
                        </a>
                      ) : (
                        <button
                          type="button"
                          disabled
                          title={projects.comingSoonLabel}
                          aria-label={`${projects.codeLabel} — ${projects.comingSoonLabel}`}
                          className={`${actionBase} cursor-not-allowed border border-white/[0.07] bg-white/[0.025] text-slate-500`}
                        >
                          <BrandIcon id="github" className="h-3.5 w-3.5" />
                          {projects.codeLabel}
                          <span className="rounded-full border border-white/[0.08] bg-white/[0.04] px-1.5 py-0.5 font-mono text-[8px] font-medium uppercase tracking-[0.12em] text-slate-500">
                            Soon
                          </span>
                        </button>
                      )}
                    </div>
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
