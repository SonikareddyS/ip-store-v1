import { Link } from 'react-router-dom';
import { cn } from '@/lib/cn';
import { brand, routes } from '@/config/siteConfig';

interface LogoProps {
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md';
  showTagline?: boolean;
  className?: string;
}

/**
 * Logo lockup from the copy deck: "IP Store" with the tagline in small caps
 * beneath it, in place of the placeholder "Static IP Infrastructure".
 */
export function Logo({ tone = 'dark', size = 'md', showTagline = true, className }: LogoProps) {
  return (
    <Link
      to={routes.home}
      className={cn('group inline-flex flex-col leading-none', className)}
      aria-label={`${brand.name} — ${brand.tagline}`}
    >
      <span
        className={cn(
          'font-semibold tracking-[-0.02em]',
          size === 'md' ? 'text-[20px]' : 'text-[17px]',
          tone === 'dark' ? 'text-ink' : 'text-white',
        )}
      >
        {brand.name}
      </span>
      {showTagline ? (
        <span
          className={cn(
            'mt-1 whitespace-nowrap font-semibold uppercase tracking-[0.12em]',
            size === 'md' ? 'text-[9.5px] sm:text-[10px]' : 'text-[8.5px]',
            tone === 'dark' ? 'text-green-700' : 'text-green-300',
          )}
        >
          {brand.tagline}
        </span>
      ) : null}
    </Link>
  );
}
