import { useState } from "react";
import { motion } from "framer-motion";
import {
  Camera,
  Film,
  Sparkles,
  Package,
  Globe,
  Megaphone,
  PenTool,
  TrendingUp,
} from "lucide-react";
import { ServiceDetailDialog, type ServiceDetail } from "./ServiceDetailDialog";
import { openStrategyCall } from "@/lib/dialogBus";
import { EditableText } from "./EditableText";

const services: (ServiceDetail & { d: string })[] = [
  {
    icon: Sparkles,
    title: "Social Media Management",
    tagline: "End-to-end channel ownership",
    d: "End-to-end channel ownership with cinematic monthly content systems.",
    what: "We run your brand's social presence as if it were our own — strategy, content, posting, community, and reporting under one roof.",
    how: [
      "Monthly content calendars built around your brand pillars",
      "Cinematic shoots, reels, and graphics produced in-studio",
      "Community management and DM funnels that convert",
      "Monthly analytics & growth reviews with the founder",
    ],
    works: ["Maison Auré", "Solène Atelier", "Lumea Skincare"],
  },
  {
    icon: Film,
    title: "Reel Editing",
    tagline: "Story-led short-form that converts",
    d: "Story-led short-form built to stop scrolls and convert attention.",
    what: "High-retention short-form videos crafted with cinematic pacing, sound design, and platform-native hooks.",
    how: [
      "Hook-first scripting that earns the second second",
      "Color grading, sound design, and motion polish",
      "Format adaptation for Reels, Shorts, and TikTok",
      "Caption + cover design optimised for CTR",
    ],
    works: ["Northwood Reel Series", "Lumea Launch", "Marlowe Hospitality"],
  },
  {
    icon: PenTool,
    title: "Brand Identity",
    tagline: "Logos, type, and visual systems",
    d: "Logos, type systems, palettes — the full visual language.",
    what: "A complete visual language — logo, type, color, motion, and guidelines — that your whole team can defend and extend.",
    how: [
      "Discovery + positioning workshops",
      "Logo and wordmark exploration",
      "Type, color, motion, and photography direction",
      "A brand book your team will actually use",
    ],
    works: ["The Marlowe Hotel", "Maison Auré", "Northwood Studios"],
  },
  {
    icon: Camera,
    title: "Product Shoots",
    tagline: "Editorial-grade product imagery",
    d: "Editorial-grade photography that makes products feel inevitable.",
    what: "Studio-grade photography built for e-commerce, campaigns, and PR — shot to make your product feel inevitable.",
    how: [
      "Concept and moodboard development",
      "Studio + on-location shoots with stylists",
      "Editorial retouching and color science",
      "Asset packs sized for every channel",
    ],
    works: ["Lumea Skincare", "Solène Atelier", "Maison Auré"],
  },
  {
    icon: Globe,
    title: "Website Design",
    tagline: "Premium digital flagships",
    d: "Premium digital flagships engineered for trust and conversion.",
    what: "Cinematic, conversion-focused websites built to be your brand's permanent flagship — not a brochure.",
    how: [
      "UX architecture mapped to your funnel",
      "Custom motion and interaction design",
      "Performance-tuned, SEO-friendly build",
      "Launch + CRO support post-go-live",
    ],
    works: ["The Marlowe Hotel", "Northwood Studios", "Trendora Studios"],
  },
  {
    icon: Megaphone,
    title: "Ad Creatives",
    tagline: "Performance-tested visuals",
    d: "Performance-tested visuals that scale with your spend.",
    what: "Creative built specifically for paid — variants, hooks, and angles iteratively tested against your funnel.",
    how: [
      "Creative strategy mapped to your offers",
      "Static + video ad variants per audience",
      "Iterative testing with weekly creative drops",
      "Reporting on CTR, CPA, and creative fatigue",
    ],
    works: ["Lumea Skincare", "Maison Auré", "Solène Atelier"],
  },
  {
    icon: Package,
    title: "Content Strategy",
    tagline: "Editorial systems that compound",
    d: "Editorial calendars, hooks, and narrative arcs that compound.",
    what: "An always-on editorial system — pillars, narratives, hooks, and arcs — that turns content into compounding authority.",
    how: [
      "Audience and competitor research",
      "Quarterly content pillars and narrative arcs",
      "Hook library and weekly editorial briefs",
      "Performance review + monthly recalibration",
    ],
    works: ["Northwood Studios", "Marlowe Hotel", "Maison Auré"],
  },
  {
    icon: TrendingUp,
    title: "Growth Consulting",
    tagline: "Founder-level direction",
    d: "Founder-level direction on positioning, distribution, and offers.",
    what: "Strategic partnership with the founder on positioning, offer design, channel mix, and the next 12 months of growth.",
    how: [
      "Brand and offer diagnostic",
      "Channel + funnel architecture",
      "Quarterly OKRs and growth experiments",
      "Monthly founder strategy calls",
    ],
    works: ["Early-stage DTC", "Hospitality groups", "Premium B2B"],
  },
];

export function Services() {
  const [active, setActive] = useState<ServiceDetail | null>(null);

  return (
    <section id="services" className="relative px-6 py-32 md:py-40">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9 }}
          className="mb-20 max-w-3xl"
        >
          <div className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-accent">
            <span className="h-px w-10 bg-accent" />
            <EditableText id="services.eyebrow">Services</EditableText>
          </div>
          <h2 className="font-display text-[clamp(2rem,5vw,4.5rem)] leading-[1.05] tracking-tight">
            <EditableText id="services.title.a" as="span">
              A complete creative{" "}
            </EditableText>
            <em className="text-gradient-bronze">
              <EditableText id="services.title.b" as="span">
                operating system
              </EditableText>
            </em>
            .
          </h2>
          <p className="mt-4 text-sm text-muted-foreground">
            <EditableText id="services.subtitle" multiline>
              Tap any service to see what it is, how we deliver it, and recent work.
            </EditableText>
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const Icon = s.icon!;
            return (
              <motion.button
                type="button"
                onClick={() => setActive(s)}
                key={s.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -28 : 28, y: 24, scale: 0.96 }}
                whileInView={{ opacity: 1, x: 0, y: -4, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: (i % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 text-left shadow-soft transition-all duration-500 hover:border-accent/50 hover:shadow-elevated"
                data-cursor="hover"
              >
                <div
                  className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: "var(--gradient-glow)" }}
                />
                <div className="relative">
                  <div className="mb-8 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-foreground text-background transition-all duration-500 group-hover:bg-accent group-hover:rotate-[-6deg]">
                    <Icon size={20} strokeWidth={1.6} />
                  </div>
                  <h3 className="font-display text-xl leading-tight text-foreground">
                    <EditableText id={`service.${i}.title`}>{s.title}</EditableText>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    <EditableText id={`service.${i}.desc`} multiline>
                      {s.d}
                    </EditableText>
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-xs uppercase tracking-widest text-accent opacity-70 transition-opacity duration-500 group-hover:opacity-100">
                    <EditableText id={`service.${i}.learn`}>Learn more →</EditableText>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      <ServiceDetailDialog
        detail={active}
        onClose={() => setActive(null)}
        onBook={openStrategyCall}
      />
    </section>
  );
}
