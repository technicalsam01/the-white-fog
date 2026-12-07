import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main id="main" className="min-h-svh px-gutter py-16">
      <div className="mx-auto max-w-[68ch]">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 text-small text-fg-muted hover:text-ivory">
          <ArrowLeft size={16} aria-hidden /> Back to The White Fog
        </Link>
        <h1 className="mt-10 font-display text-headline font-black">{title}</h1>
        <p className="mt-6 rounded-card border border-champagne/40 bg-champagne/5 p-4 text-small text-champagne">
          Draft placeholder — this page must be written and approved by a qualified legal professional before launch.
        </p>
        <div className="mt-10 grid gap-6 text-body text-fg-muted [&_h2]:mt-6 [&_h2]:font-display-text [&_h2]:text-lead [&_h2]:font-bold [&_h2]:text-ivory">
          {children}
        </div>
      </div>
    </main>
  );
}
