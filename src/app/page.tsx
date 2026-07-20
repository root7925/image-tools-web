import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { site, tools } from "@/lib/site";

export default function HomePage() {
  return (
    <div className="page">
      <SiteHeader />
      <main>
        <section className="hero">
          <h1 className="hero__brand">{site.name}</h1>
          <p className="hero__lede">{site.tagline}</p>
          <p className="hero__lede">
            Browser tools that finish a job AI chat is bad at — exact pixels,
            local files, no account.
          </p>
        </section>

        <div className="tool-grid">
          {tools.map((tool) => (
            <Link key={tool.slug} href={tool.href} className="tool-card">
              <h2>{tool.shortTitle}</h2>
              <p>{tool.description}</p>
              <span className="tool-card__cta">Open tool →</span>
            </Link>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
