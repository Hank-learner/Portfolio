import { consultingSkills } from "@/data/business";

import BusinessCard from "./business-card";

export default function ConsultingSection() {
  return (
    <section
      id="consulting"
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
          Accenture Strategy & Consulting
        </span>

        <h2
          className="
          mt-4
          text-5xl
          font-black
          "
        >
          Consulting Mindset
        </h2>

        <p
          className="
          mt-6
          max-w-3xl
          text-zinc-400
          "
        >
          Applying structured problem solving,
          technology expertise, and business
          thinking to create measurable impact.
        </p>

        <div
          className="
          mt-20
          grid
          md:grid-cols-2
          gap-8
          "
        >
          {consultingSkills.map((item) => (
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