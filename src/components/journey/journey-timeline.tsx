"use client";

import { useRef } from "react";

import { useGSAP } from "@gsap/react";

import { gsap } from "@/lib/gsap";

import { journey } from "@/data/journey";

import JourneyCard from "./journey-card";

export default function JourneyTimeline() {
  const sectionRef =
    useRef<HTMLDivElement>(null);

  const containerRef =
    useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (
      !sectionRef.current ||
      !containerRef.current
    )
      return;

    const cardsWidth =
      containerRef.current.scrollWidth;

    const viewportWidth =
      window.innerWidth;

    gsap.to(containerRef.current, {
      x:
        -(
          cardsWidth -
          viewportWidth +
          120
        ),

      ease: "none",

      scrollTrigger: {
        trigger: sectionRef.current,

        start: "top top",

        end: "+=2500",

        pin: true,

        scrub: 1,
      },
    });
  });

  return (
    <div
      ref={sectionRef}
      className="relative h-[300vh]"
    >
      <div
        className="
        sticky
        top-0

        flex
        h-screen

        items-center

        overflow-hidden
        "
      >
        <div
          ref={containerRef}
          className="
          flex
          gap-8
          px-10
          "
        >
          {journey.map((item) => (
            <JourneyCard
              key={item.title}
              {...item}
            />
          ))}
        </div>
      </div>
    </div>
  );
}