import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects } from "@/lib/portfolio";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((item) => item.slug === slug);
  const project = projects[projectIndex];
  if (!project) notFound();
  const nextProject = projects[(projectIndex + 1) % projects.length];

  return (
    <main className="case-study">
      <div className="case-study-top section-shell">
        <Link className="back-link" href="/#work"><ArrowLeft aria-hidden="true" size={15} /> Back to projects</Link>
        <span className="case-study-count">PROJECT {String(projectIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
      </div>
      <header className="case-hero section-shell">
        <p className="eyebrow"><span className="eyebrow-dot" /> {project.category}</p>
        <h1>{project.title}</h1>
        <p className="case-summary">{project.summary}</p>
        <div className="tag-list">{project.tools.map((tool) => <span className="tag" key={tool}>{tool}</span>)}</div>
        <a className="button button-primary" href={project.repository} rel="noreferrer" target="_blank">Open GitHub repository <ArrowUpRight aria-hidden="true" size={15} /></a>
      </header>
      <div className="case-image-wrap section-shell">
        <div className={"case-image" + (!project.screenshot ? " case-image-placeholder" : "")}>
          {project.screenshot ? (
            <Image alt={project.screenshotAlt ?? `${project.title} dashboard preview`} fill priority sizes="(max-width: 900px) 100vw, 88vw" src={project.screenshot} unoptimized />
          ) : (
            <><span className="case-placeholder-small">POWER BI · OPERATIONS</span><span className="case-placeholder-large">Supply<br />Chain</span></>
          )}
        </div>
      </div>
      <section className="case-content section-shell" aria-label="Project details">
        <div className="case-overview">
          <p className="case-label">01 / PROJECT OVERVIEW</p>
          <h2>{project.problem}</h2>
        </div>
        <div className="case-detail-grid">
          {project.metrics.length > 0 ? (
            <section className="case-detail case-detail-wide">
              <p className="case-label">REPORTED METRICS</p>
              <div className="metric-grid">
                {project.metrics.map((metric) => <div className="metric-card" key={metric.label}><span>{metric.label}</span><strong>{metric.value}</strong></div>)}
              </div>
            </section>
          ) : null}
          <section className="case-detail">
            <p className="case-label">DATASET</p>
            <p>{project.dataset}</p>
            {project.reportingPeriod ? <p>Reporting period: {project.reportingPeriod}.</p> : null}
          </section>
          <section className="case-detail">
            <p className="case-label">APPROACH</p>
            <ul>{project.approach.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
          {project.cleaning ? <section className="case-detail"><p className="case-label">DATA PREPARATION</p><p>{project.cleaning}</p></section> : null}
          {project.findings.length > 0 ? (
            <section className="case-detail">
              <p className="case-label">FINDINGS IN PROJECT README</p>
              <ul>{project.findings.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
          ) : null}
          {project.recommendations?.length ? (
            <section className="case-detail case-detail-wide"><p className="case-label">RECOMMENDATIONS</p><ul>{project.recommendations.map((item) => <li key={item}>{item}</li>)}</ul></section>
          ) : null}
        </div>
        {project.documentationNote ? <p className="documentation-note">Source note: {project.documentationNote}</p> : null}
      </section>
      <nav className="case-next section-shell" aria-label="Next project">
        <p className="eyebrow"><span className="eyebrow-dot" /> NEXT PROJECT</p>
        <Link href={`/projects/${nextProject.slug}`}>{nextProject.title}<ArrowUpRight aria-hidden="true" size={23} /></Link>
      </nav>
    </main>
  );
}
