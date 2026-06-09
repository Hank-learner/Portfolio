import Link from "next/link";

import { heroData } from "@/data/hero";
import MagneticButton from "@/components/shared/magnetic-button";
import HeroAvatar from "./hero-avatar";
import HeroStats from "./hero-stats";

export default function Hero() {
  return (
    <section
      className="
      relative
      min-h-screen

      flex
      items-center

      overflow-hidden

      pt-24
      "
    >
      <div className="container-custom">
        <div
          className="
          grid

          lg:grid-cols-[1fr_650px]

          gap-20

          items-center
          "
        >
          {/* LEFT */}

          <div>
            <span
              className="
              inline-flex

              rounded-full

              border
              border-violet-500/30

              bg-violet-500/10

              px-5
              py-2

              text-sm
              "
            >
              MBA @ IIM Indore • Accenture S&C
            </span>

            <h1
              className="
              mt-8

              text-5xl
              md:text-7xl

              font-black

              leading-tight
              "
            >
              Jerry John
            </h1>

            <div
              className="
              mt-6

              flex
              flex-wrap

              gap-3
              "
            >
              <span className="text-violet-400">
                Software Engineer
              </span>

              <span>•</span>

              <span className="text-violet-400">
                Strategy Consultant
              </span>

              <span>•</span>

              <span className="text-violet-400">
                MBA Candidate
              </span>
            </div>

            <p
              className="
              mt-8

              max-w-xl

              text-lg

              leading-8

              text-zinc-400
              "
            >
              Engineer turned consultant,
              currently pursuing an MBA at
              IIM Indore. Passionate about
              building scalable digital
              products, driving business
              transformation, and creating
              measurable impact through
              technology and strategy.
            </p>

            {/* CTA */}

            <div
              className="
              mt-10
              flex
              flex-wrap
              gap-4
              "
            >
              <MagneticButton
                className="
                rounded-xl
                bg-violet-600
                px-6
                py-4
                font-semibold
                "
              >
                Contact Me
              </MagneticButton>

              <MagneticButton
                className="
                rounded-xl
                border
                border-violet-500
                px-6
                py-4
                font-semibold
                "
              >
                Download Resume
              </MagneticButton>
            </div>

            {/* STATS */}

            <div className="mt-14">
              <HeroStats />
            </div>
          </div>

          {/* RIGHT */}

          <HeroAvatar />
        </div>
      </div>
    </section>
  );
}