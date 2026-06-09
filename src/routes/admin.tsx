import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Download, Home, Lock, Search } from "lucide-react";
import { PageChrome } from "@/components/PageChrome";
import { supabase } from "@/integrations/supabase/client";
import { db } from "@/lib/supabaseAny";
import { isOwnerEmail } from "@/lib/authAccess";

const tabs = [
  "bookings",
  "studio_bookings",
  "visitors",
  "team_login_events",
  "team_access",
  "site_content",
] as const;

type DashboardRow = Record<string, unknown>;

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Dashboard — Trendora Studios" },
      {
        name: "description",
        content:
          "Owner dashboard for Trendora Studios bookings, visitors, team logins, and editable content.",
      },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const [allowed, setAllowed] = useState(false);
  const [checking, setChecking] = useState(true);
  const [tab, setTab] = useState<(typeof tabs)[number]>("bookings");
  const [rows, setRows] = useState<DashboardRow[]>([]);
  const [q, setQ] = useState("");

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setAllowed(isOwnerEmail(data.user?.email));
      setChecking(false);
    });
  }, []);

  useEffect(() => {
    if (!allowed) return;
    const orderCol = tab === "site_content" ? "updated_at" : "created_at";
    db.from(tab)
      .select("*")
      .order(orderCol, { ascending: false })
      .limit(500)
      .then(({ data }) => setRows((data || []) as DashboardRow[]));
  }, [allowed, tab]);

  const filtered = useMemo(() => {
    const needle = q.toLowerCase();
    return rows.filter((r) => JSON.stringify(r).toLowerCase().includes(needle));
  }, [rows, q]);

  const exportCsv = () => {
    const cols = Array.from(new Set(filtered.flatMap((r) => Object.keys(r))));
    const csv = [
      cols.join(","),
      ...filtered.map((r) => cols.map((c) => JSON.stringify(r[c] ?? "")).join(",")),
    ].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = `${tab}.csv`;
    a.click();
  };

  return (
    <PageChrome>
      <section className="min-h-screen px-6 pb-24 pt-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-accent">Owner dashboard</div>
              <h1 className="mt-3 font-display text-5xl tracking-tight">Trendora backend</h1>
            </div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm hover:border-accent"
            >
              <Home size={15} /> Home
            </Link>
          </div>
          {checking ? (
            <p>Checking access…</p>
          ) : !allowed ? (
            <div className="rounded-2xl border border-border bg-card p-10 text-center shadow-soft">
              <Lock className="mx-auto text-accent" />
              <p className="mt-3 text-muted-foreground">
                Admin dashboard is owner-only. Sign in with your owner email.
              </p>
            </div>
          ) : (
            <>
              <div className="mb-5 flex flex-wrap gap-2">
                {tabs.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`rounded-full px-4 py-2 text-xs uppercase tracking-wider ${tab === t ? "bg-foreground text-background" : "border border-border bg-card"}`}
                  >
                    {t.replaceAll("_", " ")}
                  </button>
                ))}
              </div>
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <div className="flex min-w-72 items-center gap-2 rounded-full border border-border bg-card px-4 py-2">
                  <Search size={15} />
                  <input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Search records"
                    className="flex-1 bg-transparent text-sm outline-none"
                  />
                </div>
                <button
                  onClick={exportCsv}
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm text-accent-foreground"
                >
                  <Download size={15} /> Export CSV
                </button>
              </div>
              <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
                <div className="max-h-[65vh] overflow-auto">
                  <table className="w-full min-w-[900px] text-left text-xs">
                    <thead className="sticky top-0 bg-cream text-foreground">
                      <tr>
                        {Object.keys(filtered[0] || { empty: "" }).map((c) => (
                          <th key={c} className="px-4 py-3 uppercase tracking-wider">
                            {c}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((r, i) => (
                        <tr
                          key={typeof r.id === "string" || typeof r.id === "number" ? r.id : i}
                          className="border-t border-border"
                        >
                          {Object.keys(filtered[0] || r).map((c) => (
                            <td key={c} className="max-w-xs truncate px-4 py-3">
                              {String(r[c] ?? "")}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {!filtered.length && (
                    <div className="p-10 text-center text-muted-foreground">No records found.</div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </PageChrome>
  );
}
