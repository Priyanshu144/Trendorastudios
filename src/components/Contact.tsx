import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Instagram,
  Phone,
  MessageCircle,
  Facebook,
  Youtube,
  Linkedin,
  Heart,
} from "lucide-react";
import { TrendoraMark } from "./TrendoraLogo";
import { LegalDialog, type LegalKind } from "./LegalDialog";
import { openStrategyCall } from "@/lib/dialogBus";
import { EditableText } from "./EditableText";

const STUDIO_EMAIL = "studiostrendora18@gmail.com";
const STUDIO_PHONE = "+91 86198 39601";
const STUDIO_ADDRESS = "F-12, Ram Swage, Sodala, Jaipur, Rajasthan — 302019";
const STUDIO_INSTAGRAM_URL = "https://www.instagram.com/trendorastudios.co/";
const STUDIO_INSTAGRAM_HANDLE = "@trendorastudios.co";
const STUDIO_FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61589684468415";
const STUDIO_YOUTUBE_URL = "https://www.youtube.com/channel/UCNwaYM8-Lk0ZGJo8pg3b3YA";
const STUDIO_LINKEDIN_URL = "https://www.linkedin.com/in/trendora-studios-b4275940b/";
const FOUNDER_NAME = "Priyanshu Singhal";
const FOUNDER_INSTAGRAM_URL = "https://www.instagram.com/priyanshu.syntax/";
const MAPS_URL = "https://maps.app.goo.gl/QHhgQ5sAKyk6YRKy8";
const MAPS_EMBED_URL =
  "https://www.google.com/maps?q=" +
  encodeURIComponent("Trendora Studios, F-12 Ram Swage, Sodala, Jaipur, Rajasthan 302019") +
  "&output=embed";
const WHATSAPP_URL = "https://wa.me/918619839601";

const socials = [
  { label: "Instagram", href: STUDIO_INSTAGRAM_URL, Icon: Instagram, color: "#E1306C" },
  { label: "Facebook", href: STUDIO_FACEBOOK_URL, Icon: Facebook, color: "#1877F2" },
  { label: "YouTube", href: STUDIO_YOUTUBE_URL, Icon: Youtube, color: "#FF0000" },
  { label: "LinkedIn", href: STUDIO_LINKEDIN_URL, Icon: Linkedin, color: "#0A66C2" },
];

export function Contact() {
  const [legal, setLegal] = useState<LegalKind>(null);

  return (
    <section id="contact" className="relative overflow-hidden bg-foreground text-background">
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[800px] -translate-x-1/2 opacity-40"
        style={{ background: "var(--gradient-glow)" }}
      />

      <div className="relative mx-auto max-w-7xl px-6 py-28 md:py-40">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <div className="mb-6 flex flex-wrap items-center justify-center gap-3 text-[10px] uppercase tracking-[0.3em] text-accent sm:text-xs">
            <span className="hidden h-px w-10 bg-accent sm:block" />
            <EditableText id="contact.eyebrow">Let's build something inevitable</EditableText>
            <span className="hidden h-px w-10 bg-accent sm:block" />
          </div>
          <h2 className="font-display text-[clamp(2.25rem,7vw,7rem)] leading-[0.95] tracking-tight">
            <EditableText id="contact.title.a" as="span">
              Ready to{" "}
            </EditableText>
            <em className="text-gradient-bronze">
              <EditableText id="contact.title.b" as="span">
                ascend
              </EditableText>
            </em>
            ?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base text-background/70 sm:text-lg">
            <EditableText id="contact.subtitle" multiline>
              Book a private strategy call. We take on a limited number of brands each quarter —
              applications are reviewed personally by our founding team.
            </EditableText>
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={openStrategyCall}
              className="group inline-flex items-center gap-3 rounded-full bg-accent px-7 py-3.5 text-sm tracking-wide text-accent-foreground shadow-glow transition-all hover:scale-[1.02] hover:bg-background hover:text-foreground sm:px-8 sm:py-4"
            >
              <EditableText id="contact.cta.call">Book A Strategy Call</EditableText>
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:rotate-45"
              />
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-background/25 px-6 py-3.5 text-sm tracking-wide text-background/85 transition-all hover:border-[#25D366] hover:text-[#25D366] sm:px-8 sm:py-4"
            >
              <MessageCircle size={16} />{" "}
              <EditableText id="contact.cta.whatsapp">WhatsApp</EditableText>
            </a>
          </div>
        </motion.div>

        {/* Contact grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mx-auto mt-20 grid max-w-5xl grid-cols-1 gap-px overflow-hidden rounded-2xl border border-background/10 bg-background/10 sm:grid-cols-2 md:grid-cols-4"
        >
          {[
            { Icon: Mail, t: "Email", d: STUDIO_EMAIL, href: `mailto:${STUDIO_EMAIL}` },
            {
              Icon: Phone,
              t: "Phone",
              d: STUDIO_PHONE,
              href: `tel:${STUDIO_PHONE.replace(/\s/g, "")}`,
            },
            { Icon: MapPin, t: "Studio", d: STUDIO_ADDRESS, href: MAPS_URL, ext: true },
            {
              Icon: Instagram,
              t: "Instagram",
              d: STUDIO_INSTAGRAM_HANDLE,
              href: STUDIO_INSTAGRAM_URL,
              ext: true,
            },
          ].map(({ Icon, t, d, href, ext }, i) => (
            <a
              key={t}
              href={href}
              target={ext ? "_blank" : undefined}
              rel="noreferrer"
              className="flex flex-col items-center gap-3 break-words bg-foreground p-6 text-center transition-colors hover:bg-foreground/80 sm:p-8"
            >
              <Icon size={18} className="text-accent" />
              <div className="text-[10px] uppercase tracking-[0.3em] text-background/50">
                <EditableText id={`contact.card.${i}.title`}>{t}</EditableText>
              </div>
              <div className="text-xs text-background sm:text-sm">
                <EditableText id={`contact.card.${i}.detail`}>{d}</EditableText>
              </div>
              {t === "Studio" && (
                <div className="text-[10px] uppercase tracking-widest text-accent">
                  <EditableText id="contact.map.openSmall">Open in maps →</EditableText>
                </div>
              )}
            </a>
          ))}
        </motion.div>

        {/* Map embed (clickable) */}
        <motion.a
          href={MAPS_URL}
          target="_blank"
          rel="noreferrer"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="group relative mx-auto mt-10 block max-w-5xl overflow-hidden rounded-2xl border border-background/10"
        >
          <iframe
            title="Studio location"
            src={MAPS_EMBED_URL}
            className="pointer-events-none h-64 w-full grayscale-[40%] sm:h-80"
            loading="lazy"
          />
          <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-foreground/80 via-transparent to-transparent p-5 opacity-90 transition-opacity group-hover:opacity-100">
            <div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-accent">
                <EditableText id="contact.map.eyebrow">Visit the studio</EditableText>
              </div>
              <div className="mt-1 text-sm text-background sm:text-base">
                <EditableText id="contact.map.address">{STUDIO_ADDRESS}</EditableText>
              </div>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs text-accent-foreground transition-transform group-hover:scale-[1.04]">
              <EditableText id="contact.map.cta">Open in Google Maps</EditableText>{" "}
              <ArrowUpRight size={14} />
            </span>
          </div>
        </motion.a>

        {/* Socials: follow us */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mx-auto mt-16 max-w-3xl text-center"
        >
          <div className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.3em] text-accent sm:text-xs">
            <Heart size={12} className="fill-accent text-accent" />{" "}
            <EditableText id="contact.social.title">Follow us · Show your love</EditableText>
          </div>
          <p className="mt-3 text-sm text-background/70 sm:text-base">
            <EditableText id="contact.social.subtitle" multiline>
              Visit our profiles for daily drops, behind-the-scenes, and reel premieres.
            </EditableText>
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {socials.map(({ label, href, Icon, color }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="group inline-flex items-center gap-2 rounded-full border border-background/20 bg-background/5 px-4 py-2.5 text-xs text-background/80 backdrop-blur-sm transition-all hover:scale-[1.04] hover:border-background/40 hover:text-background sm:text-sm"
                style={{ ["--social" as string]: color } as React.CSSProperties}
              >
                <Icon size={16} className="transition-colors group-hover:text-[var(--social)]" />
                <span>
                  <EditableText id={`contact.social.${label}`}>{label}</EditableText>
                </span>
              </a>
            ))}
          </div>
        </motion.div>

        {/* Footer */}
        <div className="mt-16 flex flex-col items-center gap-5 border-t border-background/15 pt-10 text-center">
          <div className="flex items-center gap-3">
            <TrendoraMark size={28} animated={false} />
            <div className="text-xs text-background/60 sm:text-sm">
              © {new Date().getFullYear()}{" "}
              <EditableText id="footer.copyright">
                Trendora Studios — Jaipur, India. All rights reserved.
              </EditableText>
            </div>
          </div>
          <div className="text-[10px] uppercase tracking-widest text-background/60 sm:text-xs">
            <EditableText id="footer.founded.prefix">Founded by</EditableText>{" "}
            <a
              href={FOUNDER_INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="text-background/90 hover:text-accent"
            >
              <EditableText id="footer.founder">{FOUNDER_NAME}</EditableText>
            </a>
          </div>
          <div className="flex items-center justify-center gap-6 text-[10px] uppercase tracking-widest text-background/50 sm:text-xs">
            <button onClick={() => setLegal("privacy")} className="hover:text-accent">
              <EditableText id="footer.privacy">Privacy</EditableText>
            </button>
            <span className="text-background/20">·</span>
            <button onClick={() => setLegal("terms")} className="hover:text-accent">
              <EditableText id="footer.terms">Terms</EditableText>
            </button>
          </div>
        </div>
      </div>

      <LegalDialog kind={legal} onClose={() => setLegal(null)} />
    </section>
  );
}
