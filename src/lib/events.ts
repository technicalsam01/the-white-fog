export const OPEN_ENQUIRY = "twf:open-enquiry";

export function openEnquiry() {
  window.dispatchEvent(new Event(OPEN_ENQUIRY));
}
