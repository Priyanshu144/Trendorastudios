import { useMemo, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Camera, Check, Loader2, MessageCircle, Mic, Scissors, Video } from "lucide-react";
import { PageChrome } from "@/components/PageChrome";
import { EditableText } from "@/components/EditableText";
import { studioOptions } from "@/lib/offerContent";
import { db } from "@/lib/supabaseAny";

const WA = "918619839601";
const gearCost = { "client-gear": 0, "trendora-gear": 2500 } as const;
const editCost = { "shoot-only": 0, "basic-edit": 2999, "premium-edit": 6999 } as const;

export const Route = createFileRoute("/studio")({
  head: () => ({
    meta: [
      { title: "Studio Booking — Trendora Studios" },
      {
        name: "description",
        content:
          "Book reel shooting, audio recording, green screen shooting, gear, and editing packages at Trendora Studios.",
      },
    ],
  }),
  component: StudioPage,
});

function StudioPage() {
  const [shoot, setShoot] = useState("reel");
  const [gear, setGear] = useState<keyof typeof gearCost>("trendora-gear");
  const [edit, setEdit] = useState<keyof typeof editCost>("basic-edit");
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [saving, setSaving] = useState(false);
  const selected = studioOptions.find((x) => x.id === shoot)!;
  const total = useMemo(
    () => selected.base + gearCost[gear] + editCost[edit],
    [selected, gear, edit],
  );
  const waText = encodeURIComponent(
    `Hey Trendora Studios, we want to book studio service: ${selected.title}. Gear: ${gear}. Editing: ${edit}. Estimated package: ₹${total}. Please share details.`,
  );

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await db.from("studio_bookings").insert({
        name: form.name,
        email: form.email,
        phone: form.phone,
        shoot_type: shoot,
        gear_option: gear,
        editing_option: edit,
        package_name: selected.title,
        estimated_total: total,
        message: form.message,
      });
      window.open(`https://wa.me/${WA}?text=${waText}`, "_blank");
    } finally {
      setSaving(false);
    }
  };

  return (
    <PageChrome>
      <section className="min-h-screen px-6 pb-24 pt-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-3xl">
            <div className="mb-4 text-xs uppercase tracking-[0.3em] text-accent">
              <EditableText id="studio.eyebrow">Studio Booking</EditableText>
            </div>
            <h1 className="font-display text-[clamp(2.5rem,7vw,6rem)] leading-none">
              <EditableText id="studio.title">Shoot smarter. Launch faster.</EditableText>
            </h1>
            <p className="mt-5 text-lg text-muted-foreground">
              <EditableText id="studio.subtitle" multiline>
                Choose reel shooting, audio recording, green screen, gear support, and editing
                upgrades — packaged for clients who want one clean decision.
              </EditableText>
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                {studioOptions.map((o, i) => (
                  <button
                    key={o.id}
                    onClick={() => setShoot(o.id)}
                    className={`rounded-2xl border p-5 text-left transition-all ${shoot === o.id ? "border-accent bg-card shadow-elevated" : "border-border bg-card shadow-soft"}`}
                  >
                    <div className="mb-4 grid h-10 w-10 place-items-center rounded-xl bg-foreground text-background">
                      {o.id === "audio" ? (
                        <Mic />
                      ) : o.id === "green-screen" ? (
                        <Video />
                      ) : (
                        <Camera />
                      )}
                    </div>
                    <h2 className="font-display text-2xl">
                      <EditableText id={`studio.option.${i}.title`}>{o.title}</EditableText>
                    </h2>
                    <p className="mt-2 text-sm text-muted-foreground">
                      <EditableText id={`studio.option.${i}.desc`} multiline>
                        {o.desc}
                      </EditableText>
                    </p>
                    <div className="mt-4 text-sm text-accent">
                      From ₹
                      <EditableText id={`studio.option.${i}.base`}>{String(o.base)}</EditableText>
                    </div>
                  </button>
                ))}
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Option
                  title="Gear"
                  items={
                    [
                      ["client-gear", "Client gear +₹0"],
                      ["trendora-gear", "Trendora gear +₹2,500"],
                    ] as const
                  }
                  value={gear}
                  setValue={setGear}
                />
                <Option
                  title="Editing"
                  items={
                    [
                      ["shoot-only", "Shoot only +₹0"],
                      ["basic-edit", "Basic edit +₹2,999"],
                      ["premium-edit", "Premium edit +₹6,999"],
                    ] as const
                  }
                  value={edit}
                  setValue={setEdit}
                />
              </div>
            </div>
            <form
              onSubmit={submit}
              className="rounded-3xl border border-border bg-card p-6 shadow-elevated"
            >
              <div className="mb-5 flex items-center gap-2 font-display text-2xl">
                <Scissors className="text-accent" />{" "}
                <EditableText id="studio.form.title">Confirm interest</EditableText>
              </div>
              <div className="mb-5 rounded-2xl bg-cream p-5">
                <div className="text-xs uppercase tracking-[0.25em] text-accent">
                  Estimated total
                </div>
                <div className="mt-2 font-display text-5xl">₹{total.toLocaleString("en-IN")}</div>
              </div>
              <div className="space-y-3">
                <input
                  required
                  placeholder="Full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-accent"
                />
                <input
                  required
                  type="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-accent"
                />
                <input
                  placeholder="Phone / WhatsApp"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-accent"
                />
                <textarea
                  placeholder="Shoot goals / date / notes"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="h-24 w-full resize-none rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-accent"
                />
              </div>
              <button
                disabled={saving}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm text-background hover:bg-accent disabled:opacity-60"
              >
                {saving ? (
                  <Loader2 className="animate-spin" size={15} />
                ) : (
                  <MessageCircle size={15} />
                )}{" "}
                Book on WhatsApp
              </button>
            </form>
          </div>
        </div>
      </section>
    </PageChrome>
  );
}

function Option<T extends string>({
  title,
  items,
  value,
  setValue,
}: {
  title: string;
  items: readonly (readonly [T, string])[];
  value: T;
  setValue: (v: T) => void;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
      <h3 className="mb-3 font-display text-xl">{title}</h3>
      {items.map(([id, label]) => (
        <button
          key={id}
          type="button"
          onClick={() => setValue(id)}
          className={`mb-2 flex w-full items-center gap-2 rounded-xl border px-3 py-2 text-left text-sm ${value === id ? "border-accent" : "border-border"}`}
        >
          <Check size={14} className={value === id ? "text-accent" : "text-muted-foreground"} />
          {label}
        </button>
      ))}
    </div>
  );
}
