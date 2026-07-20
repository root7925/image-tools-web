import type { Metadata } from "next";
import { HeicToJpgTool } from "@/components/HeicToJpgTool";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { site } from "@/lib/site";

const title = "HEIC to JPG Converter (Free, Private)";
const description =
  "Convert iPhone HEIC and HEIF photos to JPG in your browser. No upload, no account — files stay on your device.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "heic to jpg",
    "heic to jpeg",
    "convert heic",
    "iphone heic converter",
    "heif to jpg",
  ],
  alternates: {
    canonical: "/heic-to-jpg",
  },
  openGraph: {
    title: `${title} · ${site.name}`,
    description,
    url: "/heic-to-jpg",
  },
};

const faqs = [
  {
    q: "Does this upload my photos?",
    a: "No. Conversion runs in your browser with a local decoder. Your HEIC never goes to our servers.",
  },
  {
    q: "What is HEIC?",
    a: "HEIC / HEIF is the default photo format on modern iPhones. Many websites, Windows apps, and email clients still prefer JPG.",
  },
  {
    q: "Will quality look okay?",
    a: "Yes for everyday sharing. Use the quality slider (default 92%) if you need a smaller file or sharper result.",
  },
  {
    q: "Can I convert multiple photos?",
    a: "Week 1 supports one file at a time for a reliable first ship. Batch convert is on the backlog after the weekly cadence holds.",
  },
  {
    q: "It failed — what now?",
    a: "Re-export from Apple Photos, or try a smaller HEIC. Some Live Photo / proprietary variants are picky in-browser.",
  },
];

export default function HeicToJpgPage() {
  return (
    <div className="page">
      <SiteHeader />
      <main>
        <section className="hero hero--tool">
          <h1 className="hero__brand">{site.name}</h1>
          <p className="hero__title">HEIC → JPG</p>
          <p className="hero__lede">
            Drop an iPhone photo. Download a JPG. Private by default — nothing is
            uploaded.
          </p>
        </section>

        <HeicToJpgTool />

        <section className="prose-block">
          <h2>How to convert HEIC to JPG</h2>
          <ol>
            <li>Drop a <code>.heic</code> / <code>.heif</code> file into the box (or choose a file).</li>
            <li>Wait a moment while your browser converts it locally.</li>
            <li>Preview, then download the JPG.</li>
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
