import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { TrendoraMark } from "./TrendoraLogo";
import { EditableText } from "./EditableText";
import { EditableImage } from "./EditableImage";
import { openStrategyCall } from "@/lib/dialogBus";
import heroImg from "@/assets/hero-staircase.jpg";
import p1 from "@/assets/portfolio-1.jpg";
import p2 from "@/assets/portfolio-2.jpg";
import p3 from "@/assets/portfolio-3.jpg";
import p4 from "@/assets/portfolio-4.jpg";
import p5 from "@/assets/portfolio-5.jpg";

const SLIDES = [
  { src: heroImg, caption: "The Ascent — Vol. III" },
  { src: p1, caption: "Maison Auré — Brand Film" },
  { src: p2, caption: "Solène Atelier — Campaign" },
  { src: p3, caption: "The Marlowe — Identity" },
  { src: p4, caption: "Lumea — Launch Reel" },
  { src: p5, caption: "Northwood — Reel Series" },
];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % SLIDES.length), 4200);
    return () => clearInterval(t);
  }, []);

  const goToWork = () => {
    document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="top"
      ref={ref}
      className="relative grain min-h-screen overflow-hidden gradient-cinematic"
    >
      {/* Aesthetic giant logo watermark */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 0.07, scale: 1 }}
        transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <TrendoraMark size={520} animated={false} />
      </motion.div>

      {/* Floating particles */}
      <div className="pointer-events-none absolute inset-0">
        {Array.from({ length: 18 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-1 w-1 rounded-full bg-accent/40"
            style={{ left: `${(i * 53) % 100}%`, top: `${(i * 37) % 100}%` }}
            animate={{ y: [0, -30, 0], opacity: [0.2, 0.7, 0.2] }}
            transition={{
              duration: 4 + (i % 5),
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Background glow */}
      <motion.div
        style={{ y: y2 }}
        className="absolute -right-40 top-20 h-[600px] w-[600px] rounded-full opacity-50"
        aria-hidden
      >
        <div className="h-full w-full" style={{ background: "var(--gradient-glow)" }} />
      </motion.div>
      <motion.div
        style={{ y: y1 }}
        className="absolute -left-40 bottom-0 h-[500px] w-[500px] rounded-full opacity-40"
        aria-hidden
      >
        <div className="h-full w-full" style={{ background: "var(--gradient-glow)" }} />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-stretch justify-center gap-10 px-6 pt-28 pb-16 lg:flex-row lg:items-center lg:gap-16"
      >
        {/* Left: Copy */}
        <div className="flex-1 min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex max-w-full items-center gap-3 rounded-full border border-accent/30 bg-cream/60 px-4 py-2 backdrop-blur-sm"
          >
            <TrendoraMark size={22} animated />
            <EditableText
              id="hero.eyebrow"
              className="truncate text-[10px] uppercase tracking-[0.25em] text-muted-foreground sm:text-xs"
            >
              A Cinematic Creative Studio
            </EditableText>
          </motion.div>

          <h1 className="font-display text-[clamp(2.25rem,6.5vw,6rem)] leading-[0.98] tracking-tight text-foreground">
            <EditableText id="hero.title.line1" as="span" className="block">
              Turning Brands
            </EditableText>
            <span className="block">
              <em className="not-italic">
                <EditableText id="hero.title.line2a" as="span">
                  Into{" "}
                </EditableText>
              </em>
              <EditableText
                id="hero.title.line2b"
                as="span"
                className="text-gradient-bronze italic"
              >
                Trends.
              </EditableText>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.8 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl"
          >
            <EditableText id="hero.subtitle" multiline>
              We create cinematic content, modern branding, and social media systems that help
              businesses dominate attention online.
            </EditableText>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15, duration: 0.8 }}
            className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <button
              type="button"
              onClick={goToWork}
              className="group inline-flex items-center gap-3 rounded-full bg-foreground px-6 py-3.5 text-sm tracking-wide text-background shadow-elevated transition-all hover:scale-[1.02] hover:bg-accent hover:shadow-glow sm:px-7 sm:py-4"
            >
              <EditableText id="hero.cta.primary">Portfolio</EditableText>
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:rotate-45"
              />
            </button>
            <button
              type="button"
              onClick={openStrategyCall}
              className="group inline-flex items-center gap-3 rounded-full border border-foreground/20 bg-cream/60 px-6 py-3.5 text-sm tracking-wide text-foreground backdrop-blur-sm transition-all hover:border-accent hover:bg-cream sm:px-7 sm:py-4"
            >
              <span className="grid h-6 w-6 place-items-center rounded-full bg-accent text-accent-foreground">
                <Play size={11} fill="currentColor" />
              </span>
              <EditableText id="hero.cta.secondary">Book A Strategy Call</EditableText>
            </button>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 1 }}
            className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-border pt-6 sm:gap-6 sm:pt-8"
          >
            {[
              { id: "stat1.v", v: "120+", id2: "stat1.l", l: "Brands scaled" },
              { id: "stat2.v", v: "1.2B", id2: "stat2.l", l: "Views generated" },
              { id: "stat3.v", v: "9.4×", id2: "stat3.l", l: "Avg. growth" },
            ].map((s) => (
              <div key={s.id}>
                <EditableText
                  id={s.id}
                  as="div"
                  className="font-display text-2xl text-foreground sm:text-3xl md:text-4xl"
                >
                  {s.v}
                </EditableText>
                <EditableText
                  id={s.id2}
                  as="div"
                  className="mt-1 text-[10px] uppercase tracking-widest text-muted-foreground sm:text-xs"
                >
                  {s.l}
                </EditableText>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: Cinematic slideshow card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex-1 lg:mt-0"
        >
          <motion.div
            style={{ scale }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) setIdx((i) => (i + 1) % SLIDES.length);
              else if (info.offset.x > 60) setIdx((i) => (i - 1 + SLIDES.length) % SLIDES.length);
            }}
            className="relative mx-auto aspect-[4/5] w-full max-w-md cursor-grab touch-pan-y overflow-hidden rounded-3xl shadow-elevated active:cursor-grabbing lg:max-w-none"
          >
            <AnimatePresence mode="sync">
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <EditableImage
                  id={`hero.slide.${idx}`}
                  folder="hero"
                  fallbackSrc={SLIDES[idx].src}
                  alt={SLIDES[idx].caption}
                  className="h-full w-full"
                />
              </motion.div>
            </AnimatePresence>

            {/* Film strip perforations overlay */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex w-5 flex-col justify-around bg-foreground/85 px-1 sm:w-6 sm:px-1.5">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="aspect-square w-full rounded-sm bg-cream/90" />
              ))}
            </div>
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 flex w-5 flex-col justify-around bg-foreground/85 px-1 sm:w-6 sm:px-1.5">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="aspect-square w-full rounded-sm bg-cream/90" />
              ))}
            </div>

            {/* Slide indicators */}
            <div className="absolute left-0 right-0 top-4 z-20 flex justify-center gap-1.5">
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  aria-label={`Slide ${i + 1}`}
                  className={`h-1 rounded-full transition-all ${
                    i === idx ? "w-6 bg-accent" : "w-3 bg-background/40 hover:bg-background/70"
                  }`}
                />
              ))}
            </div>

            {/* Floating caption */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-4 left-6 right-6 z-20 glass rounded-2xl p-4 sm:bottom-6 sm:left-10 sm:right-10 sm:p-5"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                    Now playing
                  </div>
                  <div className="mt-1 truncate font-display text-base text-foreground sm:text-lg">
                    <EditableText id={`hero.slide.${idx}.caption`}>
                      {SLIDES[idx].caption}
                    </EditableText>
                  </div>
                </div>
                <button
                  onClick={goToWork}
                  aria-label="See portfolio"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-colors hover:bg-accent sm:h-11 sm:w-11"
                >
                  <Play size={14} fill="currentColor" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          <span>Scroll</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-8 w-px bg-gradient-to-b from-accent to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
}
