import { business } from "@/config/business";

export const enquiryTopics = [
  { id: "general", label: "General enquiry" },
  { id: "visit", label: "Store visit & hours" },
  { id: "merch", label: "Non-tobacco merchandise" },
  { id: "business", label: "Business & collaborations" },
] as const;

export type EnquiryTopicId = (typeof enquiryTopics)[number]["id"];

export const MESSAGE_MAX = 600;

export function isWhatsAppConfigured(): boolean {
  return business.whatsappNumber !== null;
}

/**
 * Builds a wa.me deep link from the visitor's OWN words. We only prefix the
 * topic so staff can route it — no promotional or product text is injected.
 */
export function buildWhatsAppUrl(input: {
  topic: EnquiryTopicId;
  name: string;
  message: string;
}): string | null {
  const number = business.whatsappNumber;
  if (!number) return null;
  const topic = enquiryTopics.find((t) => t.id === input.topic)?.label ?? "General enquiry";
  const lines = [`[${topic}]`];
  if (input.name.trim()) lines.push(`Name: ${input.name.trim()}`);
  lines.push("", input.message.trim().slice(0, MESSAGE_MAX));
  return `https://wa.me/${number}?text=${encodeURIComponent(lines.join("\n"))}`;
}
