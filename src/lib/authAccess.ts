import { db } from "./supabaseAny";
import type { UserMetadata } from "@supabase/supabase-js";

export const OWNER_EMAIL = "studiostrendora18@gmail.com";
export const TEAM_PORTAL_URL = "https://marvellous-nexus-team-sync.base44.app/";

export type AccessKind = "admin" | "team" | "visitor";

export async function recordLoginEvent(input: {
  email?: string;
  userId?: string;
  accessType: "admin" | "team";
  success: boolean;
  failureReason?: string;
}) {
  try {
    await db.from("team_login_events").insert({
      email: input.email?.toLowerCase(),
      user_id: input.userId,
      access_type: input.accessType,
      success: input.success,
      failure_reason: input.failureReason,
      user_agent: typeof navigator === "undefined" ? null : navigator.userAgent,
    });
  } catch {
    // Audit logging should never block login UX.
  }
}

export async function getTeamAccess(email?: string | null) {
  if (!email) return null;
  const { data } = await db
    .from("team_access")
    .select("*")
    .eq("email", email.toLowerCase())
    .eq("active", true)
    .maybeSingle();
  return data;
}

export async function verifyTeamContact(email: string, contact: string) {
  const { data, error } = await db.rpc("verify_team_contact_login", {
    _email: email.trim().toLowerCase(),
    _contact: contact.trim(),
  });
  if (error) throw error;
  return data === true;
}

export async function ensureProfile(user: {
  id: string;
  email?: string | null;
  user_metadata?: UserMetadata;
}) {
  await db.from("profiles").upsert(
    {
      user_id: user.id,
      display_name: user.user_metadata?.full_name || user.email?.split("@")[0] || "Visitor",
    },
    { onConflict: "user_id" },
  );
}

export function isOwnerEmail(email?: string | null) {
  return (email || "").toLowerCase() === OWNER_EMAIL;
}
