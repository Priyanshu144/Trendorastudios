import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Lock, Loader2, ShieldCheck, Users } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import {
  isOwnerEmail,
  recordLoginEvent,
  TEAM_PORTAL_URL,
  verifyTeamContact,
} from "@/lib/authAccess";
import { getErrorMessage } from "@/lib/errors";
import { setPendingAccess } from "./AuthAccessWatcher";

export function TeamLoginGate({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [accessType, setAccessType] = useState<"admin" | "team" | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState("");

  const close = () => {
    onClose();
    setError("");
    setNotice("");
  };

  const handleEmail = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setNotice("");
    setLoading(true);
    try {
      const normalized = email.trim().toLowerCase();
      if (!accessType) throw new Error("Choose Admin Login or Team Login first.");
      if (accessType === "admin" && !isOwnerEmail(normalized))
        throw new Error("Admin login is restricted to the owner email only.");
      if (accessType === "team") {
        const allowed = await verifyTeamContact(normalized, password);
        if (!allowed) throw new Error("Email or contact number is incorrect.");
        await recordLoginEvent({ email: normalized, accessType, success: true });
        close();
        window.location.href = TEAM_PORTAL_URL;
        return;
      }

      const { error } = await supabase.auth.signInWithOtp({
        email: normalized,
        options: { emailRedirectTo: `${window.location.origin}/admin` },
      });
      if (error) throw error;
      await recordLoginEvent({
        email: normalized,
        accessType,
        success: true,
      });
      setNotice("Secure admin link sent. Open it from your owner email.");
    } catch (error: unknown) {
      const message = getErrorMessage(error, "Authentication failed");
      await recordLoginEvent({
        email,
        accessType: accessType || "team",
        success: false,
        failureReason: message,
      });
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setError("");
    setNotice("");
    setLoading(true);
    try {
      if (!accessType) throw new Error("Choose Admin Login or Team Login first.");
      setPendingAccess(accessType);
      const result = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: window.location.origin,
          queryParams: {
            prompt: "select_account",
            ...(email ? { login_hint: email } : {}),
          },
        },
      });
      if (result.error) throw result.error;
      // result.redirected -> browser navigates away; nothing else to do
    } catch (error: unknown) {
      setError(getErrorMessage(error, "Google sign-in failed"));
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-foreground/30 backdrop-blur-md"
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
            className="glass relative z-10 w-full max-w-md rounded-3xl border border-foreground/10 bg-background/95 p-7 shadow-soft"
          >
            <button
              onClick={close}
              aria-label="Close"
              className="absolute right-4 top-4 rounded-full p-2 text-foreground/60 transition-colors hover:bg-foreground/5 hover:text-foreground"
            >
              <X size={18} />
            </button>

            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/15 text-accent">
                <Lock size={18} />
              </div>
              <div>
                <h2 className="font-display text-2xl leading-tight tracking-tight">
                  Secure Access
                </h2>
                <p className="text-xs text-foreground/60">
                  {accessType
                    ? accessType === "admin"
                      ? "Owner-only admin login"
                      : "Approved team login"
                    : "Choose your login type"}
                </p>
              </div>
            </div>

            <div className="mb-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setAccessType("admin")}
                className={`rounded-2xl border p-4 text-left transition-all ${accessType === "admin" ? "border-accent bg-accent/10" : "border-foreground/15 bg-background"}`}
              >
                <ShieldCheck className="mb-2 text-accent" size={18} />
                <div className="font-display text-lg">Admin Login</div>
                <div className="text-[10px] text-foreground/55">Owner editing only</div>
              </button>
              <button
                type="button"
                onClick={() => setAccessType("team")}
                className={`rounded-2xl border p-4 text-left transition-all ${accessType === "team" ? "border-accent bg-accent/10" : "border-foreground/15 bg-background"}`}
              >
                <Users className="mb-2 text-accent" size={18} />
                <div className="font-display text-lg">Team Login</div>
                <div className="text-[10px] text-foreground/55">Read-only profile</div>
              </button>
            </div>

            <button
              type="button"
              onClick={handleGoogle}
              disabled={loading || !accessType}
              className="mb-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-foreground/15 bg-background px-5 py-3 text-sm transition-all hover:border-accent hover:shadow-soft disabled:opacity-60"
            >
              <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden>
                <path
                  fill="#FFC107"
                  d="M43.6 20.5H42V20H24v8h11.3C33.7 32.4 29.3 35.5 24 35.5c-6.4 0-11.5-5.1-11.5-11.5S17.6 12.5 24 12.5c2.9 0 5.6 1.1 7.6 2.9l5.7-5.7C33.6 6.4 29 4.5 24 4.5 13.2 4.5 4.5 13.2 4.5 24S13.2 43.5 24 43.5c10.9 0 19.5-7.9 19.5-19.5 0-1.2-.1-2.3-.4-3.5z"
                />
                <path
                  fill="#FF3D00"
                  d="M6.3 14.7l6.6 4.8C14.6 16 18.9 12.5 24 12.5c2.9 0 5.6 1.1 7.6 2.9l5.7-5.7C33.6 6.4 29 4.5 24 4.5 16.3 4.5 9.7 9 6.3 14.7z"
                />
                <path
                  fill="#4CAF50"
                  d="M24 43.5c5 0 9.6-1.9 13.1-5l-6.1-5c-2 1.4-4.4 2.2-7 2.2-5.3 0-9.7-3.4-11.3-8.1l-6.5 5C9.6 39 16.2 43.5 24 43.5z"
                />
                <path
                  fill="#1976D2"
                  d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4 5.5l6.1 5c-.4.4 6.6-4.8 6.6-14.5 0-1.2-.1-2.3-.4-3.5z"
                />
              </svg>
              Continue with Google
            </button>

            <div className="my-4 flex items-center gap-3 text-[10px] uppercase tracking-[0.25em] text-foreground/40">
              <span className="h-px flex-1 bg-foreground/10" /> or
              <span className="h-px flex-1 bg-foreground/10" />
            </div>

            <form onSubmit={handleEmail} className="space-y-3">
              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-wider text-foreground/60">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full rounded-xl border border-foreground/15 bg-background/60 px-4 py-3 text-sm outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/20"
                  placeholder={accessType === "admin" ? "owner email" : "registered team email"}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-wider text-foreground/60">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required={accessType === "team"}
                  disabled={accessType === "admin"}
                  minLength={7}
                  className="w-full rounded-xl border border-foreground/15 bg-background/60 px-4 py-3 text-sm outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/20"
                  placeholder={
                    accessType === "admin" ? "Not needed for secure email link" : "Contact number"
                  }
                />
              </div>

              {notice && (
                <p className="rounded-lg bg-accent/10 px-3 py-2 text-xs text-foreground">
                  {notice}
                </p>
              )}

              {error && (
                <p className="rounded-lg bg-destructive/10 px-3 py-2 text-xs text-destructive">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm text-background transition-all hover:bg-accent hover:shadow-glow disabled:opacity-60"
              >
                {loading && <Loader2 className="animate-spin" size={14} />}
                {accessType === "admin" ? "Email Secure Admin Link" : "Sign In"}
              </button>
            </form>

            <p className="mt-4 text-center text-[10px] uppercase tracking-widest text-foreground/40">
              {accessType === "team"
                ? "For team login, enter your registered contact number as the password."
                : "Admin access works through your owner Google account or secure email link."}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
