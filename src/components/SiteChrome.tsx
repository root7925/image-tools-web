import Link from "next/link";
import { site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="brand-mark" aria-label={`${site.name} home`}>
        <span className="brand-mark__word">{site.name}</span>
      </Link>
      <p className="site-header__tag">{site.tagline}</p>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>
        <span className="brand-mark__word">{site.name}</span>
        {" · "}
        {site.legal}
      </p>
      <p className="site-footer__note">
        Tools run in your browser when possible. No account. No upload server for
        Week-1 converters.
      </p>
    </footer>
  );
}
