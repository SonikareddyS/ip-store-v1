import { useState } from 'react';
import { cn } from '@/lib/cn';
import { CopyButton } from '@/components/ui/CopyButton';

interface CodeBlockProps {
  code: string;
  label?: string;
  copyLabel?: string;
  copiedLabel?: string;
  onCopied?: () => void;
  className?: string;
  tone?: 'dark' | 'light';
}

/** Code sample with copy-to-clipboard, used by the developer tab and guides. */
export function CodeBlock({
  code,
  label,
  copyLabel = 'Copy',
  copiedLabel = 'Copied',
  onCopied,
  className,
  tone = 'dark',
}: CodeBlockProps) {
  return (
    <div
      className={cn(
        'min-w-0 max-w-full overflow-hidden rounded-xl border',
        tone === 'dark' ? 'border-white/15 bg-navy' : 'border-line bg-white',
        className,
      )}
    >
      <div
        className={cn(
          'flex items-center justify-between gap-3 border-b px-4 py-2.5',
          tone === 'dark' ? 'border-white/15' : 'border-line',
        )}
      >
        <div className="flex items-center gap-2">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className={cn('h-2 w-2 rounded-full', tone === 'dark' ? 'bg-white/30' : 'bg-ink/20')} />
            <span className={cn('h-2 w-2 rounded-full', tone === 'dark' ? 'bg-white/30' : 'bg-ink/20')} />
            <span className={cn('h-2 w-2 rounded-full', tone === 'dark' ? 'bg-white/30' : 'bg-ink/20')} />
          </span>
          {label ? (
            <span
              className={cn(
                'text-[12px] font-medium uppercase tracking-[0.08em]',
                tone === 'dark' ? 'text-white/75' : 'text-muted',
              )}
            >
              {label}
            </span>
          ) : null}
        </div>
        <CopyButton
          value={code}
          label={copyLabel}
          copiedLabel={copiedLabel}
          onCopied={onCopied}
          className={tone === 'dark' ? 'border-white/20 bg-white/10 text-white/90 hover:bg-white/15 hover:text-white' : undefined}
        />
      </div>
        <pre
        className={cn(
          'max-w-full overflow-x-auto px-4 py-4 text-sm leading-[1.7]',
          tone === 'dark' ? 'text-white/95' : 'text-slate-900',
        )}
      >
        <code className="font-mono">{code}</code>
      </pre>
    </div>
  );
}

interface DeveloperTabProps {
  label: string;
  caption: string;
  code: string;
  copyLabel: string;
  copiedLabel: string;
}

/** Collapsible panel for the Python snippet — collapsed by default. */
export function DeveloperTab({ label, caption, code, copyLabel, copiedLabel }: DeveloperTabProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-8 overflow-hidden rounded-xl border border-line bg-white shadow-card transition-shadow duration-200 ease-smooth hover:border-ink/20">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-200 ease-smooth hover:bg-paper/60"
      >
        <span className="flex flex-wrap items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-md bg-ink/5 text-ink-700">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="m5.5 4.5-3 3.5 3 3.5M10.5 4.5l3 3.5-3 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="text-[15.5px] font-medium text-ink">{label}</span>
          <span className="rounded-full border border-line bg-paper px-2.5 py-0.5 text-sm font-medium text-slate-600">
            {caption}
          </span>
        </span>
        <span
          aria-hidden="true"
          className={cn('text-muted transition-transform duration-200 ease-smooth', open && 'rotate-180')}
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
            <path d="m3.5 6 4.5 4.5L12.5 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>
      <div data-open={open} aria-hidden={!open} className="accordion-panel">
        <div>
          <div className={cn('border-t border-line p-4', !open && 'invisible')}>
            <CodeBlock
              code={code}
              label="python"
              copyLabel={copyLabel}
              copiedLabel={copiedLabel}
              tone="light"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
