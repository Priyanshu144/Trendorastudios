import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, MessageCircle, Loader2, CheckCircle2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { EditableText } from "./EditableText";
import { getErrorMessage } from "@/lib/errors";

const WHATSAPP_NUMBER = "918619839601"; // +91 86198 39601

export function StrategyCallDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [brand, setBrand] = useState("");
  const [budget, setBudget] = useState("");
  const [msg, setMsg] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const reset = () => {
    setName("");
    setEmail("");
    setPhone("");
    setBrand("");
    setBudget("");
    setMsg("");
    setSent(false);
    setError("");
  };

  const close = () => {
    onClose();
    setTimeout(reset, 250);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError("");
    try {
      const { error } = await supabase.from("bookings").insert({
        name,
        email,
        phone,
        brand,
        budget,
        message: msg,
        source: "strategy-call",
      });
      if (error) throw error;
      setSent(true);
    } catch (error: unknown) {
      setError(getErrorMessage(error, "Could not submit. Please try WhatsApp."));
    } finally {
      setSending(false);
    }
  };

  const waText = encodeURIComponent(
    `Hi Trendora Studios — I'd like to book a strategy call.\nName: ${name || "(your name)"}\nBrand: ${brand || "(brand)"}`,
  );
  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-foreground/40 backdrop-blur-md"
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            initial={{ y: 24, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 16, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="glass relative z-10 max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-foreground/10 bg-background/95 p-6 shadow-elevated sm:p-8"
          >
            <button
              onClick={close}
              aria-label="Close"
              className="absolute right-3 top-3 rounded-full p-2 text-foreground/60 transition-colors hover:bg-foreground/5 hover:text-foreground"
            >
              <X size={18} />
            </button>

            {sent ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="mx-auto text-accent" size={48} />
                <h3 className="mt-4 font-display text-2xl">
                  <EditableText id="strategy.sent.title">Request received</EditableText>
                </h3>
                <p className="mx-auto mt-3 max-w-sm text-sm text-muted-foreground">
                  <EditableText id="strategy.sent.body" multiline>
                    Thanks — your details are with our founding team. We'll reach out within 24
                    hours. Want to fast-track? Ping us on WhatsApp.
                  </EditableText>
                </p>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-medium text-white shadow-glow transition-transform hover:scale-[1.03]"
                >
                  <MessageCircle size={16} />{" "}
                  <EditableText id="strategy.sent.whatsapp">Continue on WhatsApp</EditableText>
                </a>
              </div>
            ) : (
              <>
                <div className="mb-5">
                  <div className="mb-2 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-accent">
                    <span className="h-px w-6 bg-accent" />{" "}
                    <EditableText id="strategy.eyebrow">Limited slots</EditableText>
                  </div>
                  <h2 className="font-display text-2xl leading-tight tracking-tight sm:text-3xl">
                    <EditableText id="strategy.title">Book a Strategy Call</EditableText>
                  </h2>
                  <p className="mt-2 text-sm text-foreground/60">
                    <EditableText id="strategy.subtitle" multiline>
                      Tell us about your brand. We respond personally within 24 hours.
                    </EditableText>
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="Full Name" value={name} onChange={setName} required />
                    <Field label="Email" type="email" value={email} onChange={setEmail} required />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="Phone" type="tel" value={phone} onChange={setPhone} required />
                    <Field label="Brand / Company" value={brand} onChange={setBrand} />
                  </div>
                  <div>
                    <Label>Monthly budget</Label>
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full rounded-xl border border-foreground/15 bg-background/60 px-4 py-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                    >
                      <option value="">Select range</option>
                      <option>Under ₹50k</option>
                      <option>₹50k – ₹1.5L</option>
                      <option>₹1.5L – ₹5L</option>
                      <option>₹5L+</option>
                    </select>
                  </div>
                  <div>
                    <Label>What can we help with?</Label>
                    <textarea
                      value={msg}
                      onChange={(e) => setMsg(e.target.value)}
                      rows={3}
                      placeholder="A short brief about your goals…"
                      className="w-full resize-none rounded-xl border border-foreground/15 bg-background/60 px-4 py-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                    />
                  </div>

                  {error && (
                    <p className="rounded-lg bg-destructive/10 px-3 py-2 text-xs text-destructive">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={sending}
                    className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm text-background transition-all hover:bg-accent hover:shadow-glow disabled:opacity-60"
                  >
                    {sending ? <Loader2 className="animate-spin" size={16} /> : <Send size={15} />}
                    {sending ? (
                      "Sending…"
                    ) : (
                      <EditableText id="strategy.submit">Send Request</EditableText>
                    )}
                  </button>
                </form>

                <div className="my-5 flex items-center gap-3 text-[10px] uppercase tracking-[0.25em] text-foreground/40">
                  <span className="h-px flex-1 bg-foreground/10" /> or
                  <span className="h-px flex-1 bg-foreground/10" />
                </div>

                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-medium text-white shadow-soft transition-transform hover:scale-[1.02]"
                >
                  <MessageCircle size={16} />{" "}
                  <EditableText id="strategy.whatsapp">Chat on WhatsApp</EditableText>
                </a>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="mb-1.5 block text-[10px] uppercase tracking-wider text-foreground/60">
      {children}
    </label>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <Label>{label}</Label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full rounded-xl border border-foreground/15 bg-background/60 px-4 py-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
      />
    </div>
  );
}
