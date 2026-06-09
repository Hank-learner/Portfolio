import { IconType } from "react-icons";

interface BusinessCardProps {
  title: string;
  description: string;
  icon: IconType;
}

export default function BusinessCard({
  title,
  description,
  icon: Icon,
}: BusinessCardProps) {
  return (
    <div
      className="
      group

      relative

      overflow-hidden

      rounded-3xl

      border
      border-violet-500/20

      bg-[#14061d]

      p-8

      transition-all
      duration-300

      hover:-translate-y-2
      hover:border-violet-500/60
      "
    >
      {/* Glow */}

      <div
        className="
        absolute

        inset-0

        opacity-0

        bg-gradient-to-br
        from-violet-500/10
        via-transparent
        to-transparent

        transition-opacity
        duration-500

        group-hover:opacity-100
        "
      />

      {/* Icon */}

      <div
        className="
        relative

        mb-6

        inline-flex

        h-14
        w-14

        items-center
        justify-center

        rounded-2xl

        border
        border-violet-500/20

        bg-violet-500/10

        text-violet-400

        text-2xl

        transition-all
        duration-300

        group-hover:scale-110
        "
      >
        <Icon />
      </div>

      {/* Title */}

      <h3
        className="
        relative

        text-2xl

        font-bold
        "
      >
        {title}
      </h3>

      {/* Description */}

      <p
        className="
        relative

        mt-4

        leading-7

        text-zinc-400
        "
      >
        {description}
      </p>
    </div>
  );
}