import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/portfolio";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className={"project-card" + (index === 0 ? " project-card-featured" : "")}>
      <Link className="project-visual-link" href={"/projects/" + project.slug} aria-label={"View " + project.title + " case study"}>
        <div className="project-visual">
          {project.screenshot ? (
            <Image
              alt={project.screenshotAlt ?? ""}
              className="project-image"
              fill
              sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 40vw"
              src={project.screenshot}
              unoptimized
            />
          ) : (
            <div className="project-cover-placeholder" aria-label="No dashboard screenshot is documented in the repository" role="img">
              <span className="placeholder-number">{String(index + 1).padStart(2, "0")}</span>
              <span className="placeholder-title">{project.title}</span>
              <span className="placeholder-rule" />
              <span className="placeholder-caption">{project.category}</span>
            </div>
          )}
          <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
        </div>
      </Link>
      <div className="project-card-copy">
        <div>
          <p className="project-category">{project.category}</p>
          <h3><Link href={"/projects/" + project.slug}>{project.title}</Link></h3>
          <p className="project-summary">{project.summary}</p>
        </div>
        <Link className="circle-link" href={"/projects/" + project.slug} aria-label={"Open " + project.title + " case study"}>
          <ArrowUpRight aria-hidden="true" size={18} />
        </Link>
      </div>
      <div className="project-card-foot">
        <div className="tag-list">{project.tools.slice(0, 3).map((tool) => <span className="tag" key={tool}>{tool}</span>)}</div>
        {project.metrics[0] ? <p className="project-card-metric"><span>{project.metrics[0].label}</span><strong>{project.metrics[0].value}</strong></p> : null}
      </div>
    </article>
  );
}

