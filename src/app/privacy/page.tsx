import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { business } from "@/config/business";

export const metadata: Metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy">
      <h2>What this site collects</h2>
      <p>
        {business.name} does not use analytics or advertising cookies, has no accounts or sign-in, and does not
        store the contents of the enquiry form. The only thing kept in your browser is a note, for this visit only,
        that you have already seen the opening animation.
      </p>
      <h2>WhatsApp enquiries</h2>
      <p>
        When you choose “Continue on WhatsApp”, the message you typed is handed to WhatsApp, which is operated by
        WhatsApp LLC under its own privacy policy. Nothing is sent to us until you send it there yourself.
      </p>
      <h2>The map</h2>
      <p>
        The map in the Visit section loads map tiles from OpenFreeMap. Like any website, their servers see your IP
        address when your browser requests the tiles. The map only loads as you scroll near it.
      </p>
      <h2>Fonts and images</h2>
      <p>Fonts and photographs are served from this website itself; no third-party font or image service is used.</p>
      <h2>Contact</h2>
      <p>
        {/* TODO(legal): data controller details, grievance officer (if applicable), retention, rights under the DPDP Act 2023. */}
        Questions about this policy can be sent to {business.name} in {business.city} through the contact options on our
        home page.
      </p>
    </LegalPage>
  );
}
