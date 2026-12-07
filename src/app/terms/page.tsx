import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { complianceNotice } from "@/config/legal";

export const metadata: Metadata = { title: "Terms of use" };

export default function TermsPage() {
  return (
    <LegalPage title="Terms of use">
      <h2>Purpose of this website</h2>
      <p>{complianceNotice}</p>
      <h2>No online sales</h2>
      <p>No products can be ordered or purchased through this website or through WhatsApp enquiries started from it.</p>
      {/* TODO(legal): full terms, governing law, liability, IP. */}
    </LegalPage>
  );
}
