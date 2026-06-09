interface ContactCardProps {
  title: string;
  value: string;
}

export default function ContactCard({
  title,
  value,
}: ContactCardProps) {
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
      <p
        className="
        text-violet-400
        "
      >
        {title}
      </p>

      <h3
        className="
        mt-3
        text-xl
        font-semibold
        "
      >
        {value}
      </h3>
    </div>
  );
}