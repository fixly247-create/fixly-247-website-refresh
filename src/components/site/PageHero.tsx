import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { introChild, introParent } from "./Reveal";

/** Distinct editorial page introduction, retaining each route's exact copy. */
export function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="bg-hero on-dark hero-offset fx-editorial-hero" data-header-tone="dark">
      <div className="fx-editorial-hero__ambient" aria-hidden="true">
        <span className="fx-editorial-hero__orb" />
        <span className="fx-editorial-hero__ring" />
        <span className="fx-editorial-hero__line" />
      </div>
      <div className="container-site fx-editorial-hero__layout">
        <motion.div
          variants={introParent}
          initial="hidden"
          animate="show"
          className="fx-editorial-hero__copy"
        >
          <motion.p variants={introChild} className="eyebrow fx-editorial-hero__eyebrow">{eyebrow}</motion.p>
          <motion.h1 variants={introChild} className="fx-editorial-hero__title">{title}</motion.h1>
          {children && (
            <motion.div variants={introChild} className="fx-editorial-hero__description text-on-dark-muted">
              {children}
            </motion.div>
          )}
        </motion.div>
        <div className="fx-editorial-hero__art" aria-hidden="true">
          <span className="fx-editorial-hero__art-circle" />
          <span className="fx-editorial-hero__art-inner" />
          <span className="fx-editorial-hero__art-mark">✦</span>
        </div>
      </div>
      <div className="fx-editorial-hero__edge" aria-hidden="true" />
    </section>
  );
}
