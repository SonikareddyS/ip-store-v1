import { brand, footer } from '@/config/siteConfig';
import { Logo } from '@/components/layout/Logo';
import { SmartLink } from '@/components/ui/SmartLink';

/** Section 13 of the copy deck. */
export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="shell py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(4,minmax(0,1fr))]">
          <div className="min-w-0 max-w-sm">
            <Logo tone="dark" />
            <p className="mt-5 body-sm">{brand.brandLine}</p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-[#F8FAFC] px-3 py-1 text-xs font-medium text-slate-600">
              <span className="h-1.5 w-1.5 rounded-full bg-green-700" />
              Static IP Proxy Infrastructure
            </div>
          </div>

          {footer.groups.map((group) => (
            <div key={group.title}>
              <h3 className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-slate-600">
                {group.title}
              </h3>
              <ul className="mt-3.5 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item.label}>
                    <SmartLink
                      to={item.to}
                      pending={item.pending}
                      className="text-[15px] text-slate-700 transition-colors duration-200 ease-smooth hover:text-green-700"
                    >
                      {item.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-line pt-6">
          <p className="small break-anywhere">{footer.legalLine}</p>
          <p className="mt-3 max-w-4xl footnote">{footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
