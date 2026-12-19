"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { createElement } from "react";
import type { ReactNode } from "react";

export const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
};

/** Content settles into place, like a printed sheet being laid down. */
export function Reveal({ children, delay = 0, y = 20, className, as = "div" }: RevealProps) {
  const reduce = useReducedMotion();
  const Tag = motion[as] as typeof motion.div;

  if (reduce) {
    return createElement(as, { className }, children);
  }

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px -8% 0px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </Tag>
  );
}

/** A hairline rule that draws in from the left. */
export function Rule({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={`h-px w-full bg-rule ${className}`} />;

  return (
    <motion.div
      className={`h-px w-full origin-left bg-rule ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-5% 0px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    />
  );
}

/** Headline lines rise from behind a mask. */
export function MaskLines({
  lines,
  className = "",
  delay = 0,
  stagger = 0.09,
  as = "h1",
}: {
  lines: string[];
  className?: string;
  delay?: number;
  stagger?: number;
  as?: "h1" | "h2" | "h3" | "p";
}) {
  const reduce = useReducedMotion();
  const Tag = as as "h1";

  if (reduce) {
    return (
      <Tag className={className}>
        {lines.map((l, i) => (
          <span key={i} className="block">
            {l}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag className={className} aria-label={lines.join(" ")}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className="block"
            initial={{ y: "108%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.85, delay: delay + i * stagger, ease: EASE }}
            aria-hidden="true"
          >
            {l}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** The amber foil rule that draws in beneath the hero headline. */
export function Foil({ className = "", delay = 0.55 }: { className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <div
      className={`h-[3px] w-[min(100%,26rem)] overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <motion.div
        className="foil h-full w-full origin-left"
        initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.1, delay: reduce ? 0 : delay, ease: EASE }}
      />
    </div>
  );
}

export type ImageRevealDirection =
  | "bottom-to-top"
  | "top-to-bottom"
  | "left-to-right"
  | "right-to-left";

/** A directional wipe reveals an image as it enters the viewport. */
export function ImageReveal({
  src,
  alt,
  className = "",
  imgClassName = "",
  priority = false,
  direction = "bottom-to-top",
  delay = 0,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  direction?: ImageRevealDirection;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const vertical = direction === "bottom-to-top" || direction === "top-to-bottom";
  const transformOrigin = {
    "bottom-to-top": "top",
    "top-to-bottom": "bottom",
    "left-to-right": "right",
    "right-to-left": "left",
  }[direction];

  return (
    <div className={`relative overflow-hidden bg-paper-2 ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 640px"
        className={`object-cover ${imgClassName}`}
      />
      {!reduce && (
        <motion.div
          className="pointer-events-none absolute inset-0 bg-night"
          style={{ transformOrigin }}
          initial={vertical ? { scaleY: 1 } : { scaleX: 1 }}
          whileInView={vertical ? { scaleY: 0 } : { scaleX: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 1, delay, ease: EASE }}
        />
      )}
    </div>
  );
}
