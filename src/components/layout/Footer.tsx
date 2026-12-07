import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { business, navigation } from "@/config/business";
import { complianceNotice } from "@/config/compliance";
import { LogoMark } from "@/components/brand/LogoMark";

export function Footer() {
  return (
    <footer className="@container relative overflow-clip px-gutter pt-section pb-10" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">
        Site footer
      </h2>
      <p
        aria-hidden
        className="pointer-events-none font-display text-[min(24rem,calc(100cqw/3.66))] leading-[0.78] font-black whitespace-nowrap text-outline select-none"
      >
        White fog
      </p>

      <div className="mt-16 grid gap-12 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="flex items-center gap-4 self-start">
          <LogoMark className="h-14 w-auto shrink-0" strokeWidth={1.8} />
          <p className="flex flex-col leading-none whitespace-nowrap">
            <span className="font-serif text-body leading-none text-champagne italic">the</span>
            <span className="font-display text-title leading-[0.86] font-black tracking-[0.06em] text-ivory">WHITE FOG</span>
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow">Navigate</p>
          <ul className="mt-4 grid gap-1">
            {navigation.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="inline-flex min-h-10 items-center text-small text-fg-muted hover:text-ivory">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="eyebrow">Store</p>
          <address className="mt-4 text-small text-fg-muted not-italic">
            {business.address ?? `${business.city}, ${business.region}, ${business.country}`}
          </address>
          {business.instagramUrl && (
            <a
              href={business.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-10 items-center gap-1 text-small text-fg-muted hover:text-ivory"
            >
              Instagram <ArrowUpRight size={14} aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>
        <div>
          <p className="eyebrow">Legal</p>
          <ul className="mt-4 grid gap-1">
            <li>
              <Link href="/privacy" className="inline-flex min-h-10 items-center text-small text-fg-muted hover:text-ivory">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="inline-flex min-h-10 items-center text-small text-fg-muted hover:text-ivory">
                Terms of use
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-label text-fg-subtle lg:flex-row lg:justify-between">
        <p className="max-w-[80ch] leading-relaxed">{complianceNotice}</p>
        <p className="shrink-0">
          © {business.copyrightYear} {business.legalName ?? business.name}
        </p>
      </div>
    </footer>
  );
}
