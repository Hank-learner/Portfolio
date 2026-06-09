import AnimatedCounter from "@/components/shared/animated-counter";

const stats = [
  {
    value: 7500,
    suffix: "+",
    label: "Users Served",
  },

  {
    value: 500,
    suffix: "+",
    label: "GitHub Contributions",
  },

  {
    value: 65,
    suffix: "+",
    label: "Swimming Medals",
  },

  {
    value: 27,
    suffix: "+",
    label: "Team Members Led",
  },

  {
    value: 10,
    suffix: "+",
    label: "Projects Managed",
  },

  {
    value: 1500,
    suffix: "+",
    label: "Event Participants",
  },
];

export default function StatsWall() {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="
          rounded-3xl
          border
          border-violet-500/20
          p-8
          "
        >
          <h3
            className="
            text-4xl
            font-black
            text-violet-400
            "
          >
            <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
            />
          </h3>

          <p className="mt-3">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}