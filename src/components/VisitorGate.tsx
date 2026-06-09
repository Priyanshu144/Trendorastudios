import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, UserRound, Loader2 } from "lucide-react";
import { db } from "@/lib/supabaseAny";
import { getErrorMessage } from "@/lib/errors";
import { EditableText } from "./EditableText";

const KEY = "trendora_visitor_key";
const DONE = "trendora_visitor_done";

function getVisitorKey() {
  let key = localStorage.getItem(KEY);
  if (!key) {
    key = crypto.randomUUID();
    localStorage.setItem(KEY, key);
  }
  return key;
}

export function VisitorGate() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (localStorage.getItem(DONE) === "1") return;
    const t = window.setTimeout(() => setOpen(true), 9000);
    const onLeadIntent = () => setOpen(true);
    window.addEventListener("trendora-lead-intent", onLeadIntent);
    return () => {
      clearTimeout(t);
      window.removeEventListener("trendora-lead-intent", onLeadIntent);
    };
  }, []);

  const close = () => {
    localStorage.setItem(DONE, "1");
    setOpen(false);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const { error } = await db
        .from("visitors")
        .insert({ visitor_key: getVisitorKey(), name, email, phone, source: "visitor-gate" });
      if (error && !String(error.message).toLowerCase().includes("duplicate")) throw error;
      close();
    } catch (error: unknown) {
      setError(getErrorMessage(error, "Could not save details"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[115] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-foreground/35 backdrop-blur-md" onClick={close} />
          <motion.form
            onSubmit={submit}
            initial={{ y: 24, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 16, opacity: 0, scale: 0.97 }}
            className="relative z-10 w-full max-w-md rounded-3xl border border-foreground/10 bg-background p-7 shadow-elevated"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-4 top-4 rounded-full p-2 text-foreground/60 hover:bg-foreground/5"
            >
              <X size={18} />
            </button>
            <div className="mb-5 flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-full bg-accent/15 text-accent">
                <UserRound size={18} />
              </div>
              <div>
                <h2 className="font-display text-2xl leading-tight">
                  <EditableText id="visitor.title">Welcome to Trendora</EditableText>
                </h2>
                <p className="text-xs text-muted-foreground">
                  <EditableText id="visitor.subtitle">
                    Save your details once for faster bookings next time.
                  </EditableText>
                </p>
              </div>
            </div>
            <div className="space-y-3">
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-accent"
              />
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-accent"
              />
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone / WhatsApp"
                className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-accent"
              />
            </div>
            {error && (
              <p className="mt-3 rounded-lg bg-destructive/10 px-3 py-2 text-xs text-destructive">
                {error}
              </p>
            )}
            <button
              disabled={saving}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm text-background hover:bg-accent disabled:opacity-60"
            >
              {saving && <Loader2 size={14} className="animate-spin" />}
              <EditableText id="visitor.cta">Continue</EditableText>
            </button>
            <button
              type="button"
              onClick={close}
              className="mt-3 w-full text-center text-xs text-muted-foreground hover:text-accent"
            >
              <EditableText id="visitor.skip">Skip for now</EditableText>
            </button>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
