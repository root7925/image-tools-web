# Clearframe — Image Tools Web

> Sibling of Hemingway `shadow/`. Scope authority: `shadow/docs/PROD-ImageToolsWeb.md`  
> **Week 1 shipped locally:** HEIC → JPG (`/heic-to-jpg`)

## Brand

| | |
|--|--|
| Site | **Clearframe** |
| Tagline | Fix the image. Keep moving. |
| Legal | Hemingway Indie |

## Ship gate (Four Questions)

Before any new page, answer in writing:

1. Why website, not App?  
2. Why not AI chat?  
3. How many returns per year (for whom)?  
4. What concrete job finishes on the page?

**Next candidate (passes):** App Store screenshot resize — see `../shadow/docs/PROD-ImageToolsWeb.md`.  
**Cadence:** Ship only when gate passes; weekly is optional.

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
