"use client";

import { heroData } from "@/data/hero";

import AnimatedCounter from "@/components/shared/animated-counter";

export default function HeroStats() {
  return (
    <div
      className="
      grid

      grid-cols-2

      lg:grid-cols-4

      gap-4
      "
    >
      {heroData.stats.map((stat) => (
        <div
          key={stat.label}
          className="
          rounded-2xl

          border
          border-violet-500/20

          bg-[#14061d]

          p-5
          "
        >
          <h3
            className="
            text-3xl

            font-black

            text-violet-400
            "
          >
            <AnimatedCounter
              value={stat.value}
              suffix={stat.suffix}
            />
          </h3>

          <p
            className="
            mt-2

            text-sm

            text-zinc-400
            "
          >
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}