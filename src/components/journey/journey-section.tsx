import JourneyTimeline from "./journey-timeline";

export default function JourneySection() {
  return (
    <section className="py-40">
      <div className="container-custom">
        <span
          className="
          text-violet-400
          uppercase
          tracking-[4px]
          "
        >
          Journey
        </span>

        <h2
          className="
          mt-4
          text-5xl
          font-black
          "
        >
          Engineer → Consultant → MBA
        </h2>

        <p
          className="
          mt-6
          max-w-2xl
          text-zinc-400
          "
        >
          A journey spanning engineering,
          consulting, leadership and
          business education.
        </p>

        <div className="mt-20">
          <JourneyTimeline />
        </div>
      </div>
    </section>
  );
}