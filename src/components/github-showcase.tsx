import { ArrowUpRight, GitFork, Star } from "lucide-react";
import { getFeaturedRepositories } from "@/lib/github";

export async function GitHubShowcase() {
  const repositories = await getFeaturedRepositories();
  return (
    <div className="github-grid">
      {repositories.map((repository, index) => (
        <a className="github-card" href={repository.html_url} key={repository.name} rel="noreferrer" target="_blank">
          <span className="github-card-index">{String(index + 1).padStart(2, "0")}</span>
          <span className="github-card-arrow"><ArrowUpRight aria-hidden="true" size={16} /></span>
          <h3>{repository.name.replaceAll("-", " ")}</h3>
          <p>{repository.description || "Featured analytics project from Disha’s GitHub profile."}</p>
          <span className="github-card-meta">
            <span>{repository.language || "Data analytics"}</span>
            <span><Star aria-hidden="true" size={13} /> {repository.stargazers_count}</span>
            <span><GitFork aria-hidden="true" size={13} /> Repository</span>
          </span>
        </a>
      ))}
    </div>
  );
}
