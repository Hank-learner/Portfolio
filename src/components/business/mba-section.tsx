import { mbaSkills } from "@/data/business";

import BusinessCard from "./business-card";

export default function MBASection() {
  return (
    <section
      id="mba"
      className="py-40"
    >
      <div className="container-custom">
        <span
          className="
          text-violet-400
          uppercase
          tracking-[4px]
          "
        >
          IIM Indore
        </span>

        <h2
          className="
          mt-4

          text-5xl

          font-black
          "
        >
          MBA Journey
        </h2>

        <p
          className="
          mt-6

          max-w-3xl

          text-zinc-400

          leading-8
          "
        >
          Pursuing an MBA at IIM Indore while
          building on a foundation of software
          engineering, consulting, leadership,
          and product development.
        </p>

        <div
          className="
          mt-20

          grid

          md:grid-cols-2

          lg:grid-cols-3

          gap-8
          "
        >
          {mbaSkills.map((item) => (
            <BusinessCard
              key={item.title}
              title={item.title}
              description={item.description}
              icon={item.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}