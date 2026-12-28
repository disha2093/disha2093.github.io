import { ArrowDown, ArrowDownRight, ArrowUpRight, BarChart3, BriefcaseBusiness, Mail, Sparkles } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { BuildIntro } from "@/components/build-intro";
import { GitHubShowcase } from "@/components/github-showcase";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { SiteHeader } from "@/components/site-header";
import { certifications, education, experience, profile, projects, skillGroups } from "@/lib/portfolio";

const resumeReady = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY &&
    process.env.SUPABASE_SERVICE_ROLE_KEY,
);

export default function Home() {
  return (
    <>
      <BuildIntro />
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main">
        <section className="hero section-shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow hero-build-text hero-build-eyebrow"><span className="eyebrow-dot" /> DATA ANALYST · BUSINESS INTELLIGENCE</p>
            <h1 className="hero-build-text hero-build-title" id="hero-title">
              <span className="hero-word hero-word-accent">Data</span>
              <span className="hero-line"><span>to</span> <span className="hero-word">direction.</span></span>
            </h1>
            <p className="hero-intro hero-build-text hero-build-intro">
              I’m <strong>Disha Dhingra</strong> — an MIS and reporting professional building a career in analytics. I turn business data into clear, practical stories.
            </p>
            <div className="hero-actions hero-build-text hero-build-actions">
              <a className="button button-primary" href="#work">Explore my work <ArrowDownRight aria-hidden="true" size={16} /></a>
              {resumeReady ? (
                <>
                  <a className="button button-outline" href="/resume?download=1">Download resume <ArrowDown aria-hidden="true" size={15} /></a>
                  <a className="text-link" href="/resume" rel="noreferrer" target="_blank">View resume <ArrowUpRight aria-hidden="true" size={14} /></a>
                </>
              ) : (
                <a className="button button-outline" href={"mailto:" + profile.email}>Request resume <Mail aria-hidden="true" size={15} /></a>
              )}
            </div>
            <div className="hero-socials hero-build-text hero-build-socials" aria-label="Professional profiles">
              <a href={profile.linkedin} rel="noreferrer" target="_blank"><span className="social-monogram" aria-hidden="true">in</span> LinkedIn <ArrowUpRight aria-hidden="true" size={12} /></a>
              <a href={profile.github} rel="noreferrer" target="_blank"><span className="social-monogram" aria-hidden="true">gh</span> GitHub <ArrowUpRight aria-hidden="true" size={12} /></a>
              <a href={"mailto:" + profile.email}><Mail aria-hidden="true" size={15} /> Email <ArrowUpRight aria-hidden="true" size={12} /></a>
            </div>
          </div>
          <div className="hero-art" aria-label="Portrait area">
            <div className="hero-art-topline hero-build-text hero-build-art-top"><span>PROFILE / 01</span><span>GHZ · INDIA</span></div>
            <div className="portrait-placeholder hero-build-text hero-build-portrait">
              <span className="portrait-ring portrait-ring-one" />
              <span className="portrait-ring portrait-ring-two" />
              <span className="portrait-monogram">DD</span>
              <span className="portrait-caption">Disha<br />Dhingra</span>
              <span className="portrait-stamp">DATA<br />STORIES</span>
            </div>
            <div className="hero-art-bottom hero-build-text hero-build-art-bottom">
              <span>Reporting to insight</span>
              <span className="hero-art-arrow"><ArrowDownRight aria-hidden="true" size={20} /></span>
            </div>
            <p className="photo-note hero-build-text hero-build-note">Portrait slot · ready for your photo</p>
          </div>
          <a className="hero-scroll" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown aria-hidden="true" size={14} /></a>
        </section>

        <section className="about-section section-shell" id="about">
          <SectionHeading index="01" eyebrow="ABOUT" title="Business context. Data clarity." />
          <div className="about-grid">
            <p className="about-lead">I’ve spent the last few years close to the work behind a report: validating records, reconciling differences, tracking service levels, and helping teams see what needs attention.</p>
            <div className="about-copy">
              <p>That experience shaped how I approach analytics. I start with the business question, check the data, and build a view people can use to make a decision.</p>
              <p>My current focus is growing from MIS and operations reporting into data analysis and business intelligence, through hands-on work in Excel, Power BI, SQL, and data storytelling.</p>
              <a className="text-link" href="#experience">See my experience <ArrowUpRight aria-hidden="true" size={14} /></a>
            </div>
          </div>
          <div className="about-strip">
            <span><BarChart3 aria-hidden="true" size={17} /> Reporting that answers a question</span>
            <span><BriefcaseBusiness aria-hidden="true" size={17} /> Business operations perspective</span>
            <span><Sparkles aria-hidden="true" size={17} /> Always learning by doing</span>
          </div>
        </section>

        <section className="work-section section-shell" id="work">
          <div className="section-band">
            <SectionHeading
              index="02"
              eyebrow="SELECTED WORK"
              title="Numbers with a point of view."
              intro="Twelve analytics projects across Power BI and Python, linked to their source repositories. Figures and findings follow each project’s documentation."
            />
            <span className="section-band-mark">WORK<br />/ 12</span>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => <ProjectCard index={index} key={project.slug} project={project} />)}
          </div>
        </section>

        <section className="skills-section section-shell" id="skills">
          <SectionHeading
            index="03"
            eyebrow="TOOLS & SKILLS"
            title="A practical analytics toolkit."
            intro="Skills listed in my resume and project documentation. No proficiency scores; just the tools and work I can speak to."
          />
          <div className="skill-grid">
            {skillGroups.map((group, index) => (
              <article className="skill-card" key={group.title}>
                <p className="skill-number">0{index + 1} / {group.title}</p>
                <h3>{group.title}</h3>
                <p className="skill-detail">{group.detail}</p>
                <div className="tag-list">{group.skills.map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="experience-section section-shell" id="experience">
          <SectionHeading
            index="04"
            eyebrow="EXPERIENCE"
            title="Operations experience, reported clearly."
            intro="My experience has involved reporting, reconciliation, customer operations, and working across teams to close issues."
          />
          <div className="timeline">
            {experience.map((item, index) => (
              <article className="timeline-item" key={item.organization}>
                <div className="timeline-marker"><span>0{index + 1}</span></div>
                <div className="timeline-copy">
                  <div className="timeline-heading">
                    <div><h3>{item.role}</h3><p>{item.organization}{item.context ? " · " + item.context : ""}</p></div>
                    <span className="timeline-arrow"><ArrowUpRight aria-hidden="true" size={17} /></span>
                  </div>
                  <p className="timeline-summary">{item.summary}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="timeline-note">Role dates are omitted while the overlapping dates in the supplied resume are being confirmed.</p>
        </section>

        <section className="learning-section section-shell" id="education">
          <div className="learning-column">
            <SectionHeading index="05" eyebrow="EDUCATION" title="The foundation." />
            {education.map((item) => (
              <article className="education-card" key={item.qualification}>
                <span className="education-icon">{item.mark}</span>
                <div><h3>{item.qualification}</h3><p>{item.institution}</p></div>
                <span className="education-period">{item.period}</span>
              </article>
            ))}
          </div>
          <div className="learning-column" id="certifications">
            <SectionHeading index="06" eyebrow="CERTIFICATIONS" title="Continued learning." />
            <div className="cert-list">
              {certifications.map((certificate, index) => (
                <article className="cert-row" key={certificate.title}>
                  <span className="cert-index">0{index + 1}</span>
                  <div><h3>{certificate.title}</h3><p>{certificate.issuer}</p></div>
                  {certificate.year ? <span className="cert-year">{certificate.year}</span> : null}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="github-section section-shell" id="github">
          <div className="github-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-dot" /> REPOSITORIES · UPDATED FROM GITHUB</p>
              <h2>Open work.<br /><span>Real repositories.</span></h2>
              <p className="github-intro">Explore the source, dashboard files, and project notes behind the featured work.</p>
            </div>
            <a className="button button-light" href={profile.github} rel="noreferrer" target="_blank">Visit GitHub <ArrowUpRight aria-hidden="true" size={15} /></a>
          </div>
          <GitHubShowcase />
        </section>

        <section className="contact-section section-shell" id="contact">
          <SectionHeading
            index="07"
            eyebrow="CONTACT"
            title="Let’s make the data useful."
            intro="For analytics roles, project conversations, or a good question about reporting, get in touch."
          />
          <div className="contact-grid">
            <div className="contact-direct">
              <p className="contact-direct-label">REACH OUT</p>
              <a className="contact-email" href={"mailto:" + profile.email}>Email Disha <ArrowUpRight aria-hidden="true" size={20} /></a>
              <div className="contact-socials">
                <a href={profile.linkedin} rel="noreferrer" target="_blank"><span className="social-monogram" aria-hidden="true">in</span> LinkedIn <ArrowUpRight aria-hidden="true" size={13} /></a>
                <a href={profile.github} rel="noreferrer" target="_blank"><span className="social-monogram" aria-hidden="true">gh</span> GitHub <ArrowUpRight aria-hidden="true" size={13} /></a>
              </div>
              <div className="closing-stamp">CLEAR<br />THINKING<br /><span>GOOD DATA</span></div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer className="site-footer section-shell">
        <a className="wordmark footer-wordmark" href="#top"><span className="wordmark-mark">DD</span><span className="wordmark-name">Disha Dhingra</span></a>
        <p>Data analyst · Business intelligence · Visualization</p>
        <a className="back-to-top" href="#top">Back to top <ArrowUpRight aria-hidden="true" size={13} /></a>
        <span className="footer-copyright">© {new Date().getFullYear()}</span>
      </footer>
    </>
  );
}

