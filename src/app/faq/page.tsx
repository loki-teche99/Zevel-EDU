import { Cta, PageHeader, Section } from "@/components/Section";
import { Reveal } from "@/components/motion";
import { Faq } from "@/components/Faq";
import { FAQS } from "@/lib/content";

export const metadata = {
  title: "FAQs — answers before you book a demo",
  description:
    "What MAHARSHI is, which features are available today, how onboarding works, parent access, student privacy, multiple children, support and booking a demonstration.",
  alternates: { canonical: "/faq" },
};

const GROUPS: { label: string; from: number; to: number }[] = [
  { label: "The platform", from: 0, to: 3 },
  { label: "Access & privacy", from: 4, to: 6 },
  { label: "Getting started", from: 7, to: 9 },
];

export default function FaqPage() {
  return (
    <>
      <PageHeader
        eyebrow="Frequently asked questions"
        title={
          <>
            The questions schools
            <br className="hidden md:block" /> actually ask
          </>
        }
        intro="Straight answers based on what the platform does today. If yours is not here, send it to us — a person on the team will reply."
        meta={`${FAQS.length} questions · Updated regularly`}
      />

      {GROUPS.map((g, gi) => (
        <Section
          key={g.label}
          index={String(gi + 1).padStart(2, "0")}
          label={g.label}
          className={`py-16 md:py-20 ${gi > 0 ? "border-t border-rule" : ""}`}
        >
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Reveal>
                <h2 className="text-[clamp(1.7rem,3vw,2.5rem)] leading-[1.08] text-ink">
                  {g.label}
                </h2>
                <p className="mt-4 max-w-xs text-[15.5px] leading-relaxed text-slate">
                  {
                    [
                      "What the product is, what it covers, and how a school moves onto it.",
                      "Who sees which records, how families get access, and how student information is handled.",
                      "Onboarding, demonstrations, and what support looks like after launch.",
                    ][gi]
                  }
                </p>
              </Reveal>
            </div>
            <div>
              <Faq items={FAQS.slice(g.from, g.to)} defaultOpen={gi === 0 ? 0 : null} />
            </div>
          </div>
        </Section>
      ))}

      <Section index="04" label="Still asking?" className="border-t border-rule py-20 md:py-28">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div>
            <span className="eyebrow text-navy">Ask us directly</span>
            <h2 className="display-tight mt-6 max-w-2xl text-[clamp(2.1rem,4.4vw,3.75rem)] text-ink">
              A question is a good reason to talk
            </h2>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-slate">
              Send your question with the form and we will answer it — whether or not it ends in a
              demonstration.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Cta href="/contact">Contact us</Cta>
            <Cta href="/platform" variant="outline">
              Explore features
            </Cta>
          </div>
        </div>
      </Section>
    </>
  );
}
