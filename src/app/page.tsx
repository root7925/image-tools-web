import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { site, tools } from "@/lib/site";

export default function HomePage() {
  const featured = tools[0];

  return (
    <div className="page">
      <SiteHeader />
      <main>
        <section className="hero">
          <h1 className="hero__brand">{site.name}</h1>
          <p className="hero__lede">{site.tagline}</p>
          <p className="hero__lede">
            Free image utilities that run in your browser. Week 1: turn iPhone
            HEIC photos into JPGs without uploading them anywhere.
          </p>
        </section>

        {featured && (
          <Link href={featured.href} className="tool-card">
            <h2>{featured.shortTitle}</h2>
            <p>{featured.description}</p>
            <span className="tool-card__cta">Open converter →</span>
          </Link>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
