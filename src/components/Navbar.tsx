import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useScroll, useSpring, type Variants } from 'framer-motion';
import { ArrowUpRight, Mail, Menu, X } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { useActiveSection } from '../hooks/useActiveSection';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { useScrolled } from '../hooks/useScrolled';
import { Logo } from './ui/Logo';
import { SocialLinks } from './ui/SocialLinks';

const NAV_IDS = portfolio.nav.map((item) => item.id);
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const drawerList: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.055, delayChildren: 0.12 } },
};

const drawerItem: Variants = {
  hidden: { opacity: 0, x: 22 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: EASE } },
};

export function Navbar() {
  const { profile, nav, socials } = portfolio;
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(18);
  const activeSection = useActiveSection(NAV_IDS);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 150, damping: 30, restDelta: 0.001 });
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 140);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        return;
      }

      if (event.key !== 'Tab' || !panelRef.current) {
        return;
      }

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      const fallback = menuButtonRef.current ?? previousFocus;
      fallback?.focus({ preventScroll: true });
    };
  }, [open]);

  const drawer = (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="mobile-navigation-root"
          className="fixed inset-0 z-[90] lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.22, delay: 0.14 } }}
          transition={{ duration: 0.25 }}
        >
          <button
            type="button"
            aria-label="Close navigation menu"
            tabIndex={-1}
            onClick={() => setOpen(false)}
            className="absolute inset-0 h-full w-full cursor-default bg-ink-950/75 backdrop-blur-md"
          />

          <motion.div
            ref={panelRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="absolute right-0 top-0 flex h-[100dvh] w-[min(89vw,390px)] flex-col overflow-hidden border-l border-white/[0.08] bg-[#060D0F]/95 shadow-[-30px_0_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%', transition: { duration: 0.32, ease: [0.4, 0, 1, 1] } }}
            transition={{ type: 'spring', stiffness: 330, damping: 36, mass: 0.9 }}
          >
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_40%_at_100%_0%,rgba(16,185,129,0.16),transparent_65%),radial-gradient(ellipse_70%_40%_at_0%_100%,rgba(34,211,238,0.08),transparent_70%)]"
              aria-hidden="true"
            />
            <div
              className="grid-lines pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,#000,transparent_72%)]"
              aria-hidden="true"
            />

            <div className="relative flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
              <Logo showSubtitle={false} onClick={() => setOpen(false)} />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition-all duration-300 hover:border-emerald-400/40 hover:bg-emerald-400/10 hover:text-emerald-200"
              >
                <X className="h-[18px] w-[18px]" />
              </button>
            </div>

            <div className="relative flex-1 overflow-y-auto px-5 py-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                <span className="font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-emerald-100/90">
                  {profile.availability}
                </span>
              </div>

              <motion.nav
                aria-label="Mobile"
                className="mt-6"
                variants={drawerList}
                initial="hidden"
                animate="visible"
              >
                {nav.map((item, index) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.div key={item.id} variants={drawerItem}>
                      <a
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={isActive ? 'location' : undefined}
                        className="group flex items-center justify-between border-b border-white/[0.065] py-3.5"
                      >
                        <span className="flex items-center gap-3.5">
                          <span
                            className={`font-mono text-[10px] font-medium tracking-[0.14em] ${
                              isActive ? 'text-emerald-300' : 'text-slate-600'
                            }`}
                          >
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span
                            className={`font-display text-[1.55rem] font-semibold leading-none tracking-[-0.025em] transition-colors duration-300 ${
                              isActive ? 'text-emerald-200' : 'text-heading group-hover:text-emerald-200'
                            }`}
                          >
                            {item.label}
                          </span>
                        </span>
                        <span
                          className={`grid h-8 w-8 place-items-center rounded-full border transition-all duration-300 ${
                            isActive
                              ? 'border-emerald-400/35 bg-emerald-400/10 text-emerald-300'
                              : 'border-white/[0.07] text-slate-500 group-hover:border-emerald-400/30 group-hover:text-emerald-300'
                          }`}
                        >
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </span>
                      </a>
                    </motion.div>
                  );
                })}
              </motion.nav>
            </div>

            <div className="relative border-t border-white/[0.07] bg-ink-950/40 px-5 py-5">
              <a
                href={`mailto:${profile.email}`}
                className="group flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.03] px-4 py-3 transition-colors duration-300 hover:border-emerald-400/30 hover:bg-emerald-400/[0.06]"
              >
                <span className="icon-tile h-9 w-9 text-emerald-300">
                  <Mail className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-slate-500">
                    {profile.availability}
                  </span>
                  <span className="mt-0.5 block truncate text-sm font-medium text-slate-200 group-hover:text-emerald-200">
                    {profile.email}
                  </span>
                </span>
              </a>
              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-slate-500">
                  {profile.location}
                </span>
                <SocialLinks links={socials} itemClassName="!h-9 !w-9" />
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/[0.06] bg-ink-900/80 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.95)] backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <motion.div
          className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 shadow-[0_0_16px_rgba(52,211,153,0.6)]"
          style={{ scaleX: progress }}
          aria-hidden="true"
        />

        <div
          className={`container-wide flex items-center justify-between gap-3 transition-all duration-500 ${
            scrolled ? 'h-[68px]' : 'h-[78px]'
          }`}
        >
          <Logo showSubtitle={false} />

          <nav
            aria-label="Primary"
            className="hidden items-center gap-0.5 rounded-full border border-white/[0.07] bg-ink-900/45 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-xl lg:flex"
          >
            {nav.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative rounded-full px-3.5 py-2 font-sans text-[13px] font-medium transition-colors duration-300 xl:px-4 ${
                    isActive ? 'text-heading' : 'text-slate-400 hover:text-heading'
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full border border-emerald-400/25 bg-emerald-400/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_8px_24px_-16px_rgba(52,211,153,0.9)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                  {isActive ? (
                    <span
                      className="absolute -bottom-[2px] left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-emerald-300 shadow-[0_0_8px_2px_rgba(52,211,153,0.65)]"
                      aria-hidden="true"
                    />
                  ) : null}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <div className="hidden items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.055] px-3.5 py-2 xl:inline-flex">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_2px_rgba(52,211,153,0.7)]" />
              </span>
              <span className="whitespace-nowrap font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-emerald-100/90">
                {profile.availability}
              </span>
            </div>

            <a
              href="#contact"
              className="group hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-400 px-4 py-2.5 font-display text-[13px] font-semibold text-ink-950 shadow-[0_10px_28px_-10px_rgba(16,185,129,0.8),inset_0_1px_0_rgba(255,255,255,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-10px_rgba(16,185,129,0.95),inset_0_1px_0_rgba(255,255,255,0.4)] sm:inline-flex"
            >
              Contact
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.035] text-heading transition-all duration-300 hover:border-emerald-400/40 hover:bg-emerald-400/10 hover:text-emerald-200 lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {typeof document !== 'undefined' ? createPortal(drawer, document.body) : null}
    </>
  );
}
