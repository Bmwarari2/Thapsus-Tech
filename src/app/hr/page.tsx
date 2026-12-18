import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata } from "@/lib/metadata";
import { Laptop, Phone } from "@/components/devices/Devices";
import { ProductTour } from "@/components/hr/ProductTour";
import { ButtonLink } from "@/components/ui/Button";
import { Faq } from "@/components/ui/Faq";
import { Icon } from "@/components/ui/Icon";
import { hr, hrFacts, hrFaq, hrFeatures } from "@/content/hr";
import people from "@/assets/hr/people.webp";
import phoneHome from "@/assets/hr/phone-home.webp";

export const metadata: Metadata = pageMetadata({
  title: "Thapsus-HR",
  description:
    "Thapsus-HR is the HR platform from Thapsus: people, time off, rotas, compliance and reports for UK employers, hosted on Google Cloud in London, accessible and installable on any phone.",
  path: "/hr",
});

const BOOK_DEMO = "/contact#book";

export default function HrPage() {
  return (
    <>
      {/* Hero */}
      <section aria-labelledby="hr-title" className="bg-white pb-20 pt-16 text-center md:pb-28 md:pt-28">
        <div className="wrap">
          <p className="t-eyebrow rise text-accent">Thapsus-HR</p>
          <h1 id="hr-title" className="t-display rise mx-auto mt-3 max-w-[12em] text-balance">
            HR that stays calm as you grow.
          </h1>
          <p className="t-lead rise mx-auto mt-6 max-w-[32em] text-graphite">
            Our own HR platform: people, time off, rotas, compliance and reports in one place, with your data kept in
            your region. Live for UK employers today.
          </p>
          <div className="rise mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
            <ButtonLink href={hr.signupUrl} size="lg">
              Sign up
            </ButtonLink>
            <ButtonLink href={BOOK_DEMO} size="lg" variant="secondary">
              Book a demo
            </ButtonLink>
          </div>
          <p className="rise mt-5 text-[15px] text-graphite">
            {hr.trialDays}-day free trial ·{" "}
            <a href={hr.pricingUrl} className="link-more">
              See pricing
            </a>
          </p>

          <div className="rise-device relative mx-auto mt-16 max-w-[1040px] md:mt-20">
            <Laptop label="Thapsus-HR people directory for a fictional company, listing employees with their job titles, departments, locations and start dates.">
              <Image src={people} alt="" sizes="(min-width: 1040px) 1000px, 96vw" priority className="h-auto w-full" />
            </Laptop>
            <div className="absolute -bottom-[6%] right-[1%] w-[21%] min-w-[92px] md:right-[3%] md:w-[18%]">
              <Phone label="Thapsus-HR home screen on a phone, for a fictional company.">
                <Image src={phoneHome} alt="" sizes="190px" className="h-auto w-full" />
              </Phone>
            </div>
          </div>
        </div>
      </section>

      {/* What it does */}
      <section aria-labelledby="hr-features-title" className="bg-mist py-24 md:py-36">
        <div className="wrap">
          <p className="t-eyebrow text-accent" data-reveal>
            What it does
          </p>
          <h2 id="hr-features-title" className="t-headline mt-3 max-w-[13em]" data-reveal>
            Everything HR needs, nothing it doesn’t.
          </h2>
          <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {hrFeatures.map((f) => (
              <li key={f.title} className="rounded-[var(--radius-tile)] bg-white p-8" data-reveal>
                <span className="text-accent">
                  <Icon name={f.icon} className="size-10" />
                </span>
                <h3 className="mt-6 text-[22px] font-bold leading-[1.15] tracking-[-0.02em]">{f.title}</h3>
                <p className="mt-3 text-[17px] leading-[1.5] text-graphite">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Product tour */}
      <section id="tour" aria-labelledby="hr-tour-title" className="scroll-mt-[120px] bg-white py-24 md:py-36">
        <div className="wrap">
          <p className="t-eyebrow text-accent" data-reveal>
            Product tour
          </p>
          <h2 id="hr-tour-title" className="t-headline mt-3 max-w-[13em]" data-reveal>
            See the main screens.
          </h2>
          <p className="t-lead mt-5 max-w-[34em] text-graphite" data-reveal>
            A fictional company, Northwind Fictional Ltd, as its owner sees it. Prefer to watch?{" "}
            <a href={hr.tourUrl} className="link-more">
              The narrated tour on hr.thapsus.org
            </a>
          </p>
          <div className="mt-12">
            <ProductTour />
          </div>
        </div>
      </section>

      {/* Built in */}
      <section aria-labelledby="hr-facts-title" data-nav-theme="dark" className="on-dark bg-black py-24 text-white md:py-36">
        <div className="wrap">
          <p className="t-eyebrow text-accent-on-dark" data-reveal>
            Built in, not bolted on
          </p>
          <h2 id="hr-facts-title" className="t-headline mt-3 max-w-[13em]" data-reveal>
            Your people’s data, looked after.
          </h2>
          <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {hrFacts.map((f) => (
              <li key={f.title} className="rounded-[var(--radius-tile)] bg-night p-8" data-reveal>
                <span className="text-accent-on-dark">
                  <Icon name={f.icon} className="size-10" />
                </span>
                <h3 className="mt-6 text-[22px] font-bold leading-[1.15] tracking-[-0.02em]">{f.title}</h3>
                <p className="mt-3 text-[17px] leading-[1.5] text-night-text">{f.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-[17px]" data-reveal>
            <a href={hr.trustUrl} className="link-more">
              Security, privacy and sub-processors
            </a>
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="hr-faq-title" className="bg-white py-24 md:py-36">
        <div className="wrap max-w-[900px]">
          <h2 id="hr-faq-title" className="t-headline" data-reveal>
            Questions
          </h2>
          <div className="mt-10">
            <Faq items={[...hrFaq]} />
          </div>
        </div>
      </section>

      {/* Closing call to action */}
      <section aria-labelledby="hr-cta-title" className="bg-mist py-24 text-center md:py-36">
        <div className="wrap">
          <h2 id="hr-cta-title" className="t-headline mx-auto max-w-[12em] text-balance" data-reveal>
            Bring calm to HR.
          </h2>
          <p className="t-lead mx-auto mt-6 max-w-[28em] text-graphite" data-reveal>
            Start a {hr.trialDays}-day free trial, or book a demo and we’ll show you around.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5" data-reveal>
            <ButtonLink href={hr.signupUrl} size="lg">
              Sign up
            </ButtonLink>
            <ButtonLink href={BOOK_DEMO} size="lg" variant="secondary">
              Book a demo
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
