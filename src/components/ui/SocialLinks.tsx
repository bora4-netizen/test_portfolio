import type { SocialLink } from '../../data/portfolio';
import { BrandIcon } from './BrandIcon';

interface SocialLinksProps {
  links: SocialLink[];
  className?: string;
  itemClassName?: string;
}

export function SocialLinks({ links, className = '', itemClassName = '' }: SocialLinksProps) {
  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {links.map((social) => {
        const external = social.href.startsWith('http');

        return (
          <a
            key={social.id}
            href={social.href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
            aria-label={`${social.label} — ${social.handle}`}
            title={`${social.label}: ${social.handle}`}
            className={`group/social relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.035] text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/45 hover:bg-emerald-400/10 hover:text-emerald-300 hover:shadow-[0_12px_32px_-12px_rgba(16,185,129,0.8)] ${itemClassName}`}
          >
            <BrandIcon id={social.id} className="h-[18px] w-[18px]" />
          </a>
        );
      })}
    </div>
  );
}
