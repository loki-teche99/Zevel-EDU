import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { FAQS } from "@/lib/content";
import { SITE } from "@/lib/site";
import { Faq } from "@/components/Faq";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Reveal } from "@/components/motion";

export const metadata = {
  title: "Zevel-EDU — School Management, Connected",
  description:
    "Bring academics, school operations, communication and fee management together with Zevel-EDU, a modern school management platform.",
  alternates: { canonical: "/" },
};

type IconName =
  | "book" | "shield" | "bolt" | "users" | "chart" | "school" | "cloud"
  | "calendar" | "message" | "wallet" | "graduation" | "arrow" | "lock"
  | "database" | "check" | "clipboard" | "rocket" | "headset" | "globe"
  | "layers" | "bell" | "clock" | "file";

function Icon({ name, size = 24, className = "" }: { name: IconName; size?: number; className?: string }) {
  const common = { stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };
  const drawings: Record<IconName, ReactNode> = {
    book: <><path d="M12 6.5C9.5 4.4 5.8 4 3 5v13c3.2-1.1 6.5-.5 9 1.7 2.5-2.2 5.8-2.8 9-1.7V5c-2.8-1-6.5-.6-9 1.5Z"/><path d="M12 6.5v13.2"/><path d="M7 8.5c1.2 0 2.1.2 3 .7M17 8.5c-1.2 0-2.1.2-3 .7"/></>,
    shield: <><path d="M12 3 20 6v5.5c0 5-3.4 8.1-8 10.5-4.6-2.4-8-5.5-8-10.5V6l8-3Z"/><path d="m8.5 12 2.2 2.2 4.8-5"/></>,
    bolt: <path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z"/>,
    users: <><path d="M16 20v-1.4a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4V20"/><circle cx="9.5" cy="7.5" r="3.5"/><path d="M21 20v-1.4a4 4 0 0 0-3-3.9M16.5 4.2a3.5 3.5 0 0 1 0 6.7"/></>,
    chart: <><path d="M4 19V5M4 19h17"/><path d="m7 15 4-4 3 2 6-7"/><path d="M16 6h4v4"/></>,
    school: <><path d="m3 10 9-7 9 7v10H3V10Z"/><path d="M8 20v-6h8v6M8 9h.01M16 9h.01M12 9h.01"/></>,
    cloud: <path d="M7 18h10a4 4 0 0 0 .4-8A6 6 0 0 0 6 8.5 4.8 4.8 0 0 0 7 18Z"/>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M8 14h3M8 17h2"/></>,
    message: <><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l-2 2v-6a7.5 7.5 0 1 1 17-3.5Z"/><path d="M8 11h8M8 14h5"/></>,
    wallet: <><rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 9h18M16 14h2"/><path d="M6 5V3h12v2"/></>,
    graduation: <><path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11v5c3.5 2.7 8.5 2.7 12 0v-5M22 9v6"/></>,
    arrow: <><path d="M4 12h15M13 5l7 7-7 7"/></>,
    lock: <><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3M12 14v3"/></>,
    database: <><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    clipboard: <><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4.5V3h6v1.5M8 10h8M8 14h8M8 18h5"/></>,
    rocket: <><path d="M5 15c-1.5 1-2 3-2 5 2 0 4-.5 5-2M9 15l-2-2c2-5 6-8 13-10 0 7-3 11-8 13l-3-1Z"/><path d="M14 10h.01M5 15l-2-2 4-3"/></>,
    headset: <><path d="M4 13v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="12" width="4" height="7" rx="2"/><rect x="17" y="12" width="4" height="7" rx="2"/><path d="M17 20c-1 1-2.5 1-5 1"/></>,
    globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></>,
    bell: <><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    file: <><path d="M6 3h8l4 4v14H6V3Z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></>,
  };
  return <svg aria-hidden="true" className={className} width={size} height={size} viewBox="0 0 24 24" {...common}>{drawings[name]}</svg>;
}

const CAPABILITIES: { icon: IconName; title: string; description: string; href: string; tone: string }[] = [
  { icon: "graduation", title: "Academics", description: "Classes, subjects, timetables and the academic calendar.", href: "/platform#academic", tone: "blue" },
  { icon: "users", title: "People", description: "Student profiles, admissions, staff and teacher records.", href: "/platform#academic", tone: "green" },
  { icon: "calendar", title: "Operations", description: "Attendance, leave and everyday school administration.", href: "/platform#operations", tone: "violet" },
  { icon: "message", title: "Communication", description: "Homework, notices and parent-school updates.", href: "/platform#learning", tone: "orange" },
  { icon: "wallet", title: "Fees", description: "Fee structures, payment records and receipts.", href: "/platform#finance", tone: "pink" },
  { icon: "chart", title: "Reports", description: "Clear summaries that help teams stay informed.", href: "/platform#reporting", tone: "cyan" },
];

const STAKEHOLDERS: { title: string; description: string; href: string; image: string; tone: string }[] = [
  { title: "School owners", description: "A clearer view of school operations and priorities.", href: "/solutions#owners", image: "/images/school-owner.webp", tone: "blue" },
  { title: "Principals", description: "Bring academic and administrative work into view.", href: "/solutions#principals", image: "/images/principal.webp", tone: "violet" },
  { title: "Teachers", description: "Spend less time on repetitive tasks and records.", href: "/solutions#teachers", image: "/images/teacher.webp", tone: "green" },
  { title: "Parents", description: "Stay connected with the important parts of school life.", href: "/solutions#parents", image: "/images/parent.webp", tone: "pink" },
  { title: "Students", description: "Find schedules, homework and academic updates in one place.", href: "/solutions#students", image: "/images/student.webp", tone: "orange" },
];

const TRUST_ITEMS: { icon: IconName; title: string; note: string }[] = [
  { icon: "school", title: "Designed for schools", note: "Built around everyday school workflows" },
  { icon: "users", title: "One connected platform", note: "Academics, people and operations" },
  { icon: "shield", title: "Trust comes first", note: "Clear, responsible data practices" },
  { icon: "cloud", title: "Ready to grow", note: "A platform designed to scale with needs" },
];

const GETTING_STARTED = [
  { icon: "message" as const, title: "Talk with our team", body: "Share how your school works and what you want to improve." },
  { icon: "layers" as const, title: "Plan your setup", body: "Review the right modules, workflows and information for your school." },
  { icon: "users" as const, title: "Prepare your team", body: "Introduce the platform to the people who will use it every day." },
  { icon: "rocket" as const, title: "Move forward", body: "Agree the rollout plan and next steps with the Zevel-EDU team." },
];

function ButtonLink({ href, children, variant = "primary" }: { href: string; children: ReactNode; variant?: "primary" | "outline" | "white" }) {
  return (
    <Link href={href} className={`ma-button ma-button-${variant}`}>
      <span>{children}</span><Icon name="arrow" size={17} />
    </Link>
  );
}

function DashboardPreview() {
  return (
    <div className="device-stage" aria-label="Illustrative preview of a school management dashboard">
      <div className="sample-label"><span className="sample-dot" /> Illustrative interface preview · sample data</div>
      <div className="laptop-shell">
        <div className="laptop-screen">
          <aside className="dash-sidebar">
            <div className="dash-brand"><span className="dash-brand-mark"><Icon name="book" size={17} /></span><span>Zevel-EDU</span></div>
            <div className="dash-nav-item is-current"><Icon name="chart" size={14} /> Dashboard</div>
            <div className="dash-nav-item"><Icon name="users" size={14} /> Students</div>
            <div className="dash-nav-item"><Icon name="graduation" size={14} /> Academics</div>
            <div className="dash-nav-item"><Icon name="calendar" size={14} /> Attendance</div>
            <div className="dash-nav-item"><Icon name="wallet" size={14} /> Fees</div>
            <div className="dash-nav-item"><Icon name="message" size={14} /> Communication</div>
            <div className="dash-nav-item"><Icon name="file" size={14} /> Reports</div>
          </aside>
          <div className="dash-main">
            <div className="dash-topline"><span>School overview</span><span className="dash-avatar">P</span></div>
            <div className="dash-greeting">Good morning, Principal <span>✦</span></div>
            <div className="dash-subtitle">A quick look at the school day</div>
            <div className="dash-stats">
              <div><span>Students</span><strong>1,248</strong><small className="stat-blue">Across all classes</small></div>
              <div><span>Staff</span><strong>78</strong><small className="stat-green">Teaching & support</small></div>
              <div><span>Attendance</span><strong>96.4%</strong><small className="stat-violet">Illustrative</small></div>
              <div><span>Fee status</span><strong>Overview</strong><small className="stat-orange">Class-wise view</small></div>
            </div>
            <div className="dash-lower">
              <div className="dash-panel">
                <div className="dash-panel-title">Today&apos;s schedule <span>View all ↗</span></div>
                {[["09:00", "Mathematics", "Class 8A"], ["10:00", "Science", "Class 9B"], ["11:15", "English", "Class 7A"]].map((row) => <div className="dash-schedule" key={row[0]}><b>{row[0]}</b><span>{row[1]}</span><small>{row[2]}</small></div>)}
              </div>
              <div className="dash-panel dash-calendar">
                <div className="dash-panel-title">School calendar <span>December</span></div>
                <div className="calendar-grid">{["M","T","W","T","F","S","S", "1","2","3","4","5","6","7","8","9","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28","29","30","31"].map((day, i) => <span className={day === "18" ? "calendar-today" : ""} key={`${day}-${i}`}>{day}</span>)}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="laptop-base" />
      </div>
      <div className="phone-shell">
        <div className="phone-notch" />
        <div className="phone-brand"><Icon name="book" size={16} /> Zevel-EDU</div>
        <div className="phone-greeting">Hello, Ananya <span>✦</span></div>
        <div className="phone-class">Grade 8 · Section A</div>
        <div className="phone-grid">
          {[{i:"calendar",t:"Timetable"},{i:"file",t:"Homework"},{i:"check",t:"Attendance"},{i:"chart",t:"Results"}].map((a) => <div key={a.t}><span><Icon name={a.i as IconName} size={19} /></span><small>{a.t}</small></div>)}
        </div>
        <div className="phone-notice"><b>School update</b><span>New circular available</span></div>
        <div className="phone-tabbar"><span>⌂</span><span>◷</span><span>♙</span></div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="premium-hero">
        <div className="hero-photo" aria-hidden="true">
          <Image src="/images/hero-students.webp" alt="Two students in school uniform walking together on a bright school campus" fill priority sizes="(max-width: 900px) 100vw, 58vw" className="object-cover object-[58%_42%]" />
          <div className="hero-photo-wash" />
        </div>
        <div className="hero-orb hero-orb-one" aria-hidden="true" />
        <div className="hero-orb hero-orb-two" aria-hidden="true" />
        <div className="site-container hero-content">
          <Reveal className="hero-copy">
            <div className="hero-badge"><Icon name="shield" size={15} /> Modern <span>·</span> Secure <span>·</span> School-focused</div>
            <h1>Bringing Every Part of <span>School Management</span> <em>Together.</em></h1>
            <p>Manage academics, school operations, communication and more with one thoughtfully connected platform, designed around the needs of modern schools.</p>
            <div className="hero-actions"><ButtonLink href="/#demo">Book a Demo</ButtonLink><ButtonLink href="/platform" variant="outline">Explore Platform</ButtonLink></div>
            <div className="hero-points">
              <div><Icon name="bolt" /><span>Simplify<br />operations</span></div>
              <div><Icon name="users" /><span>Connect<br />people</span></div>
              <div><Icon name="chart" /><span>Improve<br />visibility</span></div>
              <div><Icon name="shield" /><span>Respect<br />privacy</span></div>
            </div>
          </Reveal>
        </div>
        <div className="site-container hero-ribbon-wrap">
          <div className="hero-ribbon">
            {TRUST_ITEMS.map((item) => <div className="ribbon-item" key={item.title}><span className="ribbon-icon"><Icon name={item.icon} size={27} /></span><span><b>{item.title}</b><small>{item.note}</small></span></div>)}
          </div>
        </div>
      </section>

      <section className="platform-showcase section-pad" id="platform-preview">
        <div className="site-container showcase-grid">
          <Reveal className="showcase-visual"><DashboardPreview /></Reveal>
          <Reveal className="showcase-copy" delay={0.1}>
            <span className="section-pill"><Icon name="layers" size={15} /> One connected platform</span>
            <h2>A complete school management platform.</h2>
            <p>From the school office to the classroom and the family, bring essential school information into a more organised, accessible experience.</p>
            <div className="showcase-tags">
              {CAPABILITIES.map((item) => <Link href={item.href} key={item.title} className={`showcase-tag tone-${item.tone}`}><Icon name={item.icon} size={22} /><span>{item.title}</span></Link>)}
            </div>
            <ButtonLink href="/platform">Explore all features</ButtonLink>
          </Reveal>
        </div>
      </section>

      <section className="capabilities-section section-pad" id="capabilities">
        <div className="site-container">
          <div className="section-heading-row">
            <div><span className="eyebrow-blue">The platform</span><h2>Everything your school needs,<br className="desktop-break" /> brought into one place.</h2></div>
            <p>Explore the core areas that help schools organise their academic, operational and communication workflows.</p>
          </div>
          <div className="capability-grid">
            {CAPABILITIES.map((item, i) => <Reveal key={item.title} delay={i * 0.045}><Link href={item.href} className={`capability-card tone-${item.tone}`}><span className="capability-icon"><Icon name={item.icon} size={25} /></span><h3>{item.title}</h3><p>{item.description}</p><span className="card-arrow"><Icon name="arrow" size={17} /></span></Link></Reveal>)}
          </div>
        </div>
      </section>

      <section className="stakeholder-section section-pad" id="solutions">
        <div className="site-container">
          <div className="stakeholder-heading"><div><span className="section-pill"><Icon name="users" size={15} /> Solutions</span><h2>Built for everyone<br />in your school.</h2></div><p>A connected experience for the people who keep a school moving — every day.</p></div>
          <div className="stakeholder-grid">
            {STAKEHOLDERS.map((item, i) => <Reveal key={item.title} delay={i * 0.05}><Link href={item.href} className="stakeholder-card"><div className="stakeholder-photo"><Image src={item.image} alt={`${item.title} experience`} fill sizes="(max-width: 700px) 80vw, 20vw" className="object-cover object-[center_34%]" /></div><div className="stakeholder-info"><span className={`stakeholder-icon tone-${item.tone}`}><Icon name={i === 0 ? "school" : i === 1 ? "chart" : i === 2 ? "graduation" : i === 3 ? "users" : "book"} size={19} /></span><div><h3>{item.title}</h3><p>{item.description}</p></div><span className="stakeholder-arrow"><Icon name="arrow" size={16} /></span></div></Link></Reveal>)}
          </div>
        </div>
      </section>

      <section className="security-band-wrap">
        <div className="site-container">
          <div className="security-band">
            <div className="security-lead"><span className="security-kicker"><Icon name="shield" size={14} /> Security & trust</span><h2>Your school’s information deserves thoughtful protection.</h2><p>We believe trust starts with clear answers, responsible design and transparent conversations.</p><Link href="/security" className="security-link">Explore our approach <Icon name="arrow" size={16} /></Link></div>
            <div className="security-points">
              <div><span><Icon name="lock" /></span><b>Access & roles</b><small>Understand who can see and manage information.</small></div>
              <div><span><Icon name="database" /></span><b>Data stewardship</b><small>Ask how school information is handled and separated.</small></div>
              <div><span><Icon name="cloud" /></span><b>Continuity planning</b><small>Discuss backup, recovery and operational practices.</small></div>
            </div>
            <div className="security-art" aria-hidden="true"><div className="security-glow"/><Icon name="shield" size={112}/><span><Icon name="lock" size={30}/></span></div>
          </div>
        </div>
      </section>

      <section className="process-section section-pad">
        <div className="site-container">
          <div className="section-heading-centered"><span className="eyebrow-blue">Getting started</span><h2>A clear path from first conversation<br className="desktop-break" /> to a school-ready setup.</h2><p>Start with your school&apos;s needs. We’ll help you understand the platform and plan the right next steps.</p></div>
          <div className="process-grid">
            {GETTING_STARTED.map((step, i) => <Reveal key={step.title} delay={i * 0.06}><div className="process-card"><div className="process-top"><span className="process-icon"><Icon name={step.icon} size={25}/></span><span className="process-number">0{i + 1}</span></div><h3>{step.title}</h3><p>{step.body}</p>{i < GETTING_STARTED.length - 1 && <span className="process-connector"><Icon name="arrow" size={18}/></span>}</div></Reveal>)}
          </div>
        </div>
      </section>

      <section className="demo-section section-pad" id="demo">
        <div className="site-container demo-layout">
          <div className="demo-intro">
            <span className="eyebrow-light">Book a demonstration</span>
            <h2>Let’s make your school’s next step a little clearer.</h2>
            <p>Tell us a little about your school and what you would like to improve. We’ll use your enquiry to shape a relevant conversation around your needs.</p>
            <div className="demo-assurances">
              <div><span><Icon name="check" size={16}/></span><b>A conversation focused on your school</b></div>
              <div><span><Icon name="check" size={16}/></span><b>Clear answers about current capabilities</b></div>
              <div><span><Icon name="check" size={16}/></span><b>No obligation to proceed</b></div>
            </div>
            <div className="demo-contact-note">
              <Icon name="headset" size={21}/>
              <span>
                <b>Prefer to contact us directly?</b>
                <a href={`tel:${SITE.phone.replace(/[^+0-9]/g, "")}`}>{SITE.phone}</a>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                <Link href="/contact">More contact options <Icon name="arrow" size={14}/></Link>
              </span>
            </div>
          </div>
          <div className="demo-form-card">
            <div className="demo-form-heading"><span className="section-pill"><Icon name="calendar" size={15}/> Let’s get started</span><h3>Request a demo</h3><p>Share the basics. We’ll take it from there.</p></div>
            <EnquiryForm />
          </div>
        </div>
      </section>

      <section className="final-cta-section">
        <div className="site-container">
          <div className="final-cta">
            <div className="final-cta-photo"><Image src="/images/campus-hero.webp" alt="A welcoming school campus" fill sizes="35vw" className="object-cover" /></div>
            <div className="final-cta-content"><span className="eyebrow-light">Let&apos;s talk about your school</span><h2>Ready to make school management feel simpler?</h2><p>Tell us what your school needs. We’ll arrange a walkthrough focused on the workflows that matter to your team.</p></div>
            <ButtonLink href="/#demo" variant="white">Book a Demo</ButtonLink>
          </div>
        </div>
      </section>

      <section className="home-faq section-pad">
        <div className="site-container faq-layout"><div><span className="eyebrow-blue">Questions</span><h2>Good questions deserve clear answers.</h2><p>Learn more about Zevel-EDU, how schools can get started and what to expect from a product walkthrough.</p><Link href="/faq" className="text-link">Visit the FAQ <Icon name="arrow" size={16}/></Link></div><Faq items={FAQS.slice(0, 4)} /></div>
      </section>
    </>
  );
}
