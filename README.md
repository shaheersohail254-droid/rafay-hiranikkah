# Digital Nikkah Invitation — Abdul Rafay Abbasi & Hira Faran

A mobile-first, animated digital Nikkah invitation built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **GSAP 3** (`ScrollTrigger`, `SplitText`, `DrawSVGPlugin`), **Motion**, and **Lenis**.

---

## 1. Editing All Content (`src/config/invite.ts`)

Every piece of invitation content lives in **one typed file**: `src/config/invite.ts`. You do not need to touch any React components to update names, dates, times, venue, contacts, theme, or intro style.

### Confirming TBC Placeholders Before Launch
Search for `TBC` in `src/config/invite.ts` and update:
- `events[0].date` & `events[0].displayTime` — update the exact Nikkah start time (`+05:00` PKT).
- `events[0].venue` — replace `name`, `address`, and `mapsUrl` with the confirmed venue & Google Maps link.
- `events[0].programme` — confirm the ceremony timings.
- `rsvp.compliments` & `rsvp.whatsappNumber` — add real family contact names, phone numbers, and the WhatsApp number (digits only with country code, e.g., `"923001234567"`).
- `features.hashtag` — confirm the couple's hashtag.

---

## 2. Switching Theme & Intro Style

In `src/config/invite.ts`:

```ts
theme: {
  preset: "ivory-gold", // "ivory-gold" | "emerald-gold" | "blush-gold" | "maroon-gold" | "midnight-gold"
},
features: {
  intro: "jharoka",     // "jharoka" | "curtain" | "envelope" | "scroll"
  music: { enabled: true, src: "/audio/nasheed.mp3", title: "Serene Nikkah Nasheed" },
  countdown: true,
  programme: true,
  urdu: false,
}
```

Theme CSS variables are defined in `src/config/themes.ts` and automatically reskin backgrounds, typography, SVG ornaments, and particles.

---

## 3. Swapping Illustrations & Music

- **Illustrations** live in `public/images/`:
  - `hero-couple.webp` (4:5 portrait couple illustration)
  - `intro-courtyard.webp` (courtyard seen behind the jharoka doors)
  - `bride-vignette.webp` (bridal dupatta embroidery border divider)
  - `floral-corner.png` (transparent corner ornament)
- **WhatsApp Preview Image**: `public/og.jpg` (`1200×630`) and dynamic `src/app/opengraph-image.tsx`.
- **Music**: Replace `public/audio/nasheed.mp3` with any compressed MP3 (`96–128kbps`, ideally `< 2 MB`).

---

## 4. Local Development & Deploying to Vercel

```bash
npm install
npm run dev
```

Open `http://localhost:3000` (best previewed in mobile device mode at `390×844`).

### Deploy to Vercel
1. Push this repository to GitHub / GitLab / Bitbucket.
2. Import the project in [Vercel](https://vercel.com/new).
3. Leave build command as `npm run build` and click **Deploy**.
