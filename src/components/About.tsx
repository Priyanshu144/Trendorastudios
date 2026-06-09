import { motion } from "framer-motion";
import { EditableText } from "./EditableText";

export function About() {
  return (
    <section id="about" className="relative overflow-hidden px-5 py-24 sm:px-6 md:py-40">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-16"
        >
          <div className="min-w-0 max-w-full">
            <EditableText
              id="about.eyebrow"
              as="div"
              className="mb-6 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-accent sm:text-xs"
            >
              About the Studio
            </EditableText>
            <h2 className="break-words font-display text-[clamp(1.85rem,7vw,4.5rem)] leading-[1.05] tracking-tight">
              <EditableText id="about.title.a" as="span">
                We engineer brand{" "}
              </EditableText>
              <em className="text-gradient-bronze">
                <EditableText id="about.title.b" as="span">
                  gravity
                </EditableText>
              </em>
              .
            </h2>
          </div>
        </motion.div>

        <div className="grid gap-10 md:gap-16 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <EditableText
              id="about.p1"
              as="p"
              multiline
              className="text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              Trendora Studios is a cinematic creative agency for ambitious founders. We help brands
              grow from startup to industry-leading presence through storytelling, branding, and
              modern social systems.
            </EditableText>
            <EditableText
              id="about.p2"
              as="p"
              multiline
              className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              We don't chase trends — we build them. Every frame, caption, and campaign is
              engineered to compound your authority.
            </EditableText>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-border sm:grid-cols-2">
              {[
                { v: "01", t: "Strategy first", d: "Positioning before pixels." },
                { v: "02", t: "Cinema-grade craft", d: "Every asset, theatrical." },
                { v: "03", t: "Systems, not stunts", d: "Compounding output." },
                { v: "04", t: "Founder partnership", d: "Embedded, not outsourced." },
              ].map((x, i) => (
                <div
                  key={x.v}
                  className="group relative bg-card p-6 transition-colors hover:bg-cream sm:p-8"
                >
                  <div className="font-display text-sm text-accent">{x.v}</div>
                  <EditableText
                    id={`about.card.${i}.t`}
                    as="div"
                    className="mt-4 font-display text-xl text-foreground sm:text-2xl"
                  >
                    {x.t}
                  </EditableText>
                  <EditableText
                    id={`about.card.${i}.d`}
                    as="div"
                    multiline
                    className="mt-2 text-sm text-muted-foreground"
                  >
                    {x.d}
                  </EditableText>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
