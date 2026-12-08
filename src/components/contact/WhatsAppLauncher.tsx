"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { X } from "lucide-react";
import { getGsap } from "@/lib/gsap";
import { OPEN_ENQUIRY } from "@/lib/events";
import { ease } from "@/config/motion";
import { EnquiryForm } from "./EnquiryForm";
import { WhatsAppGlyph } from "./WhatsAppGlyph";

/**
 * Floating smoked-glass launcher → enquiry panel (native <dialog> for focus
 * management, Esc and inert background). Desktop: anchored panel bottom-right.
 * Mobile: bottom sheet. Hidden over the hero and while the contact section or
 * footer is on screen.
 */
export function WhatsAppLauncher() {
  const chipRef = useRef<HTMLButtonElement>(null);
  const dlgRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  // Visibility of the chip
  useEffect(() => {
    const { gsap, ScrollTrigger } = getGsap();
    const chip = chipRef.current!;
    gsap.set(chip, { autoAlpha: 0, y: 24 });
    let pastHero = false;
    let contactVisible = false;
    const update = () => {
      const show = pastHero && !contactVisible;
      gsap.to(chip, { autoAlpha: show ? 1 : 0, y: show ? 0 : 24, duration: 0.6, ease: ease.out, overwrite: true });
    };
    // Appears once the hero scene has finished (after its pin).
    const st = ScrollTrigger.create({
      trigger: "#story",
      start: "top 85%",
      end: "max",
      onToggle: (self) => {
        pastHero = self.isActive;
        update();
      },
    });
    // Hidden from the moment the contact section (which has the same form) or
    // the footer rises into the lower part of the screen, so it never sits on
    // top of the form fields or footer links. A threshold on the section
    // itself fails on phones, where the section is several screens tall.
    const zones = [document.getElementById("contact"), document.querySelector("footer")].filter(
      (el): el is HTMLElement => !!el,
    );
    const inView = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) inView.add(e.target);
          else inView.delete(e.target);
        }
        contactVisible = inView.size > 0;
        update();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    zones.forEach((z) => io.observe(z));
    return () => {
      st.kill();
      io.disconnect();
    };
  }, []);

  const show = () => {
    const dlg = dlgRef.current!;
    if (dlg.open) return;
    dlg.showModal();
    setOpen(true);
    // Panel may still be visibility:hidden mid-animation, so focus explicitly.
    const focusClose = () => closeRef.current?.focus();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return focusClose();
    const { gsap } = getGsap();
    const mobile = window.innerWidth < 640;
    gsap.fromTo(
      panelRef.current,
      mobile ? { yPercent: 100 } : { y: 40, autoAlpha: 0, scale: 0.96, transformOrigin: "100% 100%" },
      mobile
        ? { yPercent: 0, duration: 0.7, ease: ease.out, onStart: focusClose }
        : { y: 0, autoAlpha: 1, scale: 1, duration: 0.7, ease: ease.out, onStart: focusClose },
    );
    gsap.fromTo(
      panelRef.current!.querySelectorAll("[data-stagger]"),
      { y: 16, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.8, ease: ease.out, stagger: 0.06, delay: 0.1 },
    );
  };

  const hide = () => {
    const dlg = dlgRef.current!;
    const done = () => {
      dlg.close();
      setOpen(false);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return done();
    const { gsap } = getGsap();
    const mobile = window.innerWidth < 640;
    gsap.to(panelRef.current, {
      ...(mobile ? { yPercent: 100 } : { y: 30, autoAlpha: 0, scale: 0.97 }),
      duration: 0.45,
      ease: ease.inOut,
      onComplete: done,
    });
  };

  const onOpenEvent = useEffectEvent(() => show());
  useEffect(() => {
    const onOpen = () => onOpenEvent();
    window.addEventListener(OPEN_ENQUIRY, onOpen);
    return () => window.removeEventListener(OPEN_ENQUIRY, onOpen);
  }, []);

  return (
    <>
      <button
        ref={chipRef}
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label="Open WhatsApp enquiry panel"
        className="glass invisible fixed right-gutter bottom-[max(1rem,env(safe-area-inset-bottom))] z-(--z-launcher) inline-flex min-h-13 items-center gap-3 rounded-pill py-2 pr-5 pl-2 text-ivory transition-[border-color] hover:border-champagne/60"
      >
        <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-cta shadow-cta">
          <WhatsAppGlyph size={18} />
          <span className="absolute -inset-1 rounded-full border border-burgundy/60 motion-safe:animate-[pulse-ring_2.8s_ease-out_infinite]" />
        </span>
        <span className="font-display-text text-label font-semibold">Enquire</span>
      </button>

      <dialog
        ref={dlgRef}
        aria-labelledby="enquiry-title"
        onCancel={(e) => {
          e.preventDefault();
          hide();
        }}
        onClick={(e) => {
          if (e.target === dlgRef.current) hide();
        }}
        className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-obsidian/60"
      >
        <div className="pointer-events-none flex h-full items-end justify-end sm:p-6">
          <div
            ref={panelRef}
            className="glass pointer-events-auto max-h-[92dvh] w-full overflow-y-auto rounded-t-panel p-6 sm:max-w-[30rem] sm:rounded-panel sm:p-8"
          >
            <div data-stagger className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">WhatsApp enquiry</p>
                <h2 id="enquiry-title" className="mt-2 font-display text-title font-black">
                  Start a conversation
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={hide}
                aria-label="Close enquiry panel"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line-strong text-ivory hover:border-champagne"
              >
                <X size={18} aria-hidden />
              </button>
            </div>
            <div data-stagger className="mt-6">
              <EnquiryForm compact />
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
