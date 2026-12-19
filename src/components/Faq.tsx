"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useId, useState } from "react";
import { EASE } from "@/components/motion";

export function Faq({
  items,
  defaultOpen = null,
  dark = false,
}: {
  items: { q: string; a: string }[];
  defaultOpen?: number | null;
  dark?: boolean;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const listId = useId();

  return (
    <div className={`border-t ${dark ? "border-white/15" : "border-rule"}`}>
      <ul>
        {items.map((item, i) => {
          const expanded = open === i;
          return (
            <li key={item.q} className={`border-b ${dark ? "border-white/15" : "border-rule"}`}>
              <h3>
                <button
                  type="button"
                  onClick={() => setOpen(expanded ? null : i)}
                  aria-expanded={expanded}
                  aria-controls={`${listId}-panel-${i}`}
                  className="group flex w-full items-start gap-5 py-6 text-left"
                >
                  <span
                    className={`eyebrow tnum mt-2 shrink-0 ${dark ? "text-amber" : "text-navy"}`}
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    id={`${listId}-question-${i}`}
                    className={`flex-1 font-display text-[19px] leading-snug transition-colors duration-300 md:text-[21px] ${
                      dark
                        ? "text-white group-hover:text-amber"
                        : "text-ink group-hover:text-navy"
                    }`}
                  >
                    {item.q}
                  </span>
                  <span
                    className={`relative mt-1.5 h-6 w-6 shrink-0 rounded-full border ${
                      dark ? "border-white/30" : "border-ink/20"
                    }`}
                    aria-hidden="true"
                  >
                    <span
                      className={`absolute left-1/2 top-1/2 h-px w-3 -translate-x-1/2 -translate-y-1/2 bg-current ${
                        dark ? "text-white/70" : "text-ink/70"
                      }`}
                    />
                    <span
                      className={`absolute left-1/2 top-1/2 h-3 w-px -translate-x-1/2 -translate-y-1/2 bg-current transition-transform duration-300 ease-settle ${
                        dark ? "text-white/70" : "text-ink/70"
                      } ${expanded ? "scale-y-0" : "scale-y-100"}`}
                    />
                  </span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div
                    key="body"
                    id={`${listId}-panel-${i}`}
                    role="region"
                    aria-labelledby={`${listId}-question-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.42, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <p
                      className={`max-w-3xl pb-7 pl-[2.6rem] pr-8 text-[16px] leading-relaxed ${
                        dark ? "text-white/70" : "text-slate"
                      }`}
                    >
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
