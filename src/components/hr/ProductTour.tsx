"use client";

import Image, { type StaticImageData } from "next/image";
import { useId, useState } from "react";
import { hrTour } from "@/content/hr";
import home from "@/assets/hr/home.webp";
import people from "@/assets/hr/people.webp";
import addPerson from "@/assets/hr/add-person.webp";
import rota from "@/assets/hr/rota.webp";
import compliance from "@/assets/hr/compliance.webp";
import reports from "@/assets/hr/reports.webp";
import phoneHome from "@/assets/hr/phone-home.webp";

const images: Record<string, StaticImageData> = {
  home,
  people,
  "add-person": addPerson,
  rota,
  compliance,
  reports,
  "phone-home": phoneHome,
};

/**
 * A captioned tour of Thapsus-HR's main screens (a fictional company). It never moves on its own: visitors step
 * through with the buttons or the step list, and the slide's fade runs only when reduced motion isn't requested.
 */
export function ProductTour() {
  const [index, setIndex] = useState(0);
  const id = useId();
  const step = hrTour[index];
  const go = (i: number) => setIndex((i + hrTour.length) % hrTour.length);

  return (
    <div aria-roledescription="carousel" aria-label="Thapsus-HR product tour" className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12">
      <div>
        <div
          key={step.id}
          role="group"
          aria-roledescription="slide"
          aria-label={`${index + 1} of ${hrTour.length}: ${step.title}`}
          className="motion-safe:animate-[tour-in_500ms_var(--ease-out-expo)]"
        >
          <div
            className={`overflow-hidden rounded-[var(--radius-tile)] bg-mist ${
              step.device === "phone" ? "mx-auto max-w-[300px] p-3" : "p-2 md:p-3"
            }`}
          >
            <Image
              src={images[step.id]}
              alt={step.alt}
              sizes={step.device === "phone" ? "300px" : "(min-width: 1024px) 860px, 100vw"}
              className={`h-auto w-full ${step.device === "phone" ? "rounded-[28px]" : "rounded-[calc(var(--radius-tile)-8px)]"}`}
              placeholder="blur"
            />
          </div>
          <div aria-live="polite" className="mt-6">
            <h3 className="text-[24px] font-bold tracking-[-0.02em] md:text-[28px]">{step.title}</h3>
            <p className="mt-2 max-w-[40em] text-[17px] leading-[1.55] text-graphite">{step.caption}</p>
          </div>
        </div>
        <div className="mt-6 flex items-center gap-3">
          <button
            type="button"
            onClick={() => go(index - 1)}
            className="grid size-11 place-items-center rounded-full border border-line text-[20px] transition-colors hover:bg-mist"
            aria-label="Previous screen"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            className="grid size-11 place-items-center rounded-full border border-line text-[20px] transition-colors hover:bg-mist"
            aria-label="Next screen"
          >
            <span aria-hidden="true">→</span>
          </button>
          <p className="ml-2 text-[15px] text-graphite">
            {index + 1} of {hrTour.length}
          </p>
        </div>
      </div>

      <nav aria-labelledby={`${id}-steps`}>
        <h3 id={`${id}-steps`} className="t-eyebrow text-accent">
          Screens
        </h3>
        <ol className="mt-4 flex flex-col gap-1">
          {hrTour.map((s, i) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => go(i)}
                aria-current={i === index ? "step" : undefined}
                className={`w-full rounded-[14px] px-4 py-3 text-left text-[17px] transition-colors ${
                  i === index ? "bg-accent-wash font-semibold text-ink" : "text-graphite hover:bg-mist"
                }`}
              >
                <span className="mr-2 tabular-nums">{i + 1}.</span>
                {s.title}
              </button>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-[15px] leading-[1.5] text-graphite">
          Every person and company shown is fictional.
        </p>
      </nav>
    </div>
  );
}
