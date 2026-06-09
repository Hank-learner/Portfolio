type Props = {
  year: string;
  title: string;
  subtitle: string;
  description: string;
};

export default function JourneyCard({
  year,
  title,
  subtitle,
  description,
}: Props) {
  return (
    <div
      className="
      min-w-[420px]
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
        {year}
      </span>

      <h3
        className="
        mt-4
        text-2xl
        font-bold
        "
      >
        {title}
      </h3>

      <p
        className="
        mt-2
        text-violet-300
        "
      >
        {subtitle}
      </p>

      <p
        className="
        mt-5
        text-zinc-400
        "
      >
        {description}
      </p>
    </div>
  );
}