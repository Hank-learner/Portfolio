import Link from "next/link";

import {
  Star,
  GitFork,
} from "lucide-react";

import { GithubRepo } from "@/types/github";

interface Props {
  repo: GithubRepo;
}

export default function GithubCard({
  repo,
}: Props) {
  return (
    <Link
      href={repo.html_url}
      target="_blank"
      className="
      group

      rounded-3xl

      border
      border-violet-500/20

      bg-[#12081b]

      p-6

      transition

      hover:-translate-y-2
      hover:border-violet-500
      "
    >
      <h3
        className="
        text-xl

        font-bold
        "
      >
        {repo.name}
      </h3>

      <p
        className="
        mt-3

        text-sm

        text-zinc-400

        min-h-[60px]
        "
      >
        {repo.description ||
          "Project repository"}
      </p>

      <div
        className="
        mt-5

        flex

        gap-5
        "
      >
        <div
          className="
          flex
          items-center

          gap-2
          "
        >
          <Star size={16} />
          {repo.stargazers_count}
        </div>

        <div
          className="
          flex
          items-center

          gap-2
          "
        >
          <GitFork size={16} />
          {repo.forks_count}
        </div>
      </div>

      <div
        className="
        mt-4

        text-violet-400
        "
      >
        {repo.language}
      </div>
    </Link>
  );
}