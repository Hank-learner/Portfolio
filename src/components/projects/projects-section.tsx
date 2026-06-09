import { projects } from "@/data/projects";

import FeaturedProject from "./featured-project";

export default function ProjectsSection() {
  return (
    <section
      id="projects"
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
          Featured Work
        </span>

        <h2
          className="
          mt-4
          text-5xl
          font-black
          "
        >
          Building Products At Scale
        </h2>

        <div className="mt-20">
          {projects.map((project) => (
            <div
              key={project.slug}
              className="mb-40"
            >
              <FeaturedProject
                project={project}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}