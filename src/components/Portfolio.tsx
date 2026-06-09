import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import { EditableText } from "./EditableText";
import { EditableImage } from "./EditableImage";
import { EditableVideo } from "./EditableVideo";
import { Play, X } from "lucide-react";
import p1 from "@/assets/portfolio-1.jpg";
import p2 from "@/assets/portfolio-2.jpg";
import p3 from "@/assets/portfolio-3.jpg";
import p4 from "@/assets/portfolio-4.jpg";
import p5 from "@/assets/portfolio-5.jpg";

const projects = [
  { img: p1, title: "Maison Auré", cat: "Spirits · Brand Film", year: "2025" },
  { img: p2, title: "Solène Atelier", cat: "Fashion · Campaign", year: "2025" },
  { img: p3, title: "The Marlowe Hotel", cat: "Hospitality · Identity", year: "2024" },
  { img: p4, title: "Lumea Skincare", cat: "Beauty · Launch", year: "2024" },
  { img: p5, title: "Northwood Studios", cat: "Production · Reel Series", year: "2025" },
];

function ProjectCard({
  p,
  i,
  onOpen,
}: {
  p: (typeof projects)[number];
  i: number;
  onOpen: () => void;
}) {
  return (
    <article
      onClick={onOpen}
      className="group snap-card relative h-[66vh] w-[82vw] shrink-0 cursor-pointer overflow-hidden rounded-3xl shadow-elevated sm:w-[58vw] md:h-[70vh] md:w-[55vw] lg:w-[42vw]"
    >
      <EditableImage
        id={`portfolio.${i}.img`}
        folder="portfolio"
        fallbackSrc={p.img}
        alt={p.title}
        className="absolute inset-0 transition-all duration-[1200ms] ease-out group-hover:scale-110"
      />
      <EditableVideo
        id={`portfolio.${i}.video`}
        poster={p.img}
        className="absolute inset-0 opacity-0 transition-all duration-700 group-hover:opacity-100"
      />
      <div className="pointer-events-none absolute inset-0 opacity-0 backdrop-blur-[2px] transition-opacity duration-700 group-hover:opacity-100" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/30 to-transparent" />
      <div className="absolute left-5 top-5 font-display text-sm text-background/70 md:left-6 md:top-6">
        0{i + 1} / 0{projects.length}
      </div>
      <div className="absolute right-5 top-5 rounded-full border border-background/30 bg-background/10 px-3 py-1 text-[10px] uppercase tracking-widest text-background/80 backdrop-blur md:right-6 md:top-6">
        <EditableText id={`portfolio.${i}.year`}>{p.year}</EditableText>
      </div>
      <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
        <div className="text-[11px] uppercase tracking-[0.25em] text-accent">
          <EditableText id={`portfolio.${i}.cat`}>{p.cat}</EditableText>
        </div>
        <h3 className="mt-3 font-display text-2xl leading-tight md:text-5xl">
          <EditableText id={`portfolio.${i}.title`}>{p.title}</EditableText>
        </h3>
        <div className="mt-4 inline-flex items-center gap-2 text-sm text-background/80 transition-all group-hover:text-accent">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-background/15 backdrop-blur">
            <Play size={12} fill="currentColor" />
          </span>
          <EditableText id={`portfolio.${i}.open`}>Play preview</EditableText>
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </div>
      </div>
    </article>
  );
}

function EndCard() {
  return (
    <div className="snap-card flex h-[70vh] w-[85vw] shrink-0 flex-col items-start justify-end rounded-3xl border border-background/15 p-8 sm:w-[60vw] md:w-[55vw] lg:w-[40vw] lg:p-12">
      <div className="text-xs uppercase tracking-[0.25em] text-accent">
        <EditableText id="portfolio.end.eyebrow">Next chapter</EditableText>
      </div>
      <h3 className="mt-4 font-display text-3xl leading-tight md:text-5xl">
        <EditableText id="portfolio.end.title">Your brand, on the next reel.</EditableText>
      </h3>
      <a
        href="#contact"
        className="mt-8 inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 text-sm text-accent-foreground transition-all hover:bg-background hover:text-foreground"
      >
        <EditableText id="portfolio.end.cta">Start the conversation →</EditableText>
      </a>
    </div>
  );
}

function PortfolioHeader() {
  return (
    <div className="px-6 pt-24 md:pt-32">
      <div className="mx-auto flex max-w-7xl items-end justify-between gap-8">
        <div>
          <div className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-accent">
            <span className="h-px w-10 bg-accent" />
            <EditableText id="portfolio.eyebrow">Selected Work</EditableText>
          </div>
          <h2 className="font-display text-[clamp(2rem,5vw,4.5rem)] leading-[1.05] tracking-tight">
            <EditableText id="portfolio.title.a" as="span">
              A reel of{" "}
            </EditableText>
            <em className="text-gradient-bronze">
              <EditableText id="portfolio.title.b" as="span">
                ascensions
              </EditableText>
            </em>
            .
          </h2>
        </div>
        <div className="hidden text-right md:block">
          <div className="text-xs uppercase tracking-[0.25em] text-background/50">Swipe →</div>
          <div className="mt-2 text-sm text-background/70">
            <EditableText id="portfolio.hint">Drag through the studio reel</EditableText>
          </div>
        </div>
      </div>
    </div>
  );
}

// MOBILE — native scroll-snap carousel. No scroll hijack.
function PortfolioMobile() {
  const [selected, setSelected] = useState<number | null>(null);
  return (
    <section id="portfolio" className="relative bg-foreground py-16 text-background">
      <PortfolioHeader />
      <div className="snap-row mt-10 flex gap-5 overflow-x-auto px-6 pb-8 [scroll-snap-stop:always]">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} p={p} i={i} onOpen={() => setSelected(i)} />
        ))}
        <EndCard />
      </div>
      <div className="px-6 pb-2 text-center text-[10px] uppercase tracking-[0.3em] text-background/50">
        ← swipe to explore →
      </div>
      <PortfolioPreview selected={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

// DESKTOP — native horizontal reel, easier than scroll-hijack
function PortfolioDesktop() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="portfolio" className="relative bg-foreground py-16 text-background md:py-24">
      <PortfolioHeader />
      <div className="snap-row mt-12 flex gap-8 overflow-x-auto px-6 pb-10 md:px-16">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            onClick={() => setSelected(i)}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="group snap-card relative h-[70vh] w-[78vw] shrink-0 cursor-pointer overflow-hidden rounded-3xl shadow-elevated md:w-[55vw] lg:w-[42vw]"
            data-cursor="hover"
          >
            <EditableImage
              id={`portfolio.${i}.img`}
              folder="portfolio"
              fallbackSrc={p.img}
              alt={p.title}
              className="absolute inset-0 transition-all duration-[1200ms] ease-out group-hover:scale-110"
            />
            <EditableVideo
              id={`portfolio.${i}.video`}
              poster={p.img}
              className="absolute inset-0 opacity-0 transition-all duration-700 group-hover:opacity-100"
            />
            <div className="pointer-events-none absolute inset-0 opacity-0 backdrop-blur-[2px] transition-opacity duration-700 group-hover:opacity-100" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/30 to-transparent" />
            <div className="absolute left-6 top-6 font-display text-sm text-background/70">
              0{i + 1} / 0{projects.length}
            </div>
            <div className="absolute right-6 top-6 rounded-full border border-background/30 bg-background/10 px-3 py-1 text-[10px] uppercase tracking-widest text-background/80 backdrop-blur">
              <EditableText id={`portfolio.${i}.year`}>{p.year}</EditableText>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-8">
              <div className="text-[11px] uppercase tracking-[0.25em] text-accent">
                <EditableText id={`portfolio.${i}.cat`}>{p.cat}</EditableText>
              </div>
              <h3 className="mt-3 font-display text-3xl leading-tight md:text-5xl">
                <EditableText id={`portfolio.${i}.title`}>{p.title}</EditableText>
              </h3>
              <div className="mt-5 inline-flex items-center gap-2 text-sm text-background/80 transition-all group-hover:text-accent">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-background/15 backdrop-blur">
                  <Play size={12} fill="currentColor" />
                </span>
                <EditableText id={`portfolio.${i}.open`}>Play preview</EditableText>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </div>
            </div>
          </motion.article>
        ))}
        <EndCard />
      </div>
      <PortfolioPreview selected={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

function PortfolioPreview({ selected, onClose }: { selected: number | null; onClose: () => void }) {
  const p = selected === null ? null : projects[selected];
  return (
    <AnimatePresence>
      {p && selected !== null && (
        <motion.div
          className="fixed inset-0 z-[130] flex items-center justify-center bg-foreground/80 p-4 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            onClick={onClose}
            className="absolute right-5 top-5 rounded-full bg-background p-3 text-foreground"
          >
            <X size={18} />
          </button>
          <motion.div
            initial={{ scale: 0.92, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.96, y: 20 }}
            className="relative aspect-video w-full max-w-5xl overflow-hidden rounded-3xl shadow-elevated"
          >
            <EditableImage
              id={`portfolio.${selected}.img`}
              folder="portfolio"
              fallbackSrc={p.img}
              alt={p.title}
              className="absolute inset-0"
            />
            <EditableVideo
              id={`portfolio.${selected}.video`}
              poster={p.img}
              className="absolute inset-0"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/90 to-transparent p-6 text-background">
              <div className="text-xs uppercase tracking-[0.25em] text-accent">
                <EditableText id={`portfolio.${selected}.cat`}>{p.cat}</EditableText>
              </div>
              <h3 className="mt-2 font-display text-4xl">
                <EditableText id={`portfolio.${selected}.title`}>{p.title}</EditableText>
              </h3>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Portfolio() {
  const mobile = useIsMobile();
  return mobile ? <PortfolioMobile /> : <PortfolioDesktop />;
}
