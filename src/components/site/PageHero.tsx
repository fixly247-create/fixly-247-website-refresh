import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { introChild, introParent } from "./Reveal";

/** Shared navy intro band for inner pages. Sits behind the transparent header. */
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
    <section className="bg-hero on-dark hero-offset" data-header-tone="dark">
      <div className="container-site pb-16 pt-14 md:pb-24 md:pt-20">
        <motion.div variants={introParent} initial="hidden" animate="show" className="max-w-3xl">
          <motion.p variants={introChild} className="eyebrow">{eyebrow}</motion.p>
          <motion.h1 variants={introChild} className="mt-5 text-4xl font-extrabold leading-[1.06] md:text-[3.5rem]">{title}</motion.h1>
          {children && (
            <motion.div variants={introChild} className="mt-6 max-w-2xl text-lg leading-relaxed text-on-dark-muted">{children}</motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
