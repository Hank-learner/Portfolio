import { achievements } from "@/data/achievements";

import AchievementCard from "./achievement-card";
import StatsWall from "./stats-wall";

export default function ImpactSection() {
  return (
    <section
      id="impact"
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
          Leadership & Impact
        </span>

        <h2
          className="
          mt-4
          text-5xl
          font-black
          "
        >
          Beyond Engineering
        </h2>

        <p
          className="
          mt-6
          max-w-2xl
          text-zinc-400
          "
        >
          Leadership, athletics, mentoring,
          and community building have been
          equally important parts of my journey.
        </p>

        <div className="mt-20">
          <StatsWall />
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mt-20">
          {achievements.map((item) => (
            <AchievementCard
              key={item.title}
              {...item}
            />
          ))}
        </div>
      </div>
    </section>
  );
}