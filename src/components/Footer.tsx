import { motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { Logo } from './ui/Logo';
import { SocialLinks } from './ui/SocialLinks';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Footer() {
  const { profile, nav, socials } = portfolio;
  const { footer } = portfolio.sections;
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] bg-[#050A0C]/85">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-[6%] top-[-40%] h-[420px] w-[520px] rounded-full bg-emerald-500/[0.07] blur-[130px]" />
        <div className="absolute -right-[8%] bottom-[-50%] h-[420px] w-[480px] rounded-full bg-cyan-500/[0.055] blur-[130px]" />
        <div className="grid-lines absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,#000,transparent_78%)]" />
      </div>

      <div className="container-wide relative pb-8 pt-16 sm:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="grid gap-12 lg:grid-cols-[1.3fr_0.65fr_1.05fr] lg:gap-10"
        >
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-[1.85] text-slate-400">
              {footer.tagline}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.055] px-3 py-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-emerald-100/90">
                {profile.availability}
              </span>
            </div>

            <p className="mt-8 font-mono text-[9px] font-semibold uppercase tracking-[0.24em] text-slate-500">
              {footer.socialLabel}
            </p>
            <SocialLinks links={socials} className="mt-3.5" />
          </div>

          <nav aria-label="Footer">
            <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.24em] text-emerald-300/80">
              {footer.quickLinksLabel}
            </p>
            <ul className="mt-5 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-1">
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-2 py-1 text-sm text-slate-400 transition-colors duration-300 hover:text-emerald-200"
                  >
                    <span
                      className="h-px w-0 bg-emerald-400 transition-all duration-300 group-hover:w-4"
                      aria-hidden="true"
                    />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.24em] text-cyan-300/80">
              {footer.contactLabel}
            </p>
            <div className="mt-5 space-y-3">
              <a
                href={`mailto:${profile.email}`}
                className="group flex items-center gap-3.5 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3.5 transition-all duration-300 hover:border-emerald-400/30 hover:bg-emerald-400/[0.045]"
              >
                <span className="icon-tile h-10 w-10 text-emerald-300 transition-all duration-300 group-hover:border-emerald-400/35 group-hover:bg-emerald-400/10">
                  <Mail className="h-[18px] w-[18px]" strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-[8px] font-medium uppercase tracking-[0.2em] text-slate-500">
                    Email
                  </span>
                  <span className="mt-0.5 block truncate text-[13px] font-medium text-slate-200 group-hover:text-emerald-100">
                    {profile.email}
                  </span>
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-slate-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-300"
                  aria-hidden="true"
                />
              </a>

              <div className="flex items-center gap-3.5 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3.5">
                <span className="icon-tile h-10 w-10 text-cyan-300">
                  <MapPin className="h-[18px] w-[18px]" strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-mono text-[8px] font-medium uppercase tracking-[0.2em] text-slate-500">
                    {profile.portfolioLabel}
                  </span>
                  <span className="mt-0.5 block text-[13px] font-medium text-slate-200">
                    {profile.location}
                  </span>
                </span>
              </div>
            </div>

            <a
              href="#contact"
              className="group mt-4 inline-flex items-center gap-2 font-mono text-[9.5px] font-semibold uppercase tracking-[0.18em] text-emerald-300 transition-colors duration-300 hover:text-emerald-200"
            >
              Start a conversation
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </motion.div>

        <div className="hairline mt-14 opacity-70" aria-hidden="true" />

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2 text-[12px] text-slate-500 sm:flex-row sm:items-center sm:gap-4">
            <p>
              © {year} {footer.copyrightName}. All rights reserved.
            </p>
            <span className="hidden h-3 w-px bg-white/10 sm:block" aria-hidden="true" />
            <p>{footer.credit}</p>
          </div>

          <a
            href="#home"
            aria-label="Back to top"
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-2 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-400 transition-all duration-300 hover:border-emerald-400/35 hover:bg-emerald-400/[0.07] hover:text-emerald-200"
          >
            Back to top
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
