import type { Metadata } from "next";
import { AppStoreResizeTool } from "@/components/AppStoreResizeTool";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { site } from "@/lib/site";

const title = "App Store Screenshot Resizer (Exact Pixels)";
const description =
  "Resize screenshots to exact App Store Connect sizes (1290×2796, 1284×2778, iPad, and more) in your browser. No upload.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "app store screenshot size",
    "app store screenshot resizer",
    "1290x2796",
    "1284x2778",
    "resize screenshot for app store",
    "app store connect screenshot dimensions",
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
    q: "Why not just ask ChatGPT to resize?",
    a: "App Store Connect rejects wrong pixel sizes. Chat UIs often output “close enough.” This page forces exact width × height for the slot you pick.",
  },
  {
    q: "Cover vs Contain?",
    a: "Cover fills the frame and crops overflow (good when your shot is already close). Contain fits the whole image and pads the rest (pick pad color).",
  },
  {
    q: "Do you upload my screenshots?",
    a: "No. Resizing runs in your browser with Canvas. Files stay on your device.",
  },
  {
    q: "Which size should I pick?",
    a: "Match the tab in App Store Connect (e.g. 6.7″ → 1290×2796, 6.5″ → 1284×2778). If Connect labels a size differently, use the pixel pair it shows.",
  },
  {
    q: "PNG or JPG?",
    a: "Output is PNG — usual for App Store screenshots. You can drop PNG or JPG as input.",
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
            Pick the Connect slot → drop your shot → download exact pixels. Built
            for indie iOS releases, not “close enough” AI crops.
          </p>
        </section>

        <AppStoreResizeTool />

        <section className="prose-block">
          <h2>How to resize for App Store Connect</h2>
          <ol>
            <li>Select the iPhone or iPad size that matches your Connect tab.</li>
            <li>Drop a screenshot (PNG/JPG).</li>
            <li>Choose Cover (crop) or Contain (pad).</li>
            <li>Download the PNG and upload to App Store Connect.</li>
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
