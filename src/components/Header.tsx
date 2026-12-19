"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/content";
import { EASE } from "@/components/motion";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className} fill="none">
      <path d="M24 8.5c-2.8-4.1-8.4-5.2-13-3.4v28.4c4.8-1.7 9.7-.6 13 3.2 3.3-3.8 8.2-4.9 13-3.2V5.1c-4.6-1.8-10.2-.7-13 3.4Z" fill="url(#maharshi-book)" />
      <path d="M24 8.5v28.2" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M24 7.2c-1.1-2-1-4.1.1-6.2 2.7 2.3 3.7 4.2 3 6.4" fill="#F4B84A" />
      <path d="M7 39.5c5.2-1.8 10.3-1.3 15.2 1.6M41 39.5c-5.2-1.8-10.3-1.3-15.2 1.6" stroke="#F4B84A" strokeWidth="1.8" strokeLinecap="round" />
      <defs><linearGradient id="maharshi-book" x1="8" y1="5" x2="40" y2="37" gradientUnits="userSpaceOnUse"><stop stopColor="#8461F2"/><stop offset=".52" stopColor="#5C43D8"/><stop offset="1" stopColor="#2459C8"/></linearGradient></defs>
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`brand-wordmark ${className}`}>
      <span>MAHARSHI</span>
      <small>School Management Platform</small>
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  return <HeaderContent key={pathname} pathname={pathname} />;
}

function HeaderContent({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobile]);

  useEffect(() => {
    if (!mobile) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setMobile(false); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobile]);

  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href.split("#")[0]);

  return (
    <header className="site-header">
      <div className="site-header-inner site-container">
        <Link href="/" className="brand-lockup" aria-label="MAHARSHI home">
          <Logo className="brand-logo" />
          <Wordmark />
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {NAV.map((item) => {
            const childItems = "children" in item ? item.children : [];
            const hasChildren = childItems.length > 0;
            const active = isActive(item.href);
            return (
              <div className="nav-item" key={item.label} onMouseEnter={() => hasChildren && setOpen(item.label)} onMouseLeave={() => setOpen(null)} onFocusCapture={() => hasChildren && setOpen(item.label)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(null); }}>
                <Link href={item.href} className={`nav-link ${active ? "is-active" : ""}`} aria-expanded={hasChildren ? open === item.label : undefined}>
                  {item.label}
                  {hasChildren && <svg width="10" height="7" viewBox="0 0 10 7" aria-hidden="true" className={`nav-chevron ${open === item.label ? "is-open" : ""}`}><path d="m1 1.5 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>}
                </Link>
                <AnimatePresence>
                  {hasChildren && open === item.label && (
                    <motion.div initial={{ opacity: 0, y: 9 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }} transition={{ duration: .2, ease: EASE }} className="nav-dropdown">
                      <div className="nav-dropdown-heading">{item.label === "Platform" ? "Explore the platform" : item.label === "Solutions" ? "Made for your role" : "Helpful resources"}</div>
                      {childItems.map((child) => <Link href={child.href} key={child.href} className="nav-dropdown-link"><b>{child.label}</b><small>{child.note}</small></Link>)}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        <div className="header-actions">
          <Link href="/contact" className="header-contact">Contact</Link>
          <Link href="/#demo" className="header-demo">Book a Demo <span aria-hidden="true">↗</span></Link>
        </div>

        <button type="button" className={`mobile-menu-button ${mobile ? "is-open" : ""}`} onClick={() => setMobile((value) => !value)} aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile} aria-controls="maharshi-mobile-menu">
          <span/><span/>
        </button>
      </div>

      <AnimatePresence>
        {mobile && (
          <motion.div id="maharshi-mobile-menu" className="mobile-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .2 }}>
            <nav aria-label="Mobile navigation" className="mobile-nav-list">
              {NAV.map((item) => {
                const childItems = "children" in item ? item.children : [];
                const hasChildren = childItems.length > 0;
                const expanded = mobileSection === item.label;
                return <div className="mobile-nav-group" key={item.label}>
                  <div className="mobile-nav-row"><Link href={item.href} className={isActive(item.href) ? "is-active" : ""}>{item.label}</Link>{hasChildren && <button type="button" aria-label={`Toggle ${item.label}`} aria-expanded={expanded} onClick={() => setMobileSection(expanded ? null : item.label)}>{expanded ? "−" : "+"}</button>}</div>
                  {hasChildren && expanded && <div className="mobile-subnav">{childItems.map((child) => <Link key={child.href} href={child.href}><b>{child.label}</b><small>{child.note}</small></Link>)}</div>}
                </div>;
              })}
            </nav>
            <div className="mobile-menu-actions"><Link href="/contact" className="header-contact">Contact</Link><Link href="/#demo" className="header-demo">Book a Demo <span>↗</span></Link></div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
