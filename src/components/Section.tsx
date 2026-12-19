import Link from "next/link";
import type { ReactNode } from "react";
import { Rule } from "@/components/motion";

/** Section with the persistent left "register rail". */
export function Section({
  id,
  index,
  label,
  children,
  className = "",
  dark = false,
  bordered = true,
}: {
  id?: string;
  index?: string;
  label?: string;
  children: ReactNode;
  className?: string;
  dark?: boolean;
  bordered?: boolean;
}) {
  return (
    <section
      id={id}
      className={`relative ${dark ? "bg-night text-white" : ""} ${className}`}
      aria-label={label}
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 md:px-10">
        <div className="grid lg:grid-cols-[6.5rem_minmax(0,1fr)]">
          <div
            className={`hidden lg:block ${bordered ? (dark ? "border-r border-white/12" : "border-r border-rule") : ""}`}
          >
            <div className="sticky top-28 flex flex-col items-end gap-6 pr-6 pt-1">
              {index && (
                <span
                  className={`eyebrow tnum ${dark ? "text-amber" : "text-navy"}`}
                  aria-hidden="true"
                >
                  {index}
                </span>
              )}
              {label && (
                <span
                  className={`eyebrow whitespace-nowrap [writing-mode:vertical-rl] rotate-180 ${
                    dark ? "text-white/55" : "text-slate"
                  }`}
                >
                  {label}
                </span>
              )}
              <span
                className={`h-32 w-px ${dark ? "bg-white/20" : "bg-rule"}`}
                aria-hidden="true"
              />
            </div>
          </div>
          <div className="lg:pl-14 xl:pl-20">
            {(index || label) && (
              <div className="mb-7 flex items-center gap-3 lg:hidden">
                {index && (
                  <span className={`eyebrow tnum ${dark ? "text-amber" : "text-navy"}`}>{index}</span>
                )}
                {label && (
                  <span className={`eyebrow ${dark ? "text-white/50" : "text-slate"}`}>{label}</span>
                )}
              </div>
            )}
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Eyebrow({
  children,
  dark = false,
  className = "",
}: {
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <span className={`eyebrow ${dark ? "text-amber" : "text-navy"} ${className}`}>{children}</span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  dark = false,
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2
        className={`mt-5 max-w-3xl text-[clamp(1.9rem,3.6vw,3.25rem)] leading-[1.05] ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-6 max-w-2xl text-[17px] leading-relaxed ${
            dark ? "text-white/70" : "text-slate"
          }`}
        >
          {intro}
        </p>
      )}
      {dark ? (
        <div className="mt-9 h-px w-full bg-white/15" aria-hidden="true" />
      ) : (
        <Rule className="mt-9" />
      )}
    </div>
  );
}

/** Primary call-to-action. Amber = the foil stamp. */
export function Cta({
  href,
  children,
  variant = "amber",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "amber" | "navy" | "outline" | "outlineLight";
  className?: string;
}) {
  const base =
    "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 text-[15px] font-semibold transition-transform duration-300 ease-settle hover:-translate-y-0.5";
  const styles = {
    amber: "bg-amber text-ink",
    navy: "bg-navy text-white hover:bg-navy-deep",
    outline: "border border-ink/20 text-ink hover:border-navy hover:text-navy",
    outlineLight: "border border-white/30 text-white hover:border-white",
  }[variant];

  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      <span
        className="absolute inset-0 -translate-x-full opacity-15 transition-transform duration-500 ease-settle group-hover:translate-x-0"
        style={{ background: variant === "amber" ? "#17233B" : "#F4B84A" }}
        aria-hidden="true"
      />
      <span className="relative">{children}</span>
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        aria-hidden="true"
        className="relative transition-transform duration-300 group-hover:translate-x-1"
      >
        <path d="M2 7H12M12 7L7.5 2.5M12 7L7.5 11.5" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    </Link>
  );
}

/** Page masthead used by the inner pages. */
export function PageHeader({
  eyebrow,
  title,
  intro,
  meta,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: string;
  meta?: string;
}) {
  return (
    <div className="ruled border-b border-rule bg-paper">
      <div className="mx-auto w-full max-w-[1400px] px-5 pb-14 pt-16 md:px-10 md:pb-20 md:pt-24">
        <div className="grid gap-10 lg:grid-cols-[6.5rem_minmax(0,1fr)]">
          <div className="hidden lg:block" />
          <div className="lg:pl-14 xl:pl-20">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="mt-6 max-w-4xl text-[clamp(2.4rem,5.4vw,4.75rem)] leading-[1.02] text-ink">
              {title}
            </h1>
            <p className="mt-7 max-w-2xl text-[17.5px] leading-relaxed text-slate">{intro}</p>
            {meta && (
              <p className="eyebrow mt-9 text-slate">
                <span className="tnum">{meta}</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
