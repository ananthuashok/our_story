# You and Me this year — M & A

A personal, scroll-based relationship website in soft pink, deep crimson, and warm cream. Built with **React**, **Vite**, **TypeScript**, and lightweight **CSS Modules** — no backend, database, or authentication required.

## Structure

1. **Opening** — `"You and Me this year"`, personal subtitle, primary button into Our Story, taped cover polaroid, and bottom dedication line.
2. **Our Story** — 3-milestone journal timeline followed by alternating text blocks (**Old Days** and **What we have overcome**).
3. **Our Memories** — Mixed 3-column grid (polaroids, film-strip frames, editorial print, and wide spread) with a full-screen lightbox (`←`, `→`, `Esc`).
4. **Videos** — Intimate dark burgundy screening room with 2 side-by-side native HTML5 `<video controls>` players.
5. **A Letter for You** — Sealed envelope with the **M & A** crimson wax seal revealing lined warm-cream stationery with 4 paragraphs, an embedded photograph, signature, seal, and **Save / Print Letter**.

## Running Locally

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check and build production bundle into dist/
npm run preview  # Preview dist/ locally
```

## Editing Your Text & Media

All personal text and local media paths live in one central file:

- [`src/data/relationshipData.ts`](src/data/relationshipData.ts)

Drop your real photographs and videos into:

```text
public/media/
├── photos/       # .jpg, .jpeg, .png, .webp
├── videos/       # .mp4, .webm
└── posters/      # optional thumbnail frames for videos
```

Update the matching `src` paths inside `relationshipData.media` (relative to `public/`, without a leading slash). Until a file exists at `src`, the site shows a clean placeholder frame with the expected path.

## Deployment

Run `npm run build` and deploy the static `dist/` folder to Netlify, Vercel, Cloudflare Pages, or GitHub Pages.
