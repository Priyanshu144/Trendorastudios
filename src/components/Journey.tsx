import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { Trophy } from "lucide-react";
import { EditableText } from "./EditableText";
import { useIsMobile } from "@/hooks/use-mobile";

const stages = [
  { n: "01", t: "Startup", d: "Raw potential, undefined voice." },
  { n: "02", t: "Growth", d: "Consistent presence, first traction." },
  { n: "03", t: "Visibility", d: "Recognized, shareable, talked about." },
  { n: "04", t: "Authority", d: "The reference in your category." },
  { n: "05", t: "Success", d: "Premium pricing, inbound demand." },
];

type WindowWithWebkitAudio = Window &
  typeof globalThis & {
    webkitAudioContext?: typeof AudioContext;
  };

function celebrate() {
  const fire = (particleRatio: number, opts: confetti.Options) =>
    confetti({
      origin: { y: 0.7 },
      colors: ["#c9954c", "#e8c07a", "#8b6f5e", "#ffffff", "#1a1a1a"],
      ...opts,
      particleCount: Math.floor(220 * particleRatio),
    });
  fire(0.25, { spread: 26, startVelocity: 55 });
  fire(0.2, { spread: 60 });
  fire(0.35, { spread: 100, decay: 0.91, scalar: 0.9 });
  fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
  fire(0.1, { spread: 120, startVelocity: 45 });
}

function JourneyHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.9 }}
      className="mb-16 max-w-3xl"
    >
      <div className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-accent">
        <span className="h-px w-10 bg-accent" />
        <EditableText id="journey.eyebrow">Client Transformation Journey</EditableText>
      </div>
      <h2 className="font-display text-[clamp(2rem,5vw,4.5rem)] leading-[1.05] tracking-tight">
        <EditableText id="journey.title.a" as="span">
          Five stages of an{" "}
        </EditableText>
        <em className="text-gradient-bronze">
          <EditableText id="journey.title.b" as="span">
            ascent
          </EditableText>
        </em>
        .
      </h2>
      <p className="mt-6 max-w-xl text-lg text-muted-foreground">
        <EditableText id="journey.subtitle" multiline>
          Every brand we partner with climbs the same staircase — from quiet beginnings to category
          authority.
        </EditableText>
      </p>
    </motion.div>
  );
}

// MOBILE — animated vertical 1→5 path that draws as you scroll, celebration at "Success"
function JourneyMobile() {
  const containerRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const [fired, setFired] = useState(false);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 80%"],
  });
  const pathProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    if (!successRef.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !fired) {
          setFired(true);
          celebrate();
          try {
            const AudioContextClass =
              window.AudioContext || (window as WindowWithWebkitAudio).webkitAudioContext;
            if (!AudioContextClass) return;
            const ctx = new AudioContextClass();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.frequency.value = 880;
            gain.gain.setValueAtTime(0.2, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.3);
            osc.start();
            osc.stop(ctx.currentTime + 0.3);
          } catch {
            // Celebration audio is optional and may be blocked by the browser.
          }
        }
      },
      { threshold: 0.6 },
    );
    io.observe(successRef.current);
    return () => io.disconnect();
  }, [fired]);

  return (
    <section id="journey" className="relative px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <JourneyHeader />

        <div ref={containerRef} className="relative pl-14">
          {/* Vertical animated path */}
          <svg
            className="pointer-events-none absolute left-5 top-2 h-full w-2"
            viewBox="0 0 8 1000"
            preserveAspectRatio="none"
            aria-hidden
          >
            <line
              x1="4"
              y1="0"
              x2="4"
              y2="1000"
              stroke="oklch(0.62 0.115 55 / 0.15)"
              strokeWidth="2"
              strokeDasharray="4 6"
            />
            <motion.line
              x1="4"
              y1="0"
              x2="4"
              y2="1000"
              stroke="url(#bronzeStroke)"
              strokeWidth="3"
              strokeLinecap="round"
              style={{ pathLength: pathProgress }}
            />
            <defs>
              <linearGradient id="bronzeStroke" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.78 0.08 65)" />
                <stop offset="100%" stopColor="oklch(0.45 0.1 50)" />
              </linearGradient>
            </defs>
          </svg>

          {stages.map((s, i) => {
            const last = i === stages.length - 1;
            return (
              <motion.div
                key={s.n}
                ref={last ? successRef : undefined}
                initial={{ opacity: 0, x: -20, scale: 0.95 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative mb-6 last:mb-0"
              >
                {/* Number dot on the path */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                  className={`absolute -left-[42px] top-5 flex h-9 w-9 items-center justify-center rounded-full text-[11px] font-display tracking-wider shadow-elevated ${
                    last
                      ? "bg-accent text-accent-foreground ring-4 ring-accent/30"
                      : "bg-foreground text-background"
                  }`}
                >
                  {last ? <Trophy size={14} /> : s.n}
                </motion.div>

                <motion.div
                  animate={
                    last && fired
                      ? {
                          scale: [1, 1.08, 1],
                          boxShadow: [
                            "0 0 0 0 rgba(0,0,0,0)",
                            "0 0 0 12px oklch(0.62 0.115 55 / 0.25)",
                            "0 0 0 0 rgba(0,0,0,0)",
                          ],
                        }
                      : {}
                  }
                  transition={last && fired ? { duration: 1.2, ease: "easeOut" } : {}}
                  className={`overflow-hidden rounded-2xl border p-5 transition-all ${
                    last
                      ? "border-accent bg-foreground text-background shadow-elevated"
                      : "border-border bg-card"
                  }`}
                >
                  <div className={`font-display text-xs ${last ? "text-accent" : "text-accent"}`}>
                    {s.n}
                  </div>
                  <div className="mt-3 font-display text-2xl leading-tight">
                    <EditableText id={`journey.${i}.t`}>{s.t}</EditableText>
                  </div>
                  <div
                    className={`mt-2 text-sm ${last ? "text-background/70" : "text-muted-foreground"}`}
                  >
                    <EditableText id={`journey.${i}.d`} multiline>
                      {s.d}
                    </EditableText>
                  </div>

                  {last && fired && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent/20 px-3 py-1.5 text-[10px] uppercase tracking-[0.25em] text-accent"
                    >
                      <span>🎉</span> You've reached the summit
                    </motion.div>
                  )}
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// DESKTOP — original staircase
function JourneyDesktop() {
  return (
    <section id="journey" className="relative overflow-hidden px-6 py-32 md:py-40">
      <div className="mx-auto max-w-7xl">
        <JourneyHeader />

        <div className="relative">
          <div className="grid grid-cols-1 gap-x-6 gap-y-6 md:grid-cols-5 md:gap-x-4">
            {stages.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
                style={{ marginTop: `${i * 24}px` }}
              >
                <div
                  className={`group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:shadow-elevated md:p-7 ${
                    i === stages.length - 1 ? "bg-foreground text-background" : ""
                  }`}
                >
                  <div className="font-display text-xs text-accent">{s.n}</div>
                  <div className="mt-6 font-display text-2xl leading-tight md:text-3xl">
                    <EditableText id={`journey.${i}.t`}>{s.t}</EditableText>
                  </div>
                  <div
                    className={`mt-2 text-sm ${i === stages.length - 1 ? "text-background/70" : "text-muted-foreground"}`}
                  >
                    <EditableText id={`journey.${i}.d`} multiline>
                      {s.d}
                    </EditableText>
                  </div>

                  <svg viewBox="0 0 100 30" className="mt-6 h-8 w-full">
                    <motion.path
                      d={`M0 ${28 - i * 4} Q 30 ${20 - i * 3}, 50 ${15 - i * 2.5} T 100 ${5 - i * 0.5}`}
                      stroke="oklch(0.62 0.115 55)"
                      strokeWidth="1.5"
                      fill="none"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.3 + i * 0.1 }}
                    />
                  </svg>
                </div>

                {i < stages.length - 1 && (
                  <div className="absolute right-[-14px] top-1/2 hidden -translate-y-1/2 md:block">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M3 10h14m0 0l-5-5m5 5l-5 5"
                        stroke="oklch(0.62 0.115 55)"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Journey() {
  const mobile = useIsMobile();
  return mobile ? <JourneyMobile /> : <JourneyDesktop />;
}
