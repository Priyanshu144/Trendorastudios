import { motion } from "framer-motion";
import { EditableImage } from "./EditableImage";
import { useSiteContent } from "@/lib/siteContent";

interface Props {
  size?: number;
  animated?: boolean;
}

/**
 * Trendora mark — staircase that becomes a film strip arrow.
 * Animated entrance: stairs draw in, figure walks up, arrow rises.
 */
export function TrendoraMark({ size = 56, animated = true }: Props) {
  const stairs = [
    { x: 6, y: 46, w: 12, h: 4 },
    { x: 18, y: 40, w: 12, h: 4 },
    { x: 30, y: 34, w: 12, h: 4 },
    { x: 42, y: 28, w: 12, h: 4 },
  ];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="overflow-visible"
    >
      <defs>
        <linearGradient id="bronze-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="oklch(0.72 0.105 60)" />
          <stop offset="100%" stopColor="oklch(0.42 0.09 48)" />
        </linearGradient>
      </defs>

      {/* Stairs */}
      {stairs.map((s, i) => (
        <motion.rect
          key={i}
          x={s.x}
          y={s.y}
          width={s.w}
          height={s.h}
          rx={1}
          fill="url(#bronze-grad)"
          initial={animated ? { opacity: 0, x: -8 } : false}
          animate={animated ? { opacity: 1, x: 0 } : false}
          transition={{ delay: 0.1 + i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}

      {/* Film strip perforations on top step */}
      {[0, 1, 2].map((i) => (
        <motion.rect
          key={`perf-${i}`}
          x={44 + i * 3.2}
          y={24}
          width={2}
          height={2}
          fill="oklch(0.97 0.012 80)"
          initial={animated ? { opacity: 0 } : false}
          animate={animated ? { opacity: 1 } : false}
          transition={{ delay: 0.6 + i * 0.05, duration: 0.3 }}
        />
      ))}

      {/* Walking figure silhouette */}
      <motion.g
        initial={animated ? { opacity: 0, x: -10, y: 5 } : false}
        animate={animated ? { opacity: 1, x: 0, y: 0 } : false}
        transition={{ delay: 0.5, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <circle cx={42} cy={20} r={2.4} fill="oklch(0.28 0.05 45)" />
        <rect x={40.5} y={22} width={3} height={6} rx={1.2} fill="oklch(0.28 0.05 45)" />
      </motion.g>

      {/* Upward arrow */}
      <motion.path
        d="M50 22 L56 16 L62 22 M56 16 L56 6"
        stroke="url(#bronze-grad)"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        initial={animated ? { pathLength: 0, opacity: 0 } : false}
        animate={animated ? { pathLength: 1, opacity: 1 } : false}
        transition={{ delay: 0.8, duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
      />
    </svg>
  );
}

export function TrendoraLogo({ animated = true }: { animated?: boolean }) {
  const { get } = useSiteContent();
  const customLogo = get("brand.logo", "");
  return (
    <div className="flex items-center gap-3">
      {customLogo ? (
        <EditableImage
          id="brand.logo"
          folder="brand"
          fallbackSrc={customLogo}
          alt="Trendora Studios logo"
          className="h-10 w-10 overflow-hidden rounded-full bg-background"
        />
      ) : (
        <div className="relative h-10 w-10">
          <TrendoraMark size={36} animated={animated} />
          <EditableImage
            id="brand.logo"
            folder="brand"
            fallbackSrc="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=="
            alt="Upload logo"
            className="absolute inset-0"
          />
        </div>
      )}
      <div className="flex flex-col leading-none">
        <span className="font-display text-lg tracking-wide text-foreground">Trendora</span>
        <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          Studios
        </span>
      </div>
    </div>
  );
}
