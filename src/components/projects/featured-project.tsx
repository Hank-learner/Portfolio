import Image from "next/image";

import { Project } from "@/types/project";

interface FeaturedProjectProps {
  project: Project;
}

export default function FeaturedProject({
  project,
}: FeaturedProjectProps) {
  return (
    <div
      className="
      grid
      lg:grid-cols-2
      gap-16
      items-center
      "
    >
      <div>
        <span
          className="
          text-violet-400
          "
        >
          {project.category}
        </span>

        <h3
          className="
          mt-4
          text-5xl
          font-black
          "
        >
          {project.title}
        </h3>

        <div
          className="
          mt-6
          inline-flex
          rounded-full
          bg-violet-500/10
          px-4
          py-2
          "
        >
          {project.metrics}
        </div>

        <div className="mt-8">
          <h4 className="font-bold">
            Problem
          </h4>

          <p className="mt-2 text-zinc-400">
            {project.problem}
          </p>
        </div>

        <div className="mt-6">
          <h4 className="font-bold">
            Solution
          </h4>

          <p className="mt-2 text-zinc-400">
            {project.solution}
          </p>
        </div>

        <div className="mt-6">
          <h4 className="font-bold">
            Impact
          </h4>

          <p className="mt-2 text-zinc-400">
            {project.impact}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {project.stack.map(
            (tech: string) => (
              <span
                key={tech}
                className="
                rounded-full
                border
                border-violet-500/20
                px-4
                py-2
                "
              >
                {tech}
              </span>
            )
          )}
        </div>
      </div>

      <div>
        <Image
          src={project.image}
          alt={project.title}
          width={900}
          height={700}
          className="
          rounded-3xl
          border
          border-violet-500/20
          "
        />
      </div>
    </div>
  );
}