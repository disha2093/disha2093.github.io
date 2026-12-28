import Link from "next/link";
import { ArrowUpRight, Menu } from "lucide-react";
import { profile } from "@/lib/portfolio";

const links = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader() {
  return (
    <header className="site-header" id="top">
      <Link aria-label="Disha Dhingra home" className="wordmark" href="/">
        <span className="wordmark-mark">DD</span>
        <span className="wordmark-name">Disha Dhingra</span>
      </Link>
      <nav aria-label="Main navigation" className="desktop-nav">
        {links.map((link) => (
          <a href={link.href} key={link.href}>{link.label}</a>
        ))}
        <a className="nav-social" href={profile.github} rel="noreferrer" target="_blank" aria-label="GitHub profile">
          GitHub <ArrowUpRight aria-hidden="true" size={14} />
        </a>
      </nav>
      <details className="mobile-nav">
        <summary aria-label="Open navigation"><Menu size={21} /></summary>
        <nav aria-label="Mobile navigation">
          {links.map((link) => (
            <a href={link.href} key={link.href}>{link.label}</a>
          ))}
          <a href={profile.github} rel="noreferrer" target="_blank">GitHub ↗</a>
        </nav>
      </details>
    </header>
  );
}
