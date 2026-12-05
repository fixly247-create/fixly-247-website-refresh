import { motion, type Variant, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export type RevealEffect = "up" | "left" | "right" | "zoom" | "image";

const from: Record<RevealEffect, Variant> = {
  up: { opacity: 0, y: 34, filter: "blur(6px)" },
  left: { opacity: 0, x: -48, filter: "blur(4px)" },
  right: { opacity: 0, x: 48, filter: "blur(4px)" },
  zoom: { opacity: 0, scale: 0.92, y: 18 },
  image: { opacity: 0, scale: 1.06, clipPath: "inset(12% 8% 12% 8% round 24px)" },
};
const to = (e: RevealEffect, delay: number): Variant => ({
  opacity: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)",
  ...(e === "image" && { clipPath: "inset(0% 0% 0% 0% round 0px)" }),
  transition: { duration: e === "image" ? 1.1 : 0.8, ease, delay },
});

/** Reveals content on scroll with a chosen entrance effect. */
export function Reveal({
  children,
  className,
  delay = 0,
  effect = "up",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  effect?: RevealEffect;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={{ hidden: from[effect], show: to(effect, delay) }}
    >
      {children}
    </motion.div>
  );
}

/** Staggers its direct <RevealItem> children. */
export function RevealGroup({
  children,
  className,
  stagger = 0.1,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </motion.div>
  );
}

const card: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.96, rotateX: 8 },
  show: { opacity: 1, y: 0, scale: 1, rotateX: 0, transition: { duration: 0.75, ease } },
};

export function RevealItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={card} style={{ transformPerspective: 900 }}>
      {children}
    </motion.div>
  );
}

/** Timed entrance sequence for opening hero bands (runs immediately on load). */
export const introParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } },
};
export const introChild: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.85, ease } },
};
