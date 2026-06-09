interface AchievementCardProps {
  title: string;
  organization: string;
  metric: string;
  description: string;
}

export default function AchievementCard({
  title,
  organization,
  metric,
  description,
}: AchievementCardProps) {
  return (
    <div
      className="
      rounded-3xl
      border
      border-violet-500/20
      bg-[#14061d]
      p-8
      "
    >
      <span className="text-violet-400">
        {organization}
      </span>

      <h3
        className="
        mt-3
        text-2xl
        font-bold
        "
      >
        {title}
      </h3>

      <div
        className="
        mt-4
        inline-flex
        rounded-full
        bg-violet-500/10
        px-4
        py-2
        "
      >
        {metric}
      </div>

      <p
        className="
        mt-6
        text-zinc-400
        "
      >
        {description}
      </p>
    </div>
  );
}