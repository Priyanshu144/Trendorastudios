import { useEffect } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import {
  ensureProfile,
  getTeamAccess,
  isOwnerEmail,
  recordLoginEvent,
  TEAM_PORTAL_URL,
} from "@/lib/authAccess";

const PENDING = "trendora_pending_access";

export function setPendingAccess(kind: "admin" | "team") {
  sessionStorage.setItem(PENDING, kind);
}

export function AuthAccessWatcher() {
  useEffect(() => {
    const verify = async () => {
      const pending = sessionStorage.getItem(PENDING) as "admin" | "team" | null;
      if (!pending) return;
      sessionStorage.removeItem(PENDING);
      const { data } = await supabase.auth.getUser();
      const user = data.user;
      if (!user?.email) return;
      const email = user.email.toLowerCase();
      const ok = pending === "admin" ? isOwnerEmail(email) : !!(await getTeamAccess(email));
      await recordLoginEvent({
        email,
        accessType: pending,
        success: ok,
        failureReason: ok ? undefined : "Email not allowed for selected access",
      });
      if (!ok) {
        await supabase.auth.signOut();
        toast.error("Access denied", {
          description:
            pending === "admin"
              ? "Admin login is owner-only."
              : "This Google email is not registered for team access.",
        });
        return;
      }
      await ensureProfile(user);
      location.href = pending === "team" ? TEAM_PORTAL_URL : "/admin";
    };
    verify();
  }, []);
  return null;
}
