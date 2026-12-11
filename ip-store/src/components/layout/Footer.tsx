import { brand, footer } from '@/config/siteConfig';
import { Logo } from '@/components/layout/Logo';
import { SmartLink } from '@/components/ui/SmartLink';

/** Section 13 of the copy deck. */
export function Footer() {
  return (
    <footer className="surface-dark bg-fintech-grid-dark relative overflow-hidden border-t border-white/10 text-slate-300">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"
      />
      <div className="shell relative pb-20 pt-14 sm:pt-16 md:pb-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_repeat(4,minmax(0,1fr))]">
          <div className="min-w-0 max-w-sm">
            <Logo tone="light" showTagline />
            <p className="mt-5 text-[15px] leading-relaxed text-slate-300">{brand.brandLine}</p>
            <p className="mt-3 text-xs font-medium text-emerald-300/90">
              Dedicated Static IP Proxy Infrastructure · Mumbai, India
            </p>
          </div>

          {footer.groups.map((group) => {
            const isLegal = group.title === 'Legal';
            const isCompany = group.title === 'Company';
            return (
              <div key={group.title}>
                <h3 className="font-display text-[12px] font-semibold uppercase tracking-[0.08em] text-slate-300">
                  {group.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item.label}>
                      <SmartLink
                        to={item.to}
                        pending={item.pending}
                        title={isLegal || isCompany ? '' : undefined}
                        className={
                          isLegal
                            ? 'inline-block cursor-default select-none text-[14.5px] font-normal text-slate-300'
                            : isCompany
                              ? item.pending
                                ? 'inline-block cursor-default text-[14.5px] font-medium text-white'
                                : 'inline-block text-[14.5px] font-medium text-white transition-colors duration-200 ease-smooth hover:text-emerald-300'
                              : item.pending
                                ? 'inline-block text-[14.5px] text-slate-300'
                                : 'inline-block text-[14.5px] text-slate-200 transition-colors duration-200 ease-smooth hover:text-emerald-300'
                        }
                      >
                        {item.label}
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-12 border-t border-white/10 pt-6">
          <p className="small break-anywhere text-slate-400">{footer.legalLine}</p>
          <p className="mt-3 max-w-4xl footnote text-slate-400">{footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
