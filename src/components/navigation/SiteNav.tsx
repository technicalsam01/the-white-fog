"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { navigation, business } from "@/config/business";
import { getGsap } from "@/lib/gsap";
import { openEnquiry } from "@/lib/events";
import { ease } from "@/config/motion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { LogoMark } from "@/components/brand/LogoMark";

export function SiteNav() {
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  // The Enquire pill stays off the hero; it appears once the hero scene is done
  // (same point as the floating launcher).
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const { ScrollTrigger } = getGsap();
    const st = ScrollTrigger.create({
      trigger: "#story",
      start: "top 85%",
      end: "max",
      onToggle: (self) => setPastHero(self.isActive),
    });
    return () => st.kill();
  }, []);

  // Hide on scroll down, reveal on scroll up.
  useEffect(() => {
    const { gsap, ScrollTrigger } = getGsap();
    const header = headerRef.current!;
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const hide = self.direction === 1 && self.scroll() > window.innerHeight * 0.4;
        gsap.to(header, { yPercent: hide ? -140 : 0, duration: 0.6, ease: ease.out, overwrite: true });
      },
    });
    return () => st.kill();
  }, []);

  // Active section tracking.
  useEffect(() => {
    const els = navigation.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const openMenu = () => {
    const dlg = menuRef.current!;
    dlg.showModal();
    setMenuOpen(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const { gsap } = getGsap();
    gsap.fromTo(dlg, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.8, ease: ease.inOut });
    gsap.fromTo(
      dlg.querySelectorAll("[data-menu-item]"),
      { yPercent: 110 },
      { yPercent: 0, duration: 1, ease: ease.out, stagger: 0.06, delay: 0.25 },
    );
  };

  const closeMenu = (after?: () => void) => {
    const dlg = menuRef.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const done = () => {
      dlg.close();
      setMenuOpen(false);
      after?.();
    };
    if (reduce) return done();
    const { gsap } = getGsap();
    gsap.to(dlg, { clipPath: "inset(0 0 100% 0)", duration: 0.6, ease: ease.inOut, onComplete: done });
  };

  return (
    <>
      <a
        href="#main"
        className="fixed top-3 left-3 z-(--z-skip) -translate-y-24 rounded-pill bg-ivory px-5 py-3 text-small font-semibold text-obsidian focus:translate-y-0"
      >
        Skip to content
      </a>
      <header ref={headerRef} className="fixed inset-x-0 top-0 z-(--z-nav) px-gutter pt-4">
        <div className="flex items-center justify-between gap-4">
          <a
            href="#top"
            aria-label={`${business.name} — back to top`}
            className="group flex min-h-11 items-center gap-3 rounded-pill pr-2"
          >
            <LogoMark className="h-10 w-auto shrink-0" strokeWidth={2} />
            <span className="flex flex-col leading-none">
              <span className="font-serif text-[0.95rem] leading-none text-champagne italic">the</span>
              <span className="font-display text-[1.35rem] leading-[0.86] font-black tracking-[0.06em] whitespace-nowrap text-ivory">WHITE FOG</span>
            </span>
          </a>

          <nav aria-label="Sections" className="glass hidden rounded-pill p-1.5 lg:block">
            <ul className="flex items-center gap-1">
              {navigation.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? "true" : undefined}
                      className={`relative inline-flex min-h-10 items-center rounded-pill px-4 font-display-text text-label font-semibold transition-colors duration-(--duration-micro) ${
                        isActive ? "bg-ivory/10 text-ivory" : "text-fg-muted hover:text-ivory"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            {/* Phones already have the floating Enquire button and the menu's own,
                and the header has no room for a third. */}
            <div
              inert={!pastHero}
              className={`transition-[opacity,visibility] duration-(--duration-base) max-sm:hidden ${pastHero ? "visible opacity-100" : "invisible opacity-0"}`}
            >
              <MagneticButton onClick={openEnquiry} aria-label="Open WhatsApp enquiry panel">
                Enquire
              </MagneticButton>
            </div>
            <button
              type="button"
              onClick={openMenu}
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              aria-label="Open menu"
              className="glass inline-flex h-12 w-12 items-center justify-center rounded-pill text-ivory lg:hidden"
            >
              <Menu size={20} aria-hidden />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={menuRef}
        aria-label="Site menu"
        onCancel={(e) => {
          e.preventDefault();
          closeMenu();
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-obsidian p-0"
      >
        <div className="flex h-full flex-col overflow-y-auto px-gutter pt-4 pb-10 short-land:pb-4">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-3" aria-hidden>
              <LogoMark className="h-10 w-auto shrink-0" strokeWidth={2} />
              <span className="flex flex-col leading-none">
                <span className="font-serif text-[0.95rem] leading-none text-champagne italic">the</span>
                <span className="font-display text-[1.35rem] leading-[0.86] font-black tracking-[0.06em] whitespace-nowrap text-ivory">WHITE FOG</span>
              </span>
            </span>
            <button
              type="button"
              onClick={() => closeMenu()}
              aria-label="Close menu"
              className="glass inline-flex h-12 w-12 items-center justify-center rounded-pill"
            >
              <X size={20} aria-hidden />
            </button>
          </div>
          <nav aria-label="Menu" className="mt-auto">
            <ul className="flex flex-col gap-1">
              {navigation.map((item, i) => (
                <li key={item.id} className="overflow-clip">
                  <a
                    data-menu-item
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      closeMenu(() => document.getElementById(item.id)?.scrollIntoView());
                    }}
                    className="flex items-baseline gap-4 py-1 font-display text-[clamp(3rem,15vw,5.5rem)] leading-[0.95] font-black text-ivory short-land:text-[min(11svh,3rem)]"
                  >
                    <span className="eyebrow text-fg-subtle">0{i + 1}</span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <MagneticButton
            className="mt-10 w-full short-land:mt-5"
            onClick={() => closeMenu(openEnquiry)}
            aria-label="Open WhatsApp enquiry panel"
          >
            Enquire on WhatsApp
          </MagneticButton>
        </div>
      </dialog>
    </>
  );
}
