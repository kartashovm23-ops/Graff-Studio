# Studio Graff

A responsive marketing + booking site for a fictional custom tattoo studio,
built with Next.js (App Router), TypeScript and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

On Windows PowerShell, if `npm.ps1` is blocked, use:

```powershell
npm.cmd install
npm.cmd run dev
```

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run start` — run the production build
- `npm run lint` — ESLint
- `npm run typecheck` — TypeScript, no emit

## Structure

- `src/app` — routes (`/`, `/privacy`) and global layout/styles
- `src/components` — Header, Hero, GraffitiTape, Gallery, GalleryLightbox,
  ArtistCard, Artists, Process, StudioInfo, FAQ, BookingProvider,
  BookingModal, BookingFlow, BookingSuccess, Footer, PlaceholderArt
- `src/data` — editable demo content (gallery, artists, FAQ, studio info)
- `src/lib` — shared types, `.ics` generation, reference-number helper
- `src/hooks` — focus trap and body-scroll-lock hooks used by all modals

## Before launch — replace demo content

- `public/images/studio-graff-scene.png` — the clean production Hero background.
- `public/images/studio-graff-hero.png` — the original visual reference only;
  it contains baked-in interface elements and must not be rendered as the background.
- `public/images/studio-graff-confirmation.png` — reference only; not
  required, the confirmation screen is built from HTML/CSS
- All gallery artwork in `src/data/gallery.ts` (currently decorative
  placeholder art, not real photography)
- Artist bios/portraits in `src/data/artists.ts`
- Studio address, hours, email, phone and map in `src/data/studio.ts`
- `src/app/privacy/page.tsx` — placeholder privacy policy text
- The booking submission in `src/components/BookingFlow.tsx` is simulated
  locally (see the comment marked `PROTOTYPE ONLY`) — wire it up to a real
  API before launch.
