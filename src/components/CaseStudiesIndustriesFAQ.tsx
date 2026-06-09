import { motion } from "framer-motion";
import { EditableText } from "./EditableText";
import { caseStudies, faqs, industries } from "@/lib/offerContent";

export function CaseStudiesIndustriesFAQ() {
  return (
    <>
      <section id="case-studies" className="px-6 py-28 md:py-36">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-3xl">
            <div className="mb-4 text-xs uppercase tracking-[0.3em] text-accent">
              <EditableText id="cases.eyebrow">Case Studies</EditableText>
            </div>
            <h2 className="font-display text-[clamp(2rem,5vw,4.5rem)] leading-tight">
              <EditableText id="cases.title">Proof from the climb.</EditableText>
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {caseStudies.map((c, i) => (
              <motion.article
                key={c.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-2xl border border-border bg-card p-7 shadow-soft"
              >
                <div className="font-display text-4xl text-accent">
                  <EditableText id={`cases.${i}.metric`}>{c.metric}</EditableText>
                </div>
                <h3 className="mt-5 font-display text-2xl">
                  <EditableText id={`cases.${i}.title`}>{c.title}</EditableText>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  <EditableText id={`cases.${i}.desc`} multiline>
                    {c.desc}
                  </EditableText>
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="industries" className="bg-cream/50 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 text-xs uppercase tracking-[0.3em] text-accent">
            <EditableText id="industries.eyebrow">Industries Served</EditableText>
          </div>
          <div className="flex flex-wrap gap-3">
            {industries.map((x, i) => (
              <span
                key={x}
                className="rounded-full border border-border bg-background px-5 py-3 font-display text-lg shadow-soft"
              >
                <EditableText id={`industries.${i}`}>{x}</EditableText>
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="px-6 py-28 md:py-36">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <div className="mb-4 text-xs uppercase tracking-[0.3em] text-accent">
              <EditableText id="faq.eyebrow">FAQ</EditableText>
            </div>
            <h2 className="font-display text-[clamp(2rem,5vw,4.5rem)]">
              <EditableText id="faq.title">Questions before the ascent.</EditableText>
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-border bg-card p-5 shadow-soft open:border-accent/50"
              >
                <summary className="cursor-pointer list-none font-display text-xl">
                  <EditableText id={`faq.${i}.q`}>{f.q}</EditableText>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  <EditableText id={`faq.${i}.a`} multiline>
                    {f.a}
                  </EditableText>
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
