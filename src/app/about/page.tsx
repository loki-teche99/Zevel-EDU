import { Cta, PageHeader, Section, SectionHeading } from "@/components/Section";
import { ImageReveal, Reveal, Rule } from "@/components/motion";

export const metadata = {
  title: "About — why MAHARSHI exists",
  description:
    "MAHARSHI is a technology-driven platform built to simplify school management: admissions, operations, communication, fees and reporting brought together for schools and the families they serve.",
  alternates: { canonical: "/about" },
};

const PRINCIPLES = [
  {
    n: "01",
    title: "The record should keep itself",
    body: "Anything a school enters once should never need entering again. Every duplicated field is an hour of somebody's term spent retyping a name.",
  },
  {
    n: "02",
    title: "Honesty about what is finished",
    body: "We label capabilities that are still being released. A demonstration that oversells the product fails the school twice — once at purchase, once in September.",
  },
  {
    n: "03",
    title: "Designed for the person using it",
    body: "A class teacher marking attendance at 8:05am has no patience for a complex screen. The interface bends to the school's day, not the other way round.",
  },
  {
    n: "04",
    title: "Privacy as a default, not a setting",
    body: "Student information is used to run the school's records and for nothing else. That boundary is built into the product rather than configured afterwards.",
  },
];

const PURPOSE = [
  {
    label: "Vision",
    title: "Schools that run on clarity",
    body: "An educational institution should be able to see its own state — who is present, what is due, what has been published — without a week of compiling. We are building towards that being unremarkable.",
  },
  {
    label: "Mission",
    title: "Simplify school management, end to end",
    body: "To give schools one dependable system for the academic year, the daily operations, the conversation with families, the fees and the reporting that sits on top of them.",
  },
  {
    label: "Purpose",
    title: "Put the time back into teaching",
    body: "Every hour an administrator saves on registers and follow-ups is an hour the school can spend with children. That is the whole reason the platform exists.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About MAHARSHI"
        title={
          <>
            A technology platform
            <br className="hidden md:block" /> built around the school day
          </>
        }
        intro="MAHARSHI is a modern school management platform. We are a product company focused on one problem: the administrative load that sits between a school and the teaching it is actually for."
        meta="Purpose-built for schools · Technology-driven · Human-centred"
      />

      <Section id="purpose" index="01" label="Purpose" className="py-20 md:py-28">
        <SectionHeading
          eyebrow="Why we exist"
          title="Three statements we hold ourselves to"
          intro="We are a technology company serving schools — not an institution, not a chain, and not a body that accredits anyone. This is what we are for."
        />

        <div className="mt-12 grid gap-px bg-rule lg:grid-cols-3">
          {PURPOSE.map((p, i) => (
            <Reveal key={p.label} delay={i * 0.06} className="bg-paper">
              <div className="h-full px-7 py-9">
                <span className="eyebrow text-navy">{p.label}</span>
                <h3 className="mt-5 text-[24px] leading-snug text-ink">{p.title}</h3>
                <p className="mt-4 text-[15.5px] leading-relaxed text-slate">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="approach" index="02" label="Approach" className="border-t border-rule py-20 md:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-x-16">
          <div className="lg:col-span-6">
            <Reveal>
              <ImageReveal
                src="/images/assembly.webp"
                alt="Students assembled in a school quadrangle during morning assembly"
                className="aspect-[4/3] w-full lg:aspect-[5/4]"
              />
            </Reveal>
          </div>
          <div className="lg:col-span-6">
            <Reveal delay={0.08}>
              <span className="eyebrow text-navy">How we build</span>
              <h2 className="mt-5 max-w-lg text-[clamp(1.85rem,3.4vw,2.9rem)] leading-[1.08] text-ink">
                Built with the people who will use it at 8 in the morning
              </h2>
              <p className="mt-6 max-w-lg text-[16.5px] leading-relaxed text-slate">
                School management software fails in small, specific ways: a field that does not match
                how the school actually structures sections, a fee head that cannot be split, a screen
                that takes four taps to do one thing. We design against those details — the ones you
                only learn by watching a school work.
              </p>
              <p className="mt-4 max-w-lg text-[16.5px] leading-relaxed text-slate">
                The result is a platform that reads like the school&apos;s own register rather than like
                software imposed on it.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Cta href="/platform">Explore features</Cta>
                <Cta href="/contact" variant="outline">
                  Talk to our team
                </Cta>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section id="principles" index="03" label="Principles" className="border-t border-rule py-20 md:py-28">
        <SectionHeading eyebrow="Principles" title="Four things we do not trade away" />
        <ul className="mt-12">
          {PRINCIPLES.map((p, i) => (
            <Reveal as="li" key={p.n} delay={i * 0.05}>
              <div className="grid grid-cols-1 gap-2 border-b border-rule py-8 md:grid-cols-[5rem_minmax(0,1fr)_minmax(0,1.2fr)] md:gap-8">
                <span className="eyebrow tnum text-navy">{p.n}</span>
                <h3 className="text-[21px] leading-snug text-ink md:text-[24px]">{p.title}</h3>
                <p className="text-[15.5px] leading-relaxed text-slate">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section id="scope" index="04" label="Scope" className="border-t border-rule py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <span className="eyebrow text-navy">Where we stand</span>
            <h2 className="mt-5 text-[clamp(1.8rem,3.2vw,2.8rem)] leading-[1.06] text-ink">
              What this page does not claim
            </h2>
            <Rule className="mt-8" />
          </div>
          <div className="space-y-6 text-[16.5px] leading-relaxed text-slate">
            <p>
              MAHARSHI does not publish a founding year, an office address, a headcount, a customer
              list or a set of school partnerships on this website, because none of them would be
              honest to invent. When we have a fact worth stating, it will be stated with the detail
              that makes it checkable.
            </p>
            <p>
              What we can tell you is what the platform does today, how it is organised, how it is
              secured, and how an onboarding runs — all of which you can see for yourself in a
              demonstration.
            </p>
            <p className="text-ink">
              If you would like to know more about the team behind MAHARSHI before your school
              commits, ask us directly and we will answer openly.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Cta href="/contact#form">Book a demo</Cta>
              <Cta href="/security" variant="outline">
                Security & trust
              </Cta>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
