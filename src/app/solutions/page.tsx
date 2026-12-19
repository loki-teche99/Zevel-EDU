import { Cta, PageHeader, Section } from "@/components/Section";
import { ImageReveal, Reveal, Rule } from "@/components/motion";
import { PERSONAS } from "@/lib/content";

export const metadata = {
  title: "Solutions — value for every role in the school",
  description:
    "How MAHARSHI serves school owners, principals, teachers, parents and students: operational visibility, centralised oversight, simpler daily work and convenient access to student updates.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Solutions"
        title={
          <>
            Five roles.
            <br className="hidden md:block" /> One shared record.
          </>
        }
        intro="A school management platform only works if every person who touches it gets something real back. This is what MAHARSHI does for each of them — stated plainly, without promises we have not earned."
        meta="Owners · Principals · Teachers · Parents · Students"
      />

      {PERSONAS.map((p, i) => {
        const flipped = i % 2 === 1;
        return (
          <Section
            key={p.id}
            id={p.id}
            index={p.index}
            label={p.role}
            className={`py-16 md:py-24 ${i > 0 ? "border-t border-rule" : ""}`}
          >
            <div
              className={`grid items-center gap-10 lg:grid-cols-12 lg:gap-x-14 ${
                flipped ? "" : ""
              }`}
            >
              <div
                className={`lg:col-span-6 ${flipped ? "lg:order-2 lg:col-start-7" : ""}`}
              >
                <Reveal>
                  <ImageReveal
                    src={p.image}
                    alt={`${p.role} in a school setting`}
                    className={`aspect-[4/3] w-full lg:aspect-[5/4] ${
                      flipped ? "lg:aspect-[4/3]" : ""
                    }`}
                  />
                </Reveal>
              </div>

              <div className={`lg:col-span-6 ${flipped ? "lg:order-1 lg:col-start-1" : ""}`}>
                <Reveal delay={0.08}>
                  <span className="eyebrow rounded-full border border-navy/25 bg-navy/5 px-3 py-1.5 text-navy">
                    For {p.role.toLowerCase()}
                  </span>
                  <h2 className="mt-6 max-w-xl text-[clamp(1.85rem,3.4vw,2.9rem)] leading-[1.08] text-ink">
                    {p.headline}
                  </h2>
                  <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-slate">{p.body}</p>

                  <ul className="mt-8 max-w-xl">
                    {p.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-3.5 border-b border-rule py-4 text-[15.5px] leading-snug text-ink"
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-teal"
                        >
                          <path
                            d="M3 8.5L6.5 12L13 4.5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        {pt}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <Cta
                      href={p.id === "teachers" || p.id === "students" ? "/platform" : "/contact#form"}
                      variant={i === 0 ? "amber" : "outline"}
                    >
                      {p.id === "teachers" || p.id === "students"
                        ? "Explore the platform"
                        : "Book a demo"}
                    </Cta>
                  </div>
                </Reveal>
              </div>
            </div>
          </Section>
        );
      })}

      <Section index="06" label="The shared picture" className="border-t border-rule py-20 md:py-28">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div>
            <span className="eyebrow text-navy">One platform</span>
            <h2 className="display-tight mt-6 max-w-2xl text-[clamp(2.1rem,4.4vw,3.75rem)] text-ink">
              Everyone reads from the same record
            </h2>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-slate">
              The owner&apos;s collection figure, the principal&apos;s attendance view, the teacher&apos;s homework
              list and the parent&apos;s notice feed are all drawn from one entry — which is why they can
              never disagree with each other.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Cta href="/contact#form">Talk to our team</Cta>
            <Cta href="/security" variant="outline">
              How data is protected
            </Cta>
          </div>
        </div>
        <Rule className="mt-12" />
      </Section>
    </>
  );
}
