import GithubCard from "./github-card";

import { getRepos } from "@/lib/github";

export default async function GithubSection() {
  const repos =
    await getRepos();

  return (
    <section
      id="github"
      className="
      py-32
      "
    >
      <div className="container-custom">
        <div className="mb-16">
          <p
            className="
            text-violet-400

            uppercase

            tracking-widest
            "
          >
            GitHub
          </p>

          <h2
            className="
            mt-3

            text-5xl

            font-black
            "
          >
            Featured Projects
          </h2>
        </div>

        <div
          className="
          grid

          md:grid-cols-2

          xl:grid-cols-3

          gap-8
          "
        >
          {repos.map((repo) => (
            <GithubCard
              key={repo.id}
              repo={repo}
            />
          ))}
        </div>
      </div>
    </section>
  );
}