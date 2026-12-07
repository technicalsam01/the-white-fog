import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { business } from "@/config/business";

export const metadata: Metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy">
      <h2>What this site collects</h2>
      <p>
        This website does not use analytics or advertising cookies and does not store the contents of the enquiry
        form. When you choose “Continue on WhatsApp”, the message you typed is passed to WhatsApp, which is operated
        by WhatsApp LLC under its own privacy policy.
      </p>
      <h2>Contact</h2>
      <p>
        {/* TODO(legal): data controller details, grievance officer (if applicable), retention, rights under the DPDP Act 2023. */}
        Data controller details for {business.name} will be published here.
      </p>
    </LegalPage>
  );
}
