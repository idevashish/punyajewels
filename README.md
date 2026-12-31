# Punya Jewels

> *Some things are felt before they are worn.*

A cinematic, scroll-driven editorial jewellery website built with Next.js, TypeScript, Tailwind CSS, GSAP ScrollTrigger, and Lenis. Visitors experience five quiet, emotional moments first and explore pricing, specifications, and enquiries second.

## Five-Moment Story

| Scene | Moment | Piece | Motion | Line of Copy |
|---|---|---|---|---|
| 01 · Hero | Morning light, she opens a box | Noor Drop Earrings | Opening scale settle, slow push-in, warm window light leak & macro inset card | *"Some things are felt before they are worn."* |
| 02 · Memory | Her mother fastens a necklace | Viraaj Heirloom Necklace | Cinematic aperture widen & focus glide with clasp detail card | *"Given once. Kept always."* |
| 03 · Celebration | She turns, laughing | Tarang Bell Jhumkas & Mira Sculpted Bangles | Scroll-scrubbed 60-frame HTML5 canvas reel with golden-hour light sweep | *"Let it move with you."* |
| 04 · Quiet | Her hand on her heart | Satya Solitaire Ring | Macro dolly zoom with optical stone glint & macro detail inset | *"A promise you can see."* |
| 05 · Yours | Collection & enquiry | All pieces | Calm filterable grid with subtle 3D tilt cards on hover/touch | *"Which moment is yours?"* |

## Design System

- **Palette**: Deep warm black (`#120E0C`), ivory (`#F6F0E7`), antique gold (`#B8924A`)
- **Typography**: `Cormorant Garamond` for editorial headings, `Inter` for body text and UI labels
- **Motion**: GSAP ScrollTrigger + Lenis smooth scrolling; respects `prefers-reduced-motion` and low-power device preferences with still photography fallbacks
- **Audio**: Optional subtle ambient sound synthesized via Web Audio API (**off by default**)

## Key Features

- **Photography-first editorial scenes** with masked light-glint sweeps, layered parallax petals between scenes 1 and 2, and a scroll-scrubbed 60-frame `<canvas>` sequence for scene 3
- **Dedicated product pages** (`/pieces/[slug]`) with:
  - Click-to-zoom macro photography
  - Interactive drag-to-rotate 360° viewer
  - **Worn on Model** toggle (editorial mood scenes clearly labelled as AI-generated)
  - Metal purity, approximate weight, dimensions, stone details, hallmark notes, and USD guide pricing
- **Private Enquiry Drawer** pre-populated with any selected piece (no invented reviews, ratings, or scarcity timers)
- **Accessible & responsive**: Mobile-first framing, semantic landmarks, descriptive `alt` text, keyboard focus states, and skip-to-content navigation

## Tech Stack

- [Next.js](https://nextjs.org/) (App Router, static prerendering)
- TypeScript
- Tailwind CSS v4
- [GSAP](https://gsap.com/) + ScrollTrigger
- [Lenis](https://lenis.darkroom.engineering/)
- [Lucide React](https://lucide.dev/)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Type-check and build for production
npx tsc --noEmit
npm run build
```

Open `http://localhost:3000` in your browser.

## Project Structure

```text
src/
├── app/
│   ├── globals.css              # Design tokens, glint animation, reduced-motion rules
│   ├── layout.tsx               # Google Fonts (Cormorant Garamond & Inter) & metadata
│   ├── page.tsx                 # Five-moment editorial home page
│   └── pieces/[slug]/page.tsx   # Statically generated product detail pages
├── components/
│   ├── SiteShell.tsx            # Lenis + GSAP sync, header, footer, Enquiry Drawer
│   ├── StoryExperience.tsx      # Scenes 1–5 scroll choreography & canvas scrub
│   ├── CollectionCard3D.tsx     # Subtle 3D tilt cards with specular sheen
│   └── ProductDetailView.tsx    # Macro zoom, 360° spin & worn-on-model viewer
├── data/
│   └── products.ts              # Five hero pieces, story metadata & USD formatting
├── hooks/
│   └── useReducedMotion.ts      # Accessibility & low-power detection
└── lib/
    └── audio.ts                 # Optional Web Audio API ambient tone (off by default)
public/
└── images/                      # Editorial scenes & studio macro product photos
```

## Honesty & Realism Notes

- Editorial mood photographs shown in the five-moment story are AI-generated for storytelling and clearly labelled across the site.
- No fake customer reviews, third-party certificate numbers, or artificial scarcity timers are included.
- The enquiry drawer runs as a client-side preview flow without sending live emails.

Image:

<img width="1469" height="785" alt="Web" src="https://github.com/user-attachments/assets/42d5dcf7-97ec-4e0d-aa5c-4dc90e57c839" />
