import { useState, useEffect, useRef } from "react";
import { Turnstile } from "@marsidev/react-turnstile";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const EMPTY_FORM: FormState = { name: "", email: "", phone: "", message: "" };

export default function ContactModal({ isOpen, onClose }: Props) {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const firstInputRef = useRef<HTMLInputElement>(null);

  // Lock body scroll while open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setTimeout(() => firstInputRef.current?.focus(), 50);
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  // Reset form when closed
  useEffect(() => {
    if (!isOpen) {
      setForm(EMPTY_FORM);
      setTurnstileToken(null);
      setStatus("idle");
      setErrorMessage("");
    }
  }, [isOpen]);

  // Escape key to close
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!turnstileToken) return;

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, turnstileToken }),
      });

      let data: { message?: string } = {};
      try { data = await res.json(); } catch { /* non-JSON body (e.g. 429 from API GW) */ }

      if (res.ok) {
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMessage(data.message ?? "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please check your connection and try again.");
    }
  };

  const inputClass =
    "w-full rounded-md border border-brand-dark bg-brand-darkest px-3 py-2.5 text-sm text-brand-white placeholder-brand-gray/50 outline-none focus:border-brand-mint/60 focus:ring-1 focus:ring-brand-mint/30 transition-colors";
  const labelClass = "mb-1.5 block text-xs font-medium uppercase tracking-wider text-brand-gray";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="relative z-10 w-full max-w-lg rounded-2xl border border-brand-dark bg-brand-darker shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-brand-dark px-6 py-5">
          <h2 id="modal-title" className="font-heading text-lg font-semibold text-brand-white">
            Schedule a Consultation
          </h2>
          <button
            onClick={onClose}
            className="rounded-md p-1 text-brand-gray transition-colors hover:text-brand-white"
            aria-label="Close modal"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-6">
          {status === "success" ? (
            <div className="flex flex-col items-center gap-4 py-8 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-mint/10 ring-1 ring-brand-mint/30">
                <svg className="h-7 w-7 text-brand-mint" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
              </div>
              <div>
                <p className="text-base font-semibold text-brand-white">Message Sent!</p>
                <p className="mt-1 text-sm text-brand-gray-light">
                  Thanks, {form.name.split(" ")[0]}. I&rsquo;ll be in touch soon.
                </p>
              </div>
              <button
                onClick={onClose}
                className="mt-2 rounded-md bg-brand-mint px-6 py-2.5 text-sm font-semibold text-brand-darkest transition-colors hover:bg-brand-mint-bright"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label htmlFor="name" className={labelClass}>Name <span className="text-brand-mint">*</span></label>
                <input
                  ref={firstInputRef}
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Jane Smith"
                />
              </div>

              <div>
                <label htmlFor="email" className={labelClass}>Email <span className="text-brand-mint">*</span></label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="jane@example.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className={labelClass}>Phone <span className="text-brand-gray/50 normal-case font-normal">(optional)</span></label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="(808) 555-1234"
                />
              </div>

              <div>
                <label htmlFor="message" className={labelClass}>Message <span className="text-brand-mint">*</span></label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  className={`${inputClass} resize-none`}
                  placeholder="Tell me about your infrastructure challenges…"
                />
              </div>

              {/* Turnstile */}
              <div className="flex justify-center">
                <Turnstile
                  siteKey={import.meta.env.VITE_TURNSTILE_SITE_KEY}
                  options={{ theme: "dark" }}
                  onSuccess={setTurnstileToken}
                  onExpire={() => setTurnstileToken(null)}
                  onError={() => setTurnstileToken(null)}
                />
              </div>

              {status === "error" && (
                <p className="rounded-md border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-400">
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={!turnstileToken || status === "loading"}
                className="w-full rounded-md bg-brand-mint px-6 py-3 text-sm font-semibold text-brand-darkest shadow-lg shadow-brand-mint/20 transition-all hover:bg-brand-mint-bright disabled:cursor-not-allowed disabled:opacity-40"
              >
                {status === "loading" ? "Sending…" : "Send Message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
