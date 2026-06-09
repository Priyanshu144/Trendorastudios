import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { EditableText } from "./EditableText";

export type ServiceDetail = {
  title: string;
  tagline: string;
  what: string;
  how: string[];
  works: string[];
  icon?: LucideIcon;
};

export function ServiceDetailDialog({
  detail,
  onClose,
  onBook,
}: {
  detail: ServiceDetail | null;
  onClose: () => void;
  onBook: () => void;
}) {
  const Icon = detail?.icon;
  const key = detail?.title.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "service";
  return (
    <AnimatePresence>
      {detail && (
        <motion.div
          className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-foreground/40 backdrop-blur-md"
            onClick={onClose}
          />
          <motion.div
            initial={{ y: 24, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 16, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="glass relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-foreground/10 bg-background/95 p-6 shadow-elevated sm:p-10"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-3 top-3 rounded-full p-2 text-foreground/60 hover:bg-foreground/5 hover:text-foreground"
            >
              <X size={18} />
            </button>

            <div className="mb-6 flex items-start gap-4">
              {Icon && (
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-foreground text-background">
                  <Icon size={20} strokeWidth={1.6} />
                </div>
              )}
              <div>
                <h2 className="font-display text-2xl leading-tight tracking-tight sm:text-3xl">
                  <EditableText id={`service.dialog.${key}.title`}>{detail.title}</EditableText>
                </h2>
                <p className="mt-1 text-sm text-accent">
                  <EditableText id={`service.dialog.${key}.tagline`}>{detail.tagline}</EditableText>
                </p>
              </div>
            </div>

            <section className="space-y-6">
              <div>
                <h3 className="mb-2 text-[10px] uppercase tracking-[0.3em] text-foreground/50">
                  <EditableText id="service.dialog.what.heading">What it is</EditableText>
                </h3>
                <p className="text-base leading-relaxed text-foreground/80">
                  <EditableText id={`service.dialog.${key}.what`} multiline>
                    {detail.what}
                  </EditableText>
                </p>
              </div>

              <div>
                <h3 className="mb-2 text-[10px] uppercase tracking-[0.3em] text-foreground/50">
                  <EditableText id="service.dialog.how.heading">How we help</EditableText>
                </h3>
                <ul className="space-y-2">
                  {detail.how.map((h, i) => (
                    <li key={i} className="flex gap-3 text-sm text-foreground/80">
                      <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <EditableText id={`service.dialog.${key}.how.${i}`}>{h}</EditableText>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="mb-2 text-[10px] uppercase tracking-[0.3em] text-foreground/50">
                  <EditableText id="service.dialog.work.heading">Recent work</EditableText>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {detail.works.map((w) => (
                    <span
                      key={w}
                      className="rounded-full border border-foreground/15 bg-foreground/5 px-3 py-1.5 text-xs text-foreground/75"
                    >
                      <EditableText id={`service.dialog.${key}.work.${w}`}>{w}</EditableText>
                    </span>
                  ))}
                </div>
              </div>
            </section>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-foreground/10 pt-6">
              <button
                onClick={() => {
                  onClose();
                  onBook();
                }}
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm text-background transition-all hover:bg-accent hover:shadow-glow"
              >
                <EditableText id="service.dialog.cta.book">Book a strategy call</EditableText>{" "}
                <ArrowUpRight size={15} />
              </button>
              <a
                href="#portfolio"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-full border border-foreground/15 px-5 py-3 text-sm text-foreground hover:border-accent hover:text-accent"
              >
                <EditableText id="service.dialog.cta.portfolio">See full portfolio</EditableText>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
