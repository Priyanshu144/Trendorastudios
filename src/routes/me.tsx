import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { LogOut, ShieldCheck, UserRound, Home, PackageCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { PageChrome } from "@/components/PageChrome";
import { EditableText } from "@/components/EditableText";
import { db } from "@/lib/supabaseAny";
import { getTeamAccess, isOwnerEmail } from "@/lib/authAccess";
import type { User } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

type Profile = Pick<Database["public"]["Tables"]["profiles"]["Row"], "display_name" | "phone">;
type TeamAccess = Database["public"]["Tables"]["team_access"]["Row"];
type Booking = Pick<
  Database["public"]["Tables"]["bookings"]["Row"],
  "id" | "brand" | "budget" | "message" | "created_at"
>;

export const Route = createFileRoute("/me")({
  head: () => ({
    meta: [
      { title: "My Profile — Trendora Studios" },
      { name: "description", content: "Manage your Trendora Studios profile and booking details." },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile>({ display_name: "", phone: "" });
  const [team, setTeam] = useState<TeamAccess | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      setUser(data.user);
      if (!data.user) return;
      const [{ data: p }, access, { data: b }] = await Promise.all([
        db.from("profiles").select("*").eq("user_id", data.user.id).maybeSingle(),
        getTeamAccess(data.user.email),
        db
          .from("bookings")
          .select("id,brand,budget,message,created_at")
          .eq("email", data.user.email ?? "")
          .order("created_at", { ascending: false })
          .limit(12),
      ]);
      setProfile(p || { display_name: data.user.email?.split("@")[0] ?? "Visitor", phone: "" });
      setTeam(access);
      setBookings(b || []);
    });
  }, []);

  const save = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    await db
      .from("profiles")
      .upsert(
        { user_id: user.id, display_name: profile.display_name, phone: profile.phone },
        { onConflict: "user_id" },
      );
    setSaved(true);
    setTimeout(() => setSaved(false), 1600);
  };

  return (
    <PageChrome>
      <section className="min-h-screen px-6 pb-24 pt-32">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-accent">
                <EditableText id="profile.eyebrow">My Profile</EditableText>
              </div>
              <h1 className="mt-3 font-display text-5xl tracking-tight">
                <EditableText id="profile.title">Account & bookings</EditableText>
              </h1>
            </div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm hover:border-accent"
            >
              <Home size={15} /> Back home
            </Link>
          </div>

          {!user ? (
            <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-soft">
              <UserRound className="mx-auto text-accent" />
              <p className="mt-3 text-muted-foreground">
                Sign in from Team Login or visitor popup to see your profile.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
              <motion.form
                onSubmit={save}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-border bg-card p-6 shadow-soft"
              >
                <div className="mb-5 flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-full bg-accent/15 text-accent">
                    <UserRound />
                  </div>
                  <div>
                    <div className="font-display text-xl">{profile.display_name || user.email}</div>
                    <div className="text-xs text-muted-foreground">{user.email}</div>
                  </div>
                </div>
                <label className="mb-1 block text-xs uppercase tracking-wider text-muted-foreground">
                  Display name
                </label>
                <input
                  value={profile.display_name || ""}
                  onChange={(e) => setProfile({ ...profile, display_name: e.target.value })}
                  className="mb-3 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-accent"
                />
                <label className="mb-1 block text-xs uppercase tracking-wider text-muted-foreground">
                  Phone
                </label>
                <input
                  value={profile.phone || ""}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-accent"
                />
                <button className="mt-5 rounded-full bg-foreground px-5 py-3 text-sm text-background hover:bg-accent">
                  {saved ? "Saved" : "Edit my details"}
                </button>
              </motion.form>

              <div className="space-y-6">
                <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                  <div className="mb-4 flex items-center gap-2 font-display text-xl">
                    <ShieldCheck className="text-accent" /> Access
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs uppercase tracking-widest">
                    {isOwnerEmail(user.email) && (
                      <Link
                        to="/admin"
                        className="rounded-full bg-accent px-3 py-1.5 text-accent-foreground"
                      >
                        Admin Dashboard
                      </Link>
                    )}
                    {team && (
                      <span className="rounded-full border border-border px-3 py-1.5">
                        Team: {team.designation}
                      </span>
                    )}
                    <span className="rounded-full border border-border px-3 py-1.5">Visitor</span>
                  </div>
                </div>
                <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                  <div className="mb-4 flex items-center gap-2 font-display text-xl">
                    <PackageCheck className="text-accent" /> My orders
                  </div>
                  {bookings.length ? (
                    bookings.map((b) => (
                      <div key={b.id} className="border-t border-border py-3 text-sm">
                        <div className="font-medium">{b.brand || "Strategy call"}</div>
                        <div className="text-muted-foreground">
                          {b.budget || "Budget not selected"} ·{" "}
                          {new Date(b.created_at).toLocaleDateString()}
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground">No bookings yet.</p>
                  )}
                </div>
                <button
                  onClick={() => supabase.auth.signOut()}
                  className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm hover:border-destructive hover:text-destructive"
                >
                  <LogOut size={15} /> Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </PageChrome>
  );
}
