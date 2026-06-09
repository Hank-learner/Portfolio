import TechStack from "./tech-stack";
import Timeline from "./timeline";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative py-40"
    >
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-20">
          <TechStack />

          <Timeline />
        </div>
      </div>
    </section>
  );
}