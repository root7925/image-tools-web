import type { Metadata } from "next";
import { AppStoreResizeTool } from "@/components/AppStoreResizeTool";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { site } from "@/lib/site";

const title = "App Store Screenshot Resizer — Exact Pixels + ZIP Pack";
const description =
  "Resize screenshots to exact App Store Connect and Google Play sizes in your browser. Opaque PNG, no upload. One-click ZIP for 6.9″ / 6.7″ / iPad / Play.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "app store screenshot resizer",
    "app store screenshot size",
    "1320x2868",
    "1290x2796",
    "1284x2778",
    "app store connect screenshot dimensions",
    "resize screenshot for app store",
    "google play screenshot size",
  ],
  alternates: {
    canonical: "/app-store-screenshot-resize",
  },
  openGraph: {
    title: `${title} · ${site.name}`,
    description,
    url: "/app-store-screenshot-resize",
  },
};

const faqs = [
  {
    q: "Will people search for this?",
    a: "Yes — indie and studio shippers hit “wrong dimensions” in Connect and search for exact sizes (1290×2796, 1320×2868, etc.). Demand is real but competitive: many free local tools already rank.",
  },
  {
    q: "What sizes do I actually need in 2026?",
    a: "Often just the largest iPhone class (1320×2868 or 1290×2796) plus iPad 13″ (2064×2752) if you support iPad. Connect can derive smaller iPhones. Use ZIP recommended for that pack.",
  },
  {
    q: "Why opaque PNG?",
    a: "App Store Connect commonly rejects PNGs with an alpha channel. This tool always paints an opaque background before drawing, so outputs are fully opaque.",
  },
  {
    q: "Cover vs Contain?",
    a: "Cover fills and crops. Contain fits the whole image and pads (pick color). Cross-device aspect ratios differ — redesign per class when you can.",
  },
  {
    q: "Do you upload my screenshots?",
    a: "No. Canvas + JSZip run in your browser. Pre-launch UI stays on your machine.",
  },
];

export default function AppStoreScreenshotResizePage() {
  return (
    <div className="page">
      <SiteHeader />
      <main>
        <section className="hero hero--tool">
          <h1 className="hero__brand">{site.name}</h1>
          <p className="hero__title">App Store screenshot resize</p>
          <p className="hero__lede">
            Exact pixels for Connect and Play — including 1320×2868 — plus a
            one-click ZIP pack. Local, opaque PNG, no account.
          </p>
        </section>

        <AppStoreResizeTool />

        <section className="prose-block">
          <h2>How to use</h2>
          <ol>
            <li>Drop a simulator or design screenshot (PNG/JPG).</li>
            <li>Preview one slot, or hit <strong>ZIP recommended</strong>.</li>
            <li>Upload the matching files into App Store Connect / Play Console.</li>
          </ol>
        </section>

        <section className="prose-block">
          <h2>FAQ</h2>
          <div className="faq">
            {faqs.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
