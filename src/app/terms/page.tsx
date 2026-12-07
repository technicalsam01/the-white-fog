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
        Photographs marked as mood references are licensed from Unsplash and credited beside each image. They set
        the mood of the site and do not show our store.
      </p>
      <h2>Other websites</h2>
      <p>
        Links to WhatsApp, the map credits and photographers’ pages open services run by others, under their own
        terms.
      </p>
      {/* TODO(legal): full terms, governing law, liability, IP. */}
    </LegalPage>
  );
}
