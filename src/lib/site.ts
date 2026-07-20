export const site = {
  name: "Clearframe",
  legal: "Hemingway Indie",
  tagline: "Fix the image. Keep moving.",
  description:
    "Free browser image tools — convert, resize, and compress without uploading your files to a server.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://image-tools-web.vercel.app",
} as const;

export type ToolMeta = {
  slug: string;
  title: string;
  shortTitle: string;
  intent: string;
  description: string;
  href: string;
};

export const tools: ToolMeta[] = [
  {
    slug: "heic-to-jpg",
    title: "HEIC to JPG",
    shortTitle: "HEIC → JPG",
    intent: "heic to jpg",
    description:
      "Convert iPhone HEIC / HEIF photos to JPG in your browser. Private — files never leave your device.",
    href: "/heic-to-jpg",
  },
];
