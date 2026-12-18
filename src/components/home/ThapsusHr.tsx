import Image from "next/image";
import { Laptop } from "@/components/devices/Devices";
import { ButtonLink, LinkMore } from "@/components/ui/Button";
import { hr } from "@/content/hr";
import home from "@/assets/hr/home.webp";

/** Home-page section introducing Thapsus-HR, Thapsus's own HR platform. */
export function ThapsusHr() {
  return (
    <section aria-labelledby="thapsus-hr-title" className="overflow-hidden bg-white py-24 md:py-36">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-16">
        <div>
          <p className="t-eyebrow text-accent" data-reveal>
            New from Thapsus
          </p>
          <h2 id="thapsus-hr-title" className="t-headline mt-3 max-w-[12em]" data-reveal>
            {/* a non-breaking hyphen keeps the name on one line */}
            Meet Thapsus{"\u2011"}HR, our HR platform.
          </h2>
          <p className="t-lead mt-5 max-w-[30em] text-graphite" data-reveal>
            People, time off, rotas, compliance and reports in one place, hosted in London for UK employers and
            installable on any phone. Try it free for {hr.trialDays} days.
          </p>
          <div className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7" data-reveal>
            <ButtonLink href={hr.signupUrl} size="lg">
              Sign up
            </ButtonLink>
            <LinkMore href="/hr" className="text-[17px] md:text-[19px]">
              About Thapsus-HR
            </LinkMore>
          </div>
        </div>
        <div data-reveal>
          <Laptop label="Thapsus-HR home screen for a fictional company: quick actions, a ‘You’re all caught up’ card and headcount tiles.">
            <Image src={home} alt="" sizes="(min-width: 1024px) 680px, 96vw" className="h-auto w-full" />
          </Laptop>
          <p className="t-caption mt-5 text-center text-graphite">A fictional company in Thapsus-HR.</p>
        </div>
      </div>
    </section>
  );
}
