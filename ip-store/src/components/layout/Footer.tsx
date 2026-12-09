import { brand, footer } from '@/config/siteConfig';
import { Logo } from '@/components/layout/Logo';
import { SmartLink } from '@/components/ui/SmartLink';

/** Section 13 of the copy deck. */
export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="shell py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(4,minmax(0,1fr))]">
          <div className="min-w-0 max-w-sm">
            <Logo tone="dark" showTagline />
            <p className="mt-5 body-sm">{brand.brandLine}</p>
            <p className="mt-3 text-xs font-medium text-slate-500">
              Dedicated Static IP Proxy Infrastructure · Mumbai, India
            </p>
          </div>

          {footer.groups.map((group) => (
            <div key={group.title}>
              <h3 className="font-display text-[12px] font-semibold uppercase tracking-[0.08em] text-slate-500">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item.label}>
                    <SmartLink
                      to={item.to}
                      pending={item.pending}
                      className="text-[14.5px] text-slate-600 transition-colors duration-150 ease-smooth hover:text-ink"
                    >
                      {item.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-slate-200/80 pt-6">
          <p className="small break-anywhere">{footer.legalLine}</p>
          <p className="mt-3 max-w-4xl footnote">{footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
