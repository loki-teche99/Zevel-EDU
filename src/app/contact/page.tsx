import type { Metadata } from "next";
import { Cta, PageHeader, Section } from "@/components/Section";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Reveal, Rule } from "@/components/motion";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a demo or contact MAHARSHI",
  description:
    "Request a demonstration of MAHARSHI for your school or ask a product question. Share your school details so the team can understand what you need.",
  alternates: { canonical: "/contact" },
};

const NEXT_STEPS = [
  {
    n: "01",
    title: "Your enquiry is recorded",
    body: "After successful submission, your details are saved for the MAHARSHI team. An email alert is sent when the notification integration is configured.",
  },
  {
    n: "02",
    title: "We review your requirements",
    body: "The team can review your school's size, structure and questions before proposing the right next step.",
  },
  {
    n: "03",
    title: "A relevant demonstration",
    body: "Where a demonstration is arranged, we focus on the modules that matter to your school and clearly identify anything still in rollout.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact & demonstrations"
        title={
          <>
            Tell us about
            <br className="hidden md:block" /> your school
          </>
        }
        intro="Book a demonstration or ask a question. The more you tell us about your size and structure, the more relevant the session will be."
        meta="School enquiries · Product questions · Demonstrations"
      />

      <Section id="form" index="01" label="Enquiry" className="py-16 md:py-24">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:gap-16">
          <div>
            <div className="mb-9 flex items-center gap-4">
              <span className="eyebrow text-navy">Enquiry form</span>
              <span className="h-px flex-1 bg-rule" aria-hidden="true" />
              <span className="eyebrow text-slate">
                Fields marked <span className="text-navy">*</span> are required
              </span>
            </div>
            <EnquiryForm />
          </div>

          <aside className="lg:border-l lg:border-rule lg:pl-12">
            <Reveal>
              <span className="eyebrow text-slate">Direct</span>
              <div className="mt-5 space-y-4">
                {SITE.email && (
                  <div>
                    <a
                      href={`mailto:${SITE.email}`}
                      className="link-underline font-display text-[20px] font-medium text-navy"
                    >
                      {SITE.email}
                    </a>
                  </div>
                )}
                {SITE.phone && (
                  <div>
                    <a
                      href={`tel:${SITE.phone.replace(/[^+0-9]/g, "")}`}
                      className="link-underline font-display text-[20px] font-medium text-navy"
                    >
                      {SITE.phone}
                    </a>
                  </div>
                )}
              </div>

              <Rule className="mt-9" />

              <span className="eyebrow mt-9 block text-slate">What happens next</span>
              <ol className="mt-5">
                {NEXT_STEPS.map((s) => (
                  <li key={s.n} className="border-b border-rule py-5">
                    <div className="flex items-baseline gap-3">
                      <span className="eyebrow tnum text-navy">{s.n}</span>
                      <div>
                        <h2 className="text-[17.5px] leading-snug text-ink">{s.title}</h2>
                        <p className="mt-1.5 text-[14.5px] leading-relaxed text-slate">{s.body}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>

              {SITE.email ? (
                <p className="mt-7 text-[14.5px] leading-relaxed text-slate">
                  Prefer to write in your own mail client? Send it to{" "}
                  <a href={`mailto:${SITE.email}`} className="link-underline font-medium text-navy">{SITE.email}</a>.
                </p>
              ) : (
                <p className="mt-7 text-[14.5px] leading-relaxed text-slate">
                  You can send your enquiry securely using the form on this page.
                </p>
              )}
            </Reveal>
          </aside>
        </div>
      </Section>

      <Section index="02" label="Other routes" className="border-t border-rule py-16 md:py-20">
        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              title: "Security & privacy questions",
              body: "Access, isolation, backups and what we do not claim — all written out plainly.",
              href: "/security",
              cta: "Read the security page",
            },
            {
              title: "Feature questions",
              body: "Every capability in the platform, each labelled with its current status.",
              href: "/platform",
              cta: "Explore features",
            },
            {
              title: "Common questions",
              body: "Onboarding, parent access, student privacy, support and demonstrations.",
              href: "/faq",
              cta: "Read the FAQs",
            },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06}>
              <div className="flex h-full flex-col border-t border-ink/15 pt-6">
                <h2 className="text-[21px] leading-snug text-ink">{c.title}</h2>
                <p className="mt-3 flex-1 text-[15.5px] leading-relaxed text-slate">{c.body}</p>
                <div className="mt-5">
                  <Cta href={c.href} variant="outline">
                    {c.cta}
                  </Cta>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
