"use client";

import { useRef } from "react";

import { useGSAP } from "@gsap/react";

import { gsap } from "@/lib/gsap";

import { experiences } from "@/data/experience";

export default function Timeline() {
  const timelineRef =
    useRef<HTMLDivElement>(null);

  const beamRef =
    useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (
      !timelineRef.current ||
      !beamRef.current
    )
      return;

    gsap.to(beamRef.current, {
      height: "100%",

      ease: "none",

      scrollTrigger: {
        trigger: timelineRef.current,

        start: "top 70%",

        end: "bottom 70%",

        scrub: true,
      },
    });

    gsap.from(".timeline-card", {
      y: 80,

      opacity: 0,

      duration: 0.8,

      stagger: 0.15,

      scrollTrigger: {
        trigger: timelineRef.current,

        start: "top 80%",
      },
    });

    gsap.from(".timeline-node", {
      scale: 0,

      opacity: 0,

      duration: 0.5,

      stagger: 0.15,

      scrollTrigger: {
        trigger: timelineRef.current,

        start: "top 80%",
      },
    });
  });

  return (
    <div
      ref={timelineRef}
      className="relative"
    >
      {/* Background Line */}

      <div
        className="
        absolute
        left-5
        top-0
        h-full
        w-[3px]
        bg-violet-900/40
        "
      />

      {/* Animated Beam */}

      <div
        ref={beamRef}
        className="
        absolute
        left-5
        top-0

        h-0
        w-[3px]

        bg-gradient-to-b
        from-violet-400
        via-fuchsia-500
        to-purple-500

        shadow-[0_0_20px_rgba(168,85,247,0.8)]
        "
      />

      {experiences.map((item) => (
        <div
          key={item.company}
          className="
          relative
          mb-16
          pl-16
          "
        >
          {/* Timeline Node */}

          <div
            className="
            timeline-node

            absolute
            left-0
            top-4

            h-10
            w-10

            rounded-full

            border-4
            border-violet-500

            bg-[#07010f]

            shadow-[0_0_20px_rgba(168,85,247,0.6)]
            "
          />

          {/* Card */}

          <div
            className="
            timeline-card

            rounded-3xl

            border
            border-violet-500/20

            bg-[#14061d]

            p-8
            "
          >
            <span
              className="
              text-violet-400
              "
            >
              {item.year}
            </span>

            <h3
              className="
              mt-2
              text-2xl
              font-bold
              "
            >
              {item.company}
            </h3>

            <p className="mt-2">
              {item.role}
            </p>

            <p
              className="
              mt-1
              text-sm
              text-zinc-400
              "
            >
              {item.duration}
            </p>

            <ul className="mt-4 space-y-2">
              {item.description.map(
                (point) => (
                  <li key={point}>
                    • {point}
                  </li>
                )
              )}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}