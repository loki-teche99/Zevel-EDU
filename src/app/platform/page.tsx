import { Cta, PageHeader, Section } from "@/components/Section";
import { ImageReveal, Reveal, Rule } from "@/components/motion";
import { StatusChip } from "@/components/StatusChip";
import { FEATURE_GROUPS } from "@/lib/content";

const IMAGE_REVEAL_DIRECTIONS = [
  "bottom-to-top",
  "top-to-bottom",
  "left-to-right",
  "right-to-left",
  "bottom-to-top",
] as const;

export const metadata = {
  title: "Platform — every module, with its current status",
  description:
    "Academic management, school operations, learning and communication, financial management and reporting: the full Zevel-EDU feature set, honestly labelled available, in rollout or planned.",
  alternates: { canonical: "/platform" },
};

export default function PlatformPage() {
  return (
    <>
      <PageHeader
        eyebrow="The platform"
        title={
          <>
            Five modules. One record.
            <br className="hidden md:block" /> Nothing entered twice.
          </>
        }
        intro="Zevel-EDU is organised the way a school is organised — academic structure, daily operations, learning and communication, money, and the reporting that sits on top of all four. Below is every capability in its module, each carrying its real status."
        meta="01 Academic · 02 Operations · 03 Learning · 04 Finance · 05 Reporting"
      />

      <Section className="py-14 md:py-16">
        <Reveal>
          <div className="flex flex-col gap-5 rounded-xl border border-rule bg-paper-2 p-6 md:flex-row md:items-center md:gap-10">
            <p className="max-w-lg text-[15.5px] leading-relaxed text-ink">
              We label each capability honestly rather than describing the whole product as finished.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <span className="flex items-center gap-2">
                <StatusChip status="available" />
                <span className="text-[13.5px] text-slate">Live today</span>
              </span>
              <span className="flex items-center gap-2">
                <StatusChip status="rollout" />
                <span className="text-[13.5px] text-slate">Releasing now</span>
              </span>
              <span className="flex items-center gap-2">
                <StatusChip status="planned" />
                <span className="text-[13.5px] text-slate">On the roadmap</span>
              </span>
            </div>
          </div>
        </Reveal>
      </Section>

      {FEATURE_GROUPS.map((group, gi) => (
        <Section
          key={group.id}
          id={group.id}
          index={group.index}
          label={group.title}
          className={`py-16 md:py-24 ${gi > 0 ? "border-t border-rule" : ""}`}
        >
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Reveal>
                <h2 className="max-w-md text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.06] text-ink">
                  {group.title}
                </h2>
                <p className="mt-6 max-w-md text-[16.5px] leading-relaxed text-slate">
                  {group.summary}
                </p>
                {group.image && (
                  <ImageReveal
                    src={group.image}
                    alt={`${group.title} in a school setting`}
                    className="mt-8 aspect-[4/3] w-full max-w-md"
                    direction={IMAGE_REVEAL_DIRECTIONS[gi % IMAGE_REVEAL_DIRECTIONS.length]}
                    delay={gi * 0.08}
                  />
                )}
              </Reveal>
            </div>

            <div>
              <div className="flex items-center justify-between border-b border-ink/15 pb-3">
                <span className="eyebrow text-slate">Capability</span>
                <span className="eyebrow text-slate">Status</span>
              </div>
              <ul>
                {group.items.map((item, i) => (
                  <Reveal as="li" key={item.name} delay={i * 0.04}>
                    <div className="group border-b border-rule py-6 transition-colors duration-500 hover:bg-paper-2">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex min-w-0 flex-1 items-baseline gap-4">
                          <span className="eyebrow tnum shrink-0 text-navy/70">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <h3 className="text-[19px] leading-snug text-ink md:text-[21px]">
                            {item.name}
                          </h3>
                        </div>
                        <StatusChip status={item.status} />
                      </div>
                      <p className="mt-2.5 max-w-2xl pl-0 text-[15.5px] leading-relaxed text-slate md:pl-[2.6rem]">
                        {item.detail}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </ul>
              <p className="mt-5 text-[13.5px] leading-relaxed text-slate">
                {group.items.filter((i) => i.status === "available").length} of{" "}
                {group.items.length} capabilities in this module are live today.
              </p>
            </div>
          </div>
        </Section>
      ))}

      <Section id="next" index="06" label="Next" className="border-t border-rule py-20 md:py-28">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div>
            <span className="eyebrow text-navy">See it live</span>
            <h2 className="display-tight mt-6 max-w-2xl text-[clamp(2.1rem,4.4vw,3.75rem)] text-ink">
              A demonstration runs against your school, not a sample one
            </h2>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-slate">
              Bring your class structure and your fee heads. We will show you exactly how they sit in
              Zevel-EDU, and where the platform is still being built out.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Cta href="/contact#form">Book a demo</Cta>
            <Cta href="/solutions" variant="outline">
              Discover benefits
            </Cta>
          </div>
        </div>
        <Rule className="mt-12" />
      </Section>
    </>
  );
}
