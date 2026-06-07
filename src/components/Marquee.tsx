const items = [
  "STORYTELLING",
  "★",
  "BRANDING",
  "★",
  "CINEMATIC CONTENT",
  "★",
  "GROWTH SYSTEMS",
  "★",
  "REEL EDITING",
  "★",
  "PRODUCT SHOOTS",
  "★",
  "AD CREATIVES",
  "★",
];

export function Marquee() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-foreground py-6 text-background">
      <div className="flex whitespace-nowrap marquee">
        {[...items, ...items].map((it, i) => (
          <span
            key={i}
            className={`mx-8 font-display text-3xl tracking-wide md:text-5xl ${
              it === "★" ? "text-accent" : ""
            }`}
          >
            {it}
          </span>
        ))}
      </div>
    </section>
  );
}
