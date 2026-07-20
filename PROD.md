# Clearframe — Image Tools Web

> Sibling of Hemingway `shadow/`. Scope authority: `shadow/docs/PROD-ImageToolsWeb.md`  
> **Week 1 shipped locally:** HEIC → JPG (`/heic-to-jpg`)

## Brand

| | |
|--|--|
| Site | **Clearframe** |
| Tagline | Fix the image. Keep moving. |
| Legal | Hemingway Indie |

## Cadence

1 indexable tool page / week. DoD: works · unique URL · FAQ · sitemap · `SHIP_LOG.md`.

## Stack

Next.js 15 · React 19 · Tailwind 4 · `heic2any` (client-side) · Vercel-ready

## Run

```bash
cd /Users/hongsong/Documents/Hemingway/300/image-tools-web
npm run dev
```

## Live

| | |
|--|--|
| **Production** | https://image-tools-web.vercel.app |
| **HEIC tool** | https://image-tools-web.vercel.app/heic-to-jpg |
| **GitHub** | https://github.com/root7925/image-tools-web |
| **Vercel project** | `image-tools-web` (Git connected — push `main` redeploys) |

Set `NEXT_PUBLIC_SITE_URL` in Vercel when you add a custom domain.

## Deploy

```bash
npx vercel --prod
```
