import { motion } from "framer-motion";
import { EditableText } from "./EditableText";

const steps = [
  {
    n: "01",
    t: "Discovery",
    d: "We immerse in your brand, audience, and ambition. Audits, interviews, competitive teardowns.",
  },
  {
    n: "02",
    t: "Direction",
    d: "Positioning, narrative, and a cinematic visual world your team will defend.",
  },
  {
    n: "03",
    t: "Production",
    d: "Editorial shoots, films, identity systems, and content engineered to compound.",
  },
  {
    n: "04",
    t: "Distribution",
    d: "Channel-native rollout with measurement on attention, growth, and conversion.",
  },
  {
    n: "05",
    t: "Optimization",
    d: "Monthly cycles of refinement — turning learning into lasting authority.",
  },
];

export function Process() {
  return (
    <section id="process" className="relative bg-cream/50 px-6 py-32 md:py-40">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9 }}
          className="mb-20 grid gap-10 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-accent">
              <span className="h-px w-10 bg-accent" />
              <EditableText id="process.eyebrow">The Process</EditableText>
            </div>
            <h2 className="font-display text-[clamp(2rem,5vw,4.5rem)] leading-[1.05] tracking-tight">
              <EditableText id="process.title.a" as="span">
                Five movements, one{" "}
              </EditableText>
              <em className="text-gradient-bronze">
                <EditableText id="process.title.b" as="span">
                  crescendo
                </EditableText>
              </em>
              .
            </h2>
          </div>
          <p className="text-lg text-muted-foreground lg:col-span-5">
            <EditableText id="process.subtitle" multiline>
              A repeatable system, never a templated one. Each engagement is sculpted to your
              brand's edge — but every step is intentional.
            </EditableText>
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-accent/40 to-transparent md:left-1/2" />

          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`relative mb-12 grid gap-6 pl-16 md:grid-cols-2 md:gap-12 md:pl-0 ${
                i % 2 === 0 ? "" : "md:[&>*:first-child]:order-2"
              }`}
            >
              {/* Dot */}
              <div className="absolute left-[18px] top-3 h-3 w-3 -translate-x-1/2 rounded-full bg-accent shadow-glow md:left-1/2" />

              <div
                className={`md:text-right ${i % 2 === 0 ? "md:pr-12" : "md:pl-12 md:text-left"}`}
              >
                <div className="font-display text-xs text-accent">{s.n}</div>
                <h3 className="mt-3 font-display text-3xl leading-tight md:text-4xl">
                  <EditableText id={`process.step.${i}.t`}>{s.t}</EditableText>
                </h3>
              </div>
              <div className={i % 2 === 0 ? "md:pl-12" : "md:pr-12 md:text-right"}>
                <p className="text-base leading-relaxed text-muted-foreground">
                  <EditableText id={`process.step.${i}.d`} multiline>
                    {s.d}
                  </EditableText>
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
