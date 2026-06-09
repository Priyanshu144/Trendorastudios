import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { TrendoraLogo } from "./TrendoraLogo";
import { TeamLoginGate } from "./TeamLoginGate";
import { Menu, X } from "lucide-react";
import { openStrategyCall } from "@/lib/dialogBus";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/#portfolio", label: "Work" },
  { href: "/pricing", label: "Pricing" },
  { href: "/studio", label: "Studio" },
  { href: "/#journey", label: "Journey" },
  { href: "/#process", label: "Process" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [gateOpen, setGateOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-6"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-6 transition-all duration-500 ${
          scrolled ? "glass shadow-soft py-3 mx-4 md:mx-auto" : "py-2"
        }`}
      >
        <a href="/" className="shrink-0">
          <TrendoraLogo animated={false} />
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative text-sm tracking-wide text-foreground/70 transition-colors hover:text-foreground"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <button
          onClick={() => setGateOpen(true)}
          className="hidden rounded-full border border-foreground/15 bg-background px-5 py-2.5 text-sm text-foreground transition-all hover:bg-accent hover:text-accent-foreground md:inline-block"
        >
          Team Login
        </button>
        <button
          type="button"
          onClick={openStrategyCall}
          className="hidden rounded-full border border-foreground/15 bg-foreground px-5 py-2.5 text-sm text-background transition-all hover:bg-accent hover:shadow-glow md:inline-block"
        >
          Book a Call
        </button>

        <button
          aria-label="Menu"
          onClick={() => setOpen(!open)}
          className="rounded-full border-2 border-foreground bg-foreground p-3 text-background shadow-elevated ring-2 ring-background transition-colors hover:border-accent hover:bg-accent md:hidden"
        >
          {open ? <X size={22} strokeWidth={2.6} /> : <Menu size={22} strokeWidth={2.6} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-4 mt-2 rounded-2xl border border-foreground/15 bg-background p-6 shadow-elevated md:hidden"
        >
          <div className="flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-foreground"
              >
                {l.label}
              </a>
            ))}
            <button
              onClick={() => {
                setOpen(false);
                setGateOpen(true);
              }}
              className="mt-2 rounded-full border border-foreground bg-background px-5 py-3 text-center text-sm text-foreground"
            >
              Team Login
            </button>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openStrategyCall();
              }}
              className="rounded-full bg-foreground px-5 py-3 text-center text-sm text-background"
            >
              Book a Call
            </button>
          </div>
        </motion.div>
      )}
      <TeamLoginGate open={gateOpen} onClose={() => setGateOpen(false)} />
    </motion.header>
  );
}
