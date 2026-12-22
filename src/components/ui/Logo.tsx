import { useId } from 'react';
import { portfolio } from '../../data/portfolio';

interface LogoProps {
  className?: string;
  showSubtitle?: boolean;
  onClick?: () => void;
}

export function Logo({ className = '', showSubtitle = true, onClick }: LogoProps) {
  const gradientId = useId();
  const { firstName, lastName, title, name } = portfolio.profile;
  const brandFirstName = firstName.split(' ')[0];

  return (
    <a
      href="#home"
      onClick={onClick}
      aria-label={`${name} — back to top`}
      className={`group inline-flex items-center gap-3 rounded-xl ${className}`}
    >
      <span className="relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-[13px] border border-emerald-400/25 bg-[radial-gradient(circle_at_30%_18%,rgba(52,211,153,0.28),rgba(8,17,19,0.92))] shadow-[0_0_26px_-8px_rgba(16,185,129,0.65)] transition-all duration-300 group-hover:border-emerald-400/55 group-hover:shadow-[0_0_30px_-6px_rgba(16,185,129,0.8)]">
        <span
          className="absolute inset-x-1 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/70 to-transparent"
          aria-hidden="true"
        />
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={gradientId} x1="6" y1="8" x2="31" y2="29" gradientUnits="userSpaceOnUse">
              <stop stopColor="#34D399" />
              <stop offset="1" stopColor="#22D3EE" />
            </linearGradient>
          </defs>
          <path
            d="M12.5 10.75 5.75 18l6.75 7.25"
            stroke={`url(#${gradientId})`}
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M23.5 10.75 30.25 18 23.5 25.25"
            stroke={`url(#${gradientId})`}
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20.2 10.2 15.8 25.8"
            stroke="#5EEAD4"
            strokeWidth="2.1"
            strokeLinecap="round"
            opacity="0.9"
          />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-bold tracking-[0.12em] text-heading sm:text-base">
          {brandFirstName}
          <span className="text-emerald-400">.</span>
          {lastName}
        </span>
        {showSubtitle ? (
          <span className="mt-1.5 hidden font-mono text-[8.5px] font-medium uppercase tracking-[0.26em] text-slate-500 sm:block">
            {title}
          </span>
        ) : null}
      </span>
    </a>
  );
}
