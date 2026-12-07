/**
 * LEGAL APPROVAL GATES
 *
 * Every potentially regulated piece of content is OFF until a qualified legal
 * reviewer has approved the exact content AND the business model under
 * applicable Indian law (COTPA 2003, Rajasthan hookah-bar restrictions,
 * PECA 2019, NDPS Act) and platform policies.
 *
 * To enable a gate, record who approved it, when, and the exact scope.
 * An 18+ popup does NOT make restricted advertising or sales lawful.
 */

export type LegalGate = {
  approved: boolean;
  /** Name / firm of the reviewer. */
  approvedBy: string | null;
  /** ISO date of approval. */
  approvedOn: string | null;
  /** Exact content the approval covers. */
  scope: string;
};

export const legalGates = {
  /**
   * Branded product 3D visualization in the Signature section.
   * When false, an abstract, non-product brand sculpture is rendered.
   */
  productVisualization: {
    approved: false,
    approvedBy: null,
    approvedOn: null,
    scope: "Product exploded-view render (legal-review/exploded-view) or branded product GLB in the signature section.",
  },
  /**
   * Product photography (legal-review/photography) in the gallery.
   * When false, only non-product mood photography is shown.
   */
  productImagery: {
    approved: false,
    approvedBy: null,
    approvedOn: null,
    scope: "Product photographs (legal-review/photography) in the gallery section.",
  },
  /**
   * Naming the retail product category in public marketing copy.
   * When false, all copy stays at brand / store level.
   */
  categoryMentions: {
    approved: false,
    approvedBy: null,
    approvedOn: null,
    scope: "Product-category wording in hero, story and metadata copy.",
  },
} satisfies Record<string, LegalGate>;

/** Copy shown wherever enquiries are possible. Do not weaken without legal review. */
export const complianceNotice =
  "This website and our WhatsApp line are for general enquiries and legally permitted non-tobacco merchandise only. We do not advertise, sell or take orders for tobacco, nicotine, e-cigarette or any other restricted product online.";

export function isGateOpen(gate: LegalGate): boolean {
  return gate.approved && Boolean(gate.approvedBy) && Boolean(gate.approvedOn);
}

/**
 * Local review mode so the client and their lawyer can SEE gated content
 * before deciding. Only ever true in `next dev` with NEXT_PUBLIC_LEGAL_PREVIEW=1;
 * production builds always evaluate this to false, whatever the env says.
 */
export const legalPreview =
  process.env.NODE_ENV !== "production" && process.env.NEXT_PUBLIC_LEGAL_PREVIEW === "1";

/** Gate open, or local legal-review preview. */
export function canRender(gate: LegalGate): boolean {
  return isGateOpen(gate) || legalPreview;
}
