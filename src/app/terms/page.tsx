import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { complianceNotice } from "@/config/compliance";

export const metadata: Metadata = { title: "Terms of use" };

export default function TermsPage() {
  return (
    <LegalPage title="Terms of use">
      <h2>Purpose of this website</h2>
      <p>{complianceNotice}</p>
      <h2>No online sales</h2>
      <p>No products can be ordered or purchased through this website or through WhatsApp enquiries started from it.</p>
      <h2>Photography</h2>
      <p>
        The hookah photographs on this site are representative stock photos licensed from Unsplash and Pexels. They
        do not show our store or a specific product we stock.
      </p>
      <h2>Other websites</h2>
      <p>
        Links to WhatsApp and the map credits open services run by others, under their own terms.
      </p>
      {/* TODO(legal): full terms, governing law, liability, IP. */}
    </LegalPage>
  );
}
