import Link from "next/link";
import { Cta } from "@/components/Section";

export default function NotFound() {
  return (
    <main className="ruled">
      <div className="mx-auto flex min-h-[70vh] w-full max-w-[1400px] flex-col justify-center px-5 py-24 md:px-10">
        <span className="eyebrow text-navy">Error 404</span>
        <h1 className="display-tight mt-6 max-w-3xl text-[clamp(2.4rem,6vw,5rem)] text-ink">
          This page is not in the register
        </h1>
        <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-slate">
          The address you followed does not exist on this site. Try the platform index, or head back
          to the start.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Cta href="/">Back to home</Cta>
          <Cta href="/platform" variant="outline">
            Explore features
          </Cta>
        </div>
        <p className="mt-10 border-t border-rule pt-6 text-[15px] text-slate">
          Looking for something specific?{" "}
          <Link href="/contact" className="link-underline font-medium text-navy">
            Talk to our team
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
