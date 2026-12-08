"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { buildWhatsAppUrl, enquiryTopics, isWhatsAppConfigured, MESSAGE_MAX, type EnquiryTopicId } from "@/lib/whatsapp";
import { complianceNotice } from "@/config/compliance";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { WhatsAppGlyph } from "./WhatsAppGlyph";

type Status = "idle" | "error" | "loading" | "sent";

/**
 * Visitor composes their own message; we hand off to WhatsApp. No ordering,
 * no product catalogue, no promotional pre-fill. Disabled until a verified
 * number is configured (NEXT_PUBLIC_WHATSAPP_NUMBER).
 */
export function EnquiryForm({ compact = false }: { compact?: boolean }) {
  const uid = useId();
  const configured = isWhatsAppConfigured();
  const [topic, setTopic] = useState<EnquiryTopicId>("general");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!configured) return;
    if (message.trim().length < 10) {
      setStatus("error");
      setError("Please write a short message (at least 10 characters).");
      return;
    }
    const url = buildWhatsAppUrl({ topic, name, message });
    if (!url) return;
    setError(null);
    setStatus("loading");
    // Must open synchronously within the user gesture to avoid popup blockers.
    // No "noopener" feature here: with it, window.open always returns null and
    // the fallback below would also navigate this tab. Cut the opener instead.
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.href = url;
    window.setTimeout(() => setStatus("sent"), 700);
  };

  const msgId = `${uid}-msg`;
  const errId = `${uid}-err`;
  const noteId = `${uid}-note`;

  return (
    <form onSubmit={submit} noValidate aria-describedby={noteId} className="flex flex-col gap-6">
      <fieldset disabled={!configured} className="flex flex-col gap-6 disabled:opacity-60">
        <div>
          <legend className="eyebrow">Topic</legend>
          <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Enquiry topic">
            {enquiryTopics.map((t) => {
              const on = t.id === topic;
              return (
                <label
                  key={t.id}
                  className={`relative inline-flex min-h-11 cursor-pointer items-center rounded-pill border px-4 text-small transition-colors duration-(--duration-micro) has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-champagne ${
                    on
                      ? "border-champagne bg-champagne/10 text-ivory"
                      : "border-line-strong text-fg-muted hover:border-ivory/40 hover:text-ivory"
                  }`}
                >
                  <input
                    type="radio"
                    name={`${uid}-topic`}
                    value={t.id}
                    checked={on}
                    onChange={() => setTopic(t.id)}
                    className="sr-only"
                  />
                  {t.label}
                </label>
              );
            })}
          </div>
        </div>

        <div className={compact ? "grid gap-4" : "grid gap-4 sm:grid-cols-[1fr_2fr]"}>
          <label className="flex flex-col gap-2">
            <span className="eyebrow">
              Name <span className="text-fg-subtle normal-case">(optional)</span>
            </span>
            <input
              type="text"
              autoComplete="name"
              value={name}
              maxLength={80}
              onChange={(e) => setName(e.target.value)}
              className="min-h-12 rounded-xl border border-line-strong bg-obsidian/40 px-4 text-body text-ivory placeholder:text-fg-subtle focus:border-champagne focus:outline-none"
              placeholder="Your name"
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="flex justify-between eyebrow">
              <span>Message</span>
              <span className="text-fg-subtle tabular-nums" aria-live="polite">
                {message.length}/{MESSAGE_MAX}
              </span>
            </span>
            <textarea
              id={msgId}
              value={message}
              maxLength={MESSAGE_MAX}
              rows={compact ? 3 : 4}
              required
              aria-invalid={status === "error"}
              aria-describedby={status === "error" ? errId : undefined}
              onChange={(e) => {
                setMessage(e.target.value);
                if (status === "error" || status === "sent") setStatus("idle");
              }}
              className="resize-none rounded-xl border border-line-strong bg-obsidian/40 px-4 py-3 text-body text-ivory placeholder:text-fg-subtle focus:border-champagne focus:outline-none aria-[invalid=true]:border-danger"
              placeholder="Which hookah, part or accessory are you looking for?"
            />
          </label>
        </div>
        {status === "error" && error && (
          <p id={errId} role="alert" className="-mt-3 text-small text-danger">
            {error}
          </p>
        )}
      </fieldset>

      <div className={compact ? "flex flex-col items-start gap-3" : "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"}>
        <MagneticButton
          type="submit"
          disabled={!configured || status === "loading"}
          aria-label={configured ? "Continue this enquiry on WhatsApp (opens WhatsApp)" : "WhatsApp enquiries are not available yet"}
          className="min-h-13 px-7"
        >
          {status === "loading" ? (
            <Loader2 size={18} className="animate-spin" aria-hidden />
          ) : status === "sent" ? (
            <Check size={18} aria-hidden />
          ) : (
            <WhatsAppGlyph size={18} />
          )}
          {status === "loading" ? "Opening WhatsApp" : status === "sent" ? "Opened in WhatsApp" : "Continue on WhatsApp"}
          {status === "idle" && <ArrowUpRight size={16} aria-hidden />}
        </MagneticButton>
        <p role="status" className="text-small text-fg-subtle">
          {!configured
            ? "WhatsApp enquiries open once our verified number is published."
            : status === "sent"
              ? "Didn’t open? Check your pop-up settings."
              : "Replies during store hours."}
        </p>
      </div>

      <p id={noteId} className="border-t border-line pt-4 text-label leading-relaxed text-fg-subtle">
        {complianceNotice}
      </p>
    </form>
  );
}
