import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/cn';
import { footer } from '@/config/siteConfig';

interface SmartLinkProps {
  to: string | null;
  children: ReactNode;
  className?: string;
  /** Copy for this destination is not in the copy deck yet. */
  pending?: boolean;
  title?: string;
  tabIndex?: number;
}

/**
 * One link primitive for config-driven navigation: routes, in-page anchors,
 * external URLs, and pages whose copy has not been written yet (rendered as
 * non-interactive text instead of a dead link).
 */
function renderContent(children: ReactNode): ReactNode {
  if (typeof children === 'string' && children.endsWith(' →')) {
    const label = children.slice(0, -2);
    return (
      <>
        <span>{label}</span>
        <span
          aria-hidden="true"
          className="inline-block transition-transform duration-200 ease-out group-hover/link:translate-x-1 group-hover:translate-x-1"
        >
          →
        </span>
      </>
    );
  }
  return children;
}

export function SmartLink({ to, children, className, pending, title, tabIndex }: SmartLinkProps) {
  if (!to || pending) {
    return (
      <span
        className={cn('cursor-default', className ?? 'text-subtle')}
        aria-disabled="true"
        title={title ?? footer.pendingNote}
      >
        {children}
      </span>
    );
  }

  const content = renderContent(children);
  const linkClass = cn('group/link', className);

  if (to.startsWith('#')) {
    return (
      <a href={to} className={linkClass} tabIndex={tabIndex}>
        {content}
      </a>
    );
  }

  if (to.startsWith('http')) {
    return (
      <a href={to} className={linkClass} tabIndex={tabIndex} target="_blank" rel="noreferrer noopener">
        {content}
      </a>
    );
  }

  if (to.includes('#')) {
    const [path, hash] = to.split('#');
    return (
      <Link to={`${path}#${hash}`} className={linkClass} tabIndex={tabIndex}>
        {content}
      </Link>
    );
  }

  return (
    <Link to={to} className={linkClass} tabIndex={tabIndex}>
      {content}
    </Link>
  );
}
