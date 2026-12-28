import { projects } from "@/lib/portfolio";

export type PublicRepository = {
  name: string;
  description: string;
  language: string;
  html_url: string;
  stargazers_count: number;
  updated_at: string;
};

export async function getFeaturedRepositories(): Promise<PublicRepository[]> {
  const fallback = projects.map((project) => ({
    name: project.repositoryName,
    description: project.summary,
    language: project.tools[0] ?? "Analytics",
    html_url: project.repository,
    stargazers_count: 0,
    updated_at: "",
  }));

  try {
    const response = await fetch(
      "https://api.github.com/users/disha2093/repos?per_page=100&sort=updated",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
        },
        next: { revalidate: 3600 },
      },
    );
    if (!response.ok) return fallback;

    const repositories = (await response.json()) as PublicRepository[];
    const byName = new Map(repositories.map((repository) => [repository.name, repository]));
    return projects.map((project) => byName.get(project.repositoryName) ?? fallback.find((item) => item.name === project.repositoryName)!).filter(Boolean);
  } catch {
    return fallback;
  }
}
