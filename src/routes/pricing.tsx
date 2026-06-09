import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, BadgePercent, Check, Flame } from "lucide-react";
import { PageChrome } from "@/components/PageChrome";
import { EditableText } from "@/components/EditableText";
import { pricingPlans } from "@/lib/offerContent";

const WA = "918619839601";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing Plans — Trendora Studios" },
      {
        name: "description",
        content:
          "Editable social media, branding, and content packages from Trendora Studios with WhatsApp booking.",
      },
    ],
  }),
  component: PricingPage,
});

function PricingPage() {
  return (
    <PageChrome>
      <section className="min-h-screen px-6 pb-24 pt-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-accent">
              <Flame size={14} /> <EditableText id="pricing.eyebrow">Premium packages</EditableText>
            </div>
            <h1 className="font-display text-[clamp(2.5rem,7vw,6rem)] leading-none">
              <EditableText id="pricing.title">Pick the growth engine.</EditableText>
            </h1>
            <p className="mt-5 text-lg text-muted-foreground">
              <EditableText id="pricing.subtitle" multiline>
                Offer-led plans designed like ecommerce drops — easy to compare, urgent to book, and
                fully editable in Admin Mode.
              </EditableText>
            </p>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {pricingPlans.map((p, i) => {
              const text = encodeURIComponent(
                `Hey Trendora Studios, we are interested in this package of yours: ${p.name}. We would like to know more about it.`,
              );
              return (
                <article
                  key={p.name}
                  className="relative overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-soft transition-all hover:-translate-y-1 hover:shadow-elevated"
                >
                  <div className="absolute right-5 top-5 inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-[10px] uppercase tracking-widest text-accent-foreground">
                    <BadgePercent size={12} />{" "}
                    <EditableText id={`pricing.${i}.off`}>{p.off}</EditableText>
                  </div>
                  <div className="text-xs uppercase tracking-[0.25em] text-accent">
                    <EditableText id={`pricing.${i}.badge`}>{p.badge}</EditableText>
                  </div>
                  <h2 className="mt-5 font-display text-4xl">
                    <EditableText id={`pricing.${i}.name`}>{p.name}</EditableText>
                  </h2>
                  <div className="mt-4 font-display text-5xl text-foreground">
                    <EditableText id={`pricing.${i}.price`}>{p.price}</EditableText>
                  </div>
                  <p className="mt-4 min-h-14 text-sm leading-relaxed text-muted-foreground">
                    <EditableText id={`pricing.${i}.desc`} multiline>
                      {p.desc}
                    </EditableText>
                  </p>
                  <ul className="mt-7 space-y-3">
                    {p.features.map((f, j) => (
                      <li key={f} className="flex gap-3 text-sm">
                        <Check size={16} className="mt-0.5 text-accent" />{" "}
                        <EditableText id={`pricing.${i}.feature.${j}`}>{f}</EditableText>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`https://wa.me/${WA}?text=${text}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm text-background hover:bg-accent"
                  >
                    <EditableText id={`pricing.${i}.cta`}>Book this package</EditableText>{" "}
                    <ArrowUpRight size={15} />
                  </a>
                </article>
              );
            })}
          </div>
          <div className="mt-10 text-center">
            <Link to="/studio" className="text-sm text-muted-foreground hover:text-accent">
              Need studio shooting instead? View studio packages →
            </Link>
          </div>
        </div>
      </section>
    </PageChrome>
  );
}
