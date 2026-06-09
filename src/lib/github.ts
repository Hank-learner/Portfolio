import { GithubRepo } from "@/types/github";

export async function getRepos(): Promise<
  GithubRepo[]
> {
  const response = await fetch(
    "https://api.github.com/users/Hank-learner/repos",
    {
      next: {
        revalidate: 3600,
      },
    }
  );

  if (!response.ok) {
    throw new Error(
      "Failed to fetch repositories"
    );
  }

  const repos =
    (await response.json()) as GithubRepo[];

  return repos
    .filter(
      (repo) =>
        !repo.name.includes("config")
    )
    .sort(
      (a, b) =>
        b.stargazers_count -
        a.stargazers_count
    )
    .slice(0, 6);
}