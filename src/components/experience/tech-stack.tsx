import { tools } from "@/data/tools";

export default function TechStack() {
  return (
    <div className="sticky top-32 h-fit">
      <h2
        className="
        mb-10
        text-5xl
        font-black
        "
      >
        Tech Arsenal
      </h2>

      {Object.entries(tools).map(
        ([category, skills]) => (
          <div
            key={category}
            className="mb-8"
          >
            <h3
              className="
              mb-4
              text-violet-400
              uppercase
              "
            >
              {category}
            </h3>

            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="
                  rounded-full
                  border
                  border-violet-500/20
                  bg-[#14061d]
                  px-4
                  py-2
                  "
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )
      )}
    </div>
  );
}