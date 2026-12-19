import Image from "next/image";
import { Cta, Eyebrow, PageHeader, Section, SectionHeading } from "@/components/Section";
import { Reveal, Rule } from "@/components/motion";
import { Faq } from "@/components/Faq";
import { SECURITY_PILLARS } from "@/lib/content";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Security & Trust — how MAHARSHI handles school data",
  description:
    "Secure authentication, role-based access, school-level data isolation, student data privacy, secure handling, backups and recovery — described plainly, without claims we have not verified.",
  alternates: { canonical: "/security" },
};

const NOT_CLAIMED = [
  "We do not claim to be unhackable, or to offer 100% security. No system can honestly make that claim.",
  "We do not hold a public certification such as ISO 27001 or SOC 2, and will not display a badge we have not earned.",
  "We do not claim to have completed a third-party audit unless we can provide the report and scope.",
  "We do not claim regulatory compliance on behalf of a school without a documented legal and technical assessment.",
];

const INFRA = [
  {
    title: "Encryption in transit",
    body: "The production website and product endpoints should enforce HTTPS. Ask us to verify the live deployment and its transport-security configuration.",
  },
  {
    title: "Least-privilege access",
    body: "Production access should be restricted to named maintainers, protected by strong authentication and reviewed regularly.",
  },
  {
    title: "Scheduled backups",
    body: "The hosting operator should document backup cadence, retention, encryption and recovery objectives for the environment used by the school.",
  },
  {
    title: "Recovery is practised",
    body: "Restore drills should be run periodically and their outcomes recorded. We will state the latest verified recovery test during onboarding.",
  },
  {
    title: "Session hygiene",
    body: "Session expiry, logout behaviour, password hashing and account recovery controls should be tested against the current release.",
  },
  {
    title: "Change discipline",
    body: "Release review, migration checks, rollback plans and change records should be part of the production release process.",
  },
];

export default function SecurityPage() {
  return (
    <>
      {/* dark masthead */}
      <div className="relative overflow-hidden bg-night text-white">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Image src="/images/ledger.svg" alt="" fill priority sizes="100vw" className="object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-br from-night via-night/92 to-night/60" />
          <div className="absolute inset-0 bg-navy/40 mix-blend-color" />
        </div>

        <div className="relative mx-auto w-full max-w-[1400px] px-5 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24">
          <div className="grid gap-10 lg:grid-cols-[6.5rem_minmax(0,1fr)]">
            <div className="hidden lg:block" aria-hidden="true" />
            <div className="lg:pl-14 xl:pl-20">
              <span className="eyebrow text-amber">Security & trust</span>
              <h1 className="mt-6 max-w-4xl text-[clamp(2.4rem,5.4vw,4.75rem)] leading-[1.02] text-white">
                A school&apos;s records deserve more than a reassuring sentence
              </h1>
              <p className="mt-7 max-w-2xl text-[17.5px] leading-relaxed text-white/72">
                This page sets out the security areas schools should review with MAHARSHI —
                authentication, permissions, school-level isolation, privacy, backups and infrastructure.
                We distinguish design principles from controls that must be verified in the deployed
                environment. No certification is claimed.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Cta href="/contact#form">Ask us a security question</Cta>
                <Cta href="/platform" variant="outlineLight">
                  Explore the platform
                </Cta>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* pillars */}
      <Section id="mechanisms" index="01" label="Mechanisms" className="py-20 md:py-28">
        <SectionHeading
          eyebrow="What the product must demonstrate"
          title="Six areas to verify before onboarding"
          intro="Security is not a badge on a homepage. These are the controls a school should review with us before onboarding. The exact implementation must be confirmed for the deployed environment."
        />

        <div className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {SECURITY_PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.06}>
              <div className="border-t border-ink/15 pt-6">
                <div className="flex items-center gap-3">
                  <span className="eyebrow tnum text-navy">{p.index}</span>
                  <span className="h-px flex-1 bg-rule" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-[21px] leading-snug text-ink">{p.title}</h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-slate">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* honesty */}
      <Section id="claims" index="02" label="What we don't claim" dark className="py-20 md:py-28">
        <SectionHeading
          dark
          eyebrow="Stated openly"
          title="The claims we deliberately do not make"
          intro="Trust is easier to build when the boundaries are visible. These are the lines we will not cross in a sales conversation."
        />
        <ul className="mt-10 max-w-3xl">
          {NOT_CLAIMED.map((t, i) => (
            <Reveal as="li" key={t} delay={i * 0.05}>
              <div className="flex items-start gap-5 border-b border-white/15 py-6">
                <span className="eyebrow tnum mt-1.5 text-amber">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-[16.5px] leading-relaxed text-white/80">{t}</p>
              </div>
            </Reveal>
          ))}
        </ul>
        <p className="mt-8 max-w-3xl text-[15.5px] leading-relaxed text-white/60">
          If your school has a specific requirement — data residency, an audit, a written policy for
          your board — bring it to the demonstration and we will tell you honestly where we stand.
        </p>
      </Section>

      {/* infrastructure */}
      <Section id="infrastructure" index="03" label="Infrastructure" className="py-20 md:py-28">
        <SectionHeading
          eyebrow="Handling & reliability"
          title="How the data is looked after day to day"
        />
        <div className="mt-12 grid gap-px bg-rule sm:grid-cols-2 lg:grid-cols-3">
          {INFRA.map((it, i) => (
            <Reveal key={it.title} delay={(i % 3) * 0.05} className="bg-paper">
              <div className="h-full px-6 py-7 transition-colors duration-500 hover:bg-paper-2">
                <span className="eyebrow tnum text-teal">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-[19px] leading-snug text-ink">{it.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-slate">{it.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* privacy */}
      <Section id="privacy" index="04" label="Privacy" className="border-t border-rule py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <div>
            <Eyebrow>Privacy policy</Eyebrow>
            <h2 className="mt-5 text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.08] text-ink">
              What this website collects
            </h2>
            <p className="mt-5 text-[15.5px] leading-relaxed text-slate">
              Last updated: December 2026. Review this notice with the business owner before launch.
            </p>
          </div>
          <div className="space-y-7 text-[16px] leading-relaxed text-slate">
            <p>
              <strong className="font-semibold text-ink">Enquiry form.</strong> When you request a
              demonstration we collect the school name, your name, designation, email, phone number
              and city, and optionally your student count, preferred demo date and message. We use
              these only to respond to your enquiry and to prepare a relevant demonstration.
            </p>
            <p>
              <strong className="font-semibold text-ink">What we do not do.</strong> We do not sell
              your details, share them with advertisers or use them for unsolicited marketing. This
              website does not run cross-site advertising trackers.
            </p>
            <p>
              <strong className="font-semibold text-ink">Service providers.</strong> This website loads
              its typefaces from Google Fonts. If enquiry email notifications are enabled, the enquiry
              details are sent through Resend to the configured MAHARSHI team inbox. These services
              receive only the information needed to provide their respective functions.
            </p>
            <p>
              <strong className="font-semibold text-ink">School and student data.</strong> Do not send
              student names, IDs, health details or other sensitive student records through this public
              enquiry form. Product data handling, school instructions, retention and deletion should
              be governed by the school&apos;s agreement and the deployed product&apos;s privacy controls.
            </p>
            <p>
              <strong className="font-semibold text-ink">Retention and removal.</strong> Enquiry
              records should be retained only for as long as they are needed to respond and maintain
              the business record. Contact us to request access, correction or deletion; requests are
              subject to applicable legal and operational requirements.
            </p>
            <p>
              <strong className="font-semibold text-ink">Questions.</strong> Use the contact form to
              send a privacy question{SITE.email ? <> or email <a href={`mailto:${SITE.email}`} className="link-underline font-medium text-navy">{SITE.email}</a></> : ""}.
            </p>
          </div>
        </div>
      </Section>

      {/* terms */}
      <Section id="terms" index="05" label="Terms" className="border-t border-rule py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <div>
            <Eyebrow>Terms of use</Eyebrow>
            <h2 className="mt-5 text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.08] text-ink">
              Using this website
            </h2>
            <Rule className="mt-8 hidden lg:block" />
          </div>
          <div className="space-y-7 text-[16px] leading-relaxed text-slate">
            <p>
              <strong className="font-semibold text-ink">Information on this site.</strong> We describe
              the platform as it currently stands and label capabilities that are still being released.
              Feature availability can change; a demonstration reflects the current state of the
              product, not a future roadmap presented as fact.
            </p>
            <p>
              <strong className="font-semibold text-ink">No invented proof.</strong> We do not publish
              customer counts, testimonials or partnerships that we cannot substantiate. If you ask
              for a reference, we will tell you honestly what we can provide.
            </p>
            <p>
              <strong className="font-semibold text-ink">Demonstrations.</strong> A booked
              demonstration is a conversation, not a contract. Any commercial terms are agreed
              separately and in writing before a school is onboarded.
            </p>
            <p>
              <strong className="font-semibold text-ink">Intellectual property.</strong> The MAHARSHI
              name, identity, website content and software remain the property of their respective
              owners and may not be reproduced without permission.
            </p>
            <p>
              <strong className="font-semibold text-ink">Contact.</strong> Questions about these terms
              can be sent through our <a href="/contact" className="link-underline font-medium text-navy">contact page</a>{SITE.email ? <> or by email to <a href={`mailto:${SITE.email}`} className="link-underline font-medium text-navy">{SITE.email}</a></> : ""}.
            </p>
          </div>
        </div>
      </Section>

      {/* faq */}
      <Section id="faq" index="06" label="Security FAQ" className="border-t border-rule py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <Eyebrow>Common questions</Eyebrow>
            <h2 className="mt-5 text-[clamp(1.8rem,3.2vw,2.8rem)] leading-[1.06] text-ink">
              Privacy, access and support
            </h2>
            <p className="mt-5 text-[16px] leading-relaxed text-slate">
              More questions are answered on the{" "}
              <a href="/faq" className="link-underline font-medium text-navy">
                FAQ page
              </a>
              .
            </p>
          </div>
          <Faq
            items={[
              {
                q: "Who can see our school's data?",
                a: "The intended model is school-scoped access. Before onboarding, ask us to demonstrate the current tenant-isolation controls and how they are tested across the application.",
              },
              {
                q: "Can a teacher see everything?",
                a: "The platform is designed around role-specific permissions. We will demonstrate the roles and permission boundaries available in the current release so your school can assess whether they fit its responsibilities.",
              },
              {
                q: "How do we get our data out?",
                a: "Available export formats, retention and deletion processes depend on the deployed product and school agreement. Ask us to demonstrate the current options before onboarding.",
              },
              {
                q: "What happens if something is deleted by mistake?",
                a: "Ask the hosting operator for the current backup schedule, retention period, recovery objectives and date of the latest successful restore test. We will not quote a recovery guarantee without evidence.",
              },
            ]}
          />
        </div>
      </Section>
    </>
  );
}
