import { RevealText } from "@/components/animations/RevealText";
import { EnquiryForm } from "@/components/contact/EnquiryForm";

export function Contact() {
  return (
    <div className="grid gap-14 px-gutter py-section lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="eyebrow">07 — Contact</p>
        <RevealText as="h2" mode="chars" id="contact-title" className="mt-5 font-display text-display font-black">
          Enquire
        </RevealText>
        <p className="mt-8 max-w-[34ch] font-serif text-lead text-fg-muted italic">
          Looking for a hookah, a replacement part or an accessory? Write your message here and send it to us on WhatsApp.
        </p>
      </div>
      <div className="relative lg:col-span-7">
        {/* Ambient maroon light behind the glass */}
        <div
          aria-hidden
          className="absolute -inset-10 -z-10 rounded-full opacity-80 blur-3xl"
          style={{ background: "radial-gradient(50% 50% at 60% 50%, rgb(118 30 50 / 0.45), transparent 70%)" }}
        />
        <div className="glass relative overflow-hidden rounded-panel p-6 sm:p-10">
          {/* specular highlight */}
          <div
            aria-hidden
            className="pointer-events-none absolute -top-1/2 -left-1/4 h-full w-[150%] rotate-[-8deg] opacity-60"
            style={{ background: "linear-gradient(180deg, rgb(241 234 228 / 0.07), transparent 40%)" }}
          />
          <div className="relative">
            <EnquiryForm />
          </div>
        </div>
      </div>
    </div>
  );
}
