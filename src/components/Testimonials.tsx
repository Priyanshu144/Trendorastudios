import { motion, AnimatePresence } from "framer-motion";
import { Quote, Plus, Pencil, Trash2, X, Check } from "lucide-react";
import { useEffect, useState } from "react";
import { useAdminMode } from "@/lib/adminMode";
import { supabase } from "@/integrations/supabase/client";
import { EditableText } from "./EditableText";

type Testimonial = { id: string; quote: string; author: string; role: string; sort_order: number };

export function Testimonials() {
  const admin = useAdminMode();
  const [items, setItems] = useState<Testimonial[]>([]);
  const [editing, setEditing] = useState<Testimonial | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    const { data } = await supabase
      .from("testimonials")
      .select("id,quote,author,role,sort_order")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });
    setItems((data as Testimonial[]) || []);
  };

  useEffect(() => {
    load();
    const ch = supabase
      .channel("testimonials_changes")
      .on("postgres_changes", { event: "*", schema: "public", table: "testimonials" }, load)
      .subscribe();
    return () => {
      supabase.removeChannel(ch);
    };
  }, []);

  const openNew = () => {
    setEditing({ id: "", quote: "", author: "", role: "", sort_order: items.length });
    setIsNew(true);
  };
  const openEdit = (t: Testimonial) => {
    setEditing({ ...t });
    setIsNew(false);
  };

  const save = async () => {
    if (!editing || !editing.quote.trim() || !editing.author.trim()) return;
    setSaving(true);
    try {
      if (isNew) {
        await supabase.from("testimonials").insert({
          quote: editing.quote,
          author: editing.author,
          role: editing.role,
          sort_order: editing.sort_order,
        });
      } else {
        await supabase
          .from("testimonials")
          .update({
            quote: editing.quote,
            author: editing.author,
            role: editing.role,
          })
          .eq("id", editing.id);
      }
      setEditing(null);
      load();
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this testimonial?")) return;
    await supabase.from("testimonials").delete().eq("id", id);
    load();
  };

  return (
    <section className="relative overflow-hidden px-6 py-32 md:py-40">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9 }}
          className="mb-20 flex flex-wrap items-end justify-between gap-6"
        >
          <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-accent">
              <span className="h-px w-10 bg-accent" />
              <EditableText id="testi.eyebrow">Founders we've built with</EditableText>
            </div>
            <h2 className="font-display text-[clamp(2rem,5vw,4.5rem)] leading-[1.05] tracking-tight">
              <EditableText id="testi.title.a" as="span">
                Words from the{" "}
              </EditableText>
              <em className="text-gradient-bronze">
                <EditableText id="testi.title.b" as="span">
                  ascent
                </EditableText>
              </em>
              .
            </h2>
          </div>
          {admin && (
            <button
              onClick={openNew}
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm text-background transition-colors hover:bg-accent"
            >
              <Plus size={16} /> Add testimonial
            </button>
          )}
        </motion.div>

        {items.length === 0 && !admin && (
          <div className="rounded-2xl border border-dashed border-border p-16 text-center text-muted-foreground">
            New stories coming soon.
          </div>
        )}
        {items.length === 0 && admin && (
          <button
            onClick={openNew}
            className="group flex w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-border p-16 text-muted-foreground transition-colors hover:border-accent hover:text-accent"
          >
            <Plus size={28} />
            <span className="text-sm uppercase tracking-widest">Add your first testimonial</span>
          </button>
        )}

        <div className="grid gap-6 md:grid-cols-3">
          {items.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.12 }}
              whileHover={{ y: -6 }}
              className="glass group relative flex flex-col rounded-2xl p-8 shadow-soft transition-all hover:shadow-elevated"
            >
              {admin && (
                <div className="absolute right-3 top-3 flex gap-1.5 opacity-0 transition-opacity group-hover:opacity-100">
                  <button
                    onClick={() => openEdit(t)}
                    aria-label="Edit"
                    className="rounded-full bg-foreground/90 p-2 text-background hover:bg-accent"
                  >
                    <Pencil size={12} />
                  </button>
                  <button
                    onClick={() => remove(t.id)}
                    aria-label="Delete"
                    className="rounded-full bg-destructive/90 p-2 text-destructive-foreground hover:bg-destructive"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              )}
              <Quote className="text-accent" size={28} strokeWidth={1.4} />
              <p className="mt-6 text-base leading-relaxed text-foreground/85 md:text-lg">
                {t.quote}
              </p>
              <div className="mt-8 border-t border-border pt-5">
                <div className="font-display text-base text-foreground">{t.author}</div>
                {t.role && (
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">
                    {t.role}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {editing && (
          <motion.div
            className="fixed inset-0 z-[110] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-foreground/40 backdrop-blur-md"
              onClick={() => setEditing(null)}
            />
            <motion.div
              initial={{ y: 20, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 16, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="glass relative z-10 w-full max-w-lg rounded-3xl border border-foreground/10 bg-background/95 p-8 shadow-elevated"
            >
              <button
                onClick={() => setEditing(null)}
                aria-label="Close"
                className="absolute right-4 top-4 rounded-full p-2 text-foreground/60 hover:bg-foreground/5 hover:text-foreground"
              >
                <X size={18} />
              </button>
              <h3 className="mb-6 font-display text-2xl tracking-tight">
                {isNew ? "Add testimonial" : "Edit testimonial"}
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-wider text-foreground/60">
                    Quote
                  </label>
                  <textarea
                    value={editing.quote}
                    onChange={(e) => setEditing({ ...editing, quote: e.target.value })}
                    rows={4}
                    className="w-full resize-none rounded-xl border border-foreground/15 bg-background/60 px-4 py-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                    placeholder="What they said about working with you"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-wider text-foreground/60">
                    Author name
                  </label>
                  <input
                    value={editing.author}
                    onChange={(e) => setEditing({ ...editing, author: e.target.value })}
                    className="w-full rounded-xl border border-foreground/15 bg-background/60 px-4 py-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                    placeholder="Full name"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-wider text-foreground/60">
                    Role / Company
                  </label>
                  <input
                    value={editing.role}
                    onChange={(e) => setEditing({ ...editing, role: e.target.value })}
                    className="w-full rounded-xl border border-foreground/15 bg-background/60 px-4 py-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                    placeholder="Founder, Brand Name"
                  />
                </div>
                <button
                  onClick={save}
                  disabled={saving}
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm text-background transition-colors hover:bg-accent disabled:opacity-60"
                >
                  <Check size={16} /> {saving ? "Saving…" : "Save"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
