import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Instagram, Mail, Users } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAdminMode } from "@/lib/adminMode";
import { EditableText } from "./EditableText";
import { EditableImage } from "./EditableImage";
import type { Database } from "@/integrations/supabase/types";

type Member = Database["public"]["Tables"]["team_members"]["Row"];
type EditableMemberField = "name" | "role" | "description" | "instagram" | "email";

export function Council() {
  const [members, setMembers] = useState<Member[]>([]);
  const admin = useAdminMode();

  useEffect(() => {
    supabase
      .from("team_members")
      .select("*")
      .order("sort_order", { ascending: true })
      .then(({ data }) => setMembers(data || []));
  }, []);

  const updateField = async (id: string, field: EditableMemberField, value: string) => {
    const current = members.find((m) => m.id === id);
    setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, [field]: value } : m)));
    const update = { [field]: value } as Database["public"]["Tables"]["team_members"]["Update"];
    await supabase.from("team_members").update(update).eq("id", id);
    if (field === "email" && value.trim() && current) {
      await supabase.from("team_access").upsert(
        {
          email: value.trim().toLowerCase(),
          full_name: current.name,
          designation: current.role,
          instagram: current.instagram,
          photo_url: current.photo_url,
          active: true,
          admin_allowed: false,
          sort_order: current.sort_order,
        },
        { onConflict: "email" },
      );
    }
  };

  return (
    <section id="council" className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <div
        className="pointer-events-none absolute -top-32 right-0 h-[400px] w-[400px] rounded-full opacity-30"
        style={{ background: "var(--gradient-glow)" }}
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-accent sm:text-xs">
            <Users size={12} /> <EditableText id="council.eyebrow">The Council</EditableText>
          </div>
          <h2 className="font-display text-[clamp(2rem,5.5vw,4.5rem)] leading-[1.02] tracking-tight">
            <EditableText id="council.title">The minds behind every frame.</EditableText>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base">
            <EditableText id="council.subtitle" multiline>
              Five specialists, one obsession — building the story your brand was meant to tell.
            </EditableText>
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {members.map((m, i) => (
            <motion.article
              key={m.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-2xl border border-foreground/8 bg-background shadow-soft transition-all hover:-translate-y-1 hover:shadow-elevated"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                <EditableImage
                  id={`team.${m.slug}.photo`}
                  folder="team"
                  fallbackSrc={
                    m.photo_url ||
                    `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(m.name)}&backgroundColor=1a1a1a&textColor=c9a84c`
                  }
                  alt={m.name}
                  className="h-full w-full"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background/95 to-transparent" />
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg leading-tight">
                  {admin ? (
                    <input
                      defaultValue={m.name}
                      onBlur={(e) => updateField(m.id, "name", e.target.value)}
                      className="w-full bg-transparent outline-none ring-1 ring-accent/30 rounded px-1"
                    />
                  ) : (
                    m.name
                  )}
                </h3>
                <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-accent">
                  {admin ? (
                    <input
                      defaultValue={m.role}
                      onBlur={(e) => updateField(m.id, "role", e.target.value)}
                      className="w-full bg-transparent outline-none ring-1 ring-accent/30 rounded px-1"
                    />
                  ) : (
                    m.role
                  )}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  {admin ? (
                    <textarea
                      defaultValue={m.description || ""}
                      onBlur={(e) => updateField(m.id, "description", e.target.value)}
                      rows={3}
                      className="w-full resize-none bg-transparent outline-none ring-1 ring-accent/30 rounded px-1"
                    />
                  ) : (
                    m.description
                  )}
                </p>
                <div className="mt-4 flex items-center gap-3 text-foreground/60">
                  {admin ? (
                    <input
                      defaultValue={m.instagram || ""}
                      placeholder="Instagram URL"
                      onBlur={(e) => updateField(m.id, "instagram", e.target.value)}
                      className="flex-1 bg-transparent text-[10px] outline-none ring-1 ring-accent/30 rounded px-1 py-0.5"
                    />
                  ) : (
                    m.instagram && (
                      <a
                        href={m.instagram}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Instagram"
                        className="transition-colors hover:text-accent"
                      >
                        <Instagram size={14} />
                      </a>
                    )
                  )}
                  {admin ? (
                    <input
                      defaultValue={m.email || ""}
                      placeholder="Email"
                      onBlur={(e) => updateField(m.id, "email", e.target.value)}
                      className="flex-1 bg-transparent text-[10px] outline-none ring-1 ring-accent/30 rounded px-1 py-0.5"
                    />
                  ) : (
                    m.email && (
                      <a
                        href={`mailto:${m.email}`}
                        aria-label="Email"
                        className="transition-colors hover:text-accent"
                      >
                        <Mail size={14} />
                      </a>
                    )
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
