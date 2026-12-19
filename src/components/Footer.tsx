import Link from "next/link";
import { Logo, Wordmark } from "@/components/Header";
import { SITE } from "@/lib/site";

const columns = [
  {
    title: "Platform",
    links: [
      { label: "Academic management", href: "/platform#academic" },
      { label: "School operations", href: "/platform#operations" },
      { label: "Learning & communication", href: "/platform#learning" },
      { label: "Fee management", href: "/platform#finance" },
      { label: "Reports & insights", href: "/platform#reporting" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "For school owners", href: "/solutions#owners" },
      { label: "For principals", href: "/solutions#principals" },
      { label: "For teachers", href: "/solutions#teachers" },
      { label: "For parents", href: "/solutions#parents" },
      { label: "For students", href: "/solutions#students" },
    ],
  },
  {
    title: "Company & resources",
    links: [
      { label: "About MAHARSHI", href: "/about" },
      { label: "Security & trust", href: "/security" },
      { label: "Frequently asked questions", href: "/faq" },
      { label: "Contact us", href: "/contact" },
      { label: "Book a demo", href: "/contact#form" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-main">
          <div className="footer-brand-column">
            <Link href="/" className="footer-brand-lockup" aria-label="MAHARSHI home">
              <Logo className="brand-logo" />
              <Wordmark />
            </Link>
            <p className="footer-tagline">A more connected way to manage your school.</p>
            <p className="footer-description">MAHARSHI brings academic management, everyday operations and school communication into one considered platform.</p>
            <Link href="/contact#form" className="footer-cta">Talk to our team <span aria-hidden="true">↗</span></Link>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title} className="footer-column">
              <h2>{column.title}</h2>
              <ul>{column.links.map((link) => <li key={link.href + link.label}><Link href={link.href}>{link.label}</Link></li>)}</ul>
            </nav>
          ))}
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} MAHARSHI. All rights reserved.</p>
          <div className="footer-bottom-links">
            <Link href="/security#privacy">Privacy policy</Link>
            <Link href="/security#terms">Terms of use</Link>
            {SITE.phone && <a href={`tel:${SITE.phone.replace(/[^+0-9]/g, "")}`}>{SITE.phone}</a>}
            {SITE.email && <a href={`mailto:${SITE.email}`}>{SITE.email}</a>}
          </div>
          <span className="footer-made">Designed for the people behind every school.</span>
        </div>
      </div>
    </footer>
  );
}
