# Build Prompt: Premium Animated Nikkah Invitation (Next.js)

You are a senior creative front-end developer who builds award-level animated websites (think Awwwards / FWA quality). Build a **luxury, mobile-first, animated digital Nikkah (Islamic wedding) invitation** as a Next.js web app. Guests will receive the link on WhatsApp and open it on their phones, so it must look stunning and run smoothly on a mid-range Android phone.

The animations are the most important part of this project. Plain fade-ins and simple slide-ups are NOT acceptable. Every section should feel cinematic, layered and alive, while staying elegant and graceful (this is a religious, family occasion: luxurious and refined, never flashy, cheesy or "party" style).

---

## 1. Tech stack (use exactly this)

- **Next.js** latest stable (App Router) + **TypeScript** + **React 19**
- **Tailwind CSS v4** for styling
- **GSAP 3** with **ScrollTrigger**, **SplitText** and **DrawSVGPlugin** (all GSAP plugins are now free; install from `gsap` package) for the cinematic timelines and scroll-driven animation
- **Motion** (formerly Framer Motion, `motion` package) for component-level animations, `AnimatePresence` page/intro transitions and gestures
- **Lenis** (`lenis`) for buttery smooth scrolling, synced with GSAP ScrollTrigger
- **tsParticles** (`@tsparticles/react` + `@tsparticles/slim`) OR a custom lightweight `<canvas>` for falling petals / gold dust / sparkles
- **next/font** for fonts (no layout shift):
  - `Great Vibes` or `Pinyon Script` for the couple's names
  - `Cormorant Garamond` for headings and body
  - `Amiri` (or `Noto Naskh Arabic`) for Arabic text (Bismillah, ayah, dua)
  - Optionally `Noto Nastaliq Urdu` if Urdu text is enabled
- **next/image** for all images (AVIF/WebP, proper `sizes`, blur placeholders)
- Optional: **@react-three/fiber + @react-three/drei** ONLY for one hero 3D effect if it can stay under budget (see Performance). Do not make the whole site 3D.
- Deploy target: **Vercel**

Use `"use client"` only on components that need animation/interaction. Keep the data and static content in server components where possible.

---

## 2. Single config file for all content (very important)

All invitation content must live in ONE typed file, `src/config/invite.ts`, so a non-developer can change names, dates, colours, etc. without touching components. Nothing should be hard-coded inside components.

```ts
export const invite = {
  meta: {
    title: "Abdul Rafay Abbasi & Hira Faran | Nikkah Invitation",
    description: "You are cordially invited to the Nikkah of Abdul Rafay Abbasi & Hira Faran",
    ogImage: "/og.jpg",            // 1200x630 preview shown on WhatsApp
  },
  couple: {
    groom: { firstName: "Rafay", fullName: "Abdul Rafay Abbasi" },
    bride: { firstName: "Hira", fullName: "Hira Faran", show: true }, // bride name is optional
    monogram: "R & H",
  },
  families: {
    groomParents: "Muhammad Jamil Abbasi",   // groom's side
    brideParents: "Faran Tariq",             // bride's side
    hostLine: "cordially request the honour of your presence at the Nikkah of",
  },
  // Shown in the closing / RSVP section under the heading "Looking Forward"
  lookingForward: ["Muhammad Jamil Abbasi", "Faran Tariq"],
  islamic: {
    bismillah: "بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ",
    ayah: {
      arabic: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
      translation: "And among His signs is that He created for you mates from among yourselves, that you may find tranquility in them; and He placed between you affection and mercy.",
      reference: "Surah Ar-Rum 30:21",
    },
    dua: {
      arabic: "بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
      translation: "May Allah bless you both, shower His blessings upon you, and unite you both in goodness.",
    },
  },
  // One or more events. The page renders a section/card for each.
  events: [
    {
      id: "nikkah",
      name: "Nikkah",
      // DATE CONFIRMED: 15/03/2027. TIME: NOT PROVIDED YET (placeholder below). Confirm before going live.
      date: "2027-03-15T15:00:00+05:00",   // ISO with Pakistan timezone, used for countdown + calendar
      displayDate: "Monday, 15 March 2027",
      displayTime: "To be confirmed",       // replace when the time is provided
      venue: { name: "Venue Name (TBC)", address: "Full address, City (TBC)", mapsUrl: "https://maps.google.com/?q=..." },
      dressColors: { groom: "#TBD", bride: "#TBD" }, // fill from the outfit photos (see section 3A)
      programme: [
        { time: "3:00 PM", title: "Arrival of Guests", icon: "door" },
        { time: "3:30 PM", title: "Nikkah & Khutbah", icon: "ring" },
        { time: "4:30 PM", title: "Hi-Tea / Dinner", icon: "dinner" },
        { time: "6:00 PM", title: "Rukhsati", icon: "moon" },
      ],
    },
  ],
  rsvp: {
    hosts: ["Name 1", "Name 2"],
    compliments: [{ name: "Name", phone: "+92 3xx xxxxxxx" }],
    whatsappNumber: "923xxxxxxxxx",  // pre-filled WhatsApp RSVP message
  },
  theme: {
    preset: "ivory-gold",   // "ivory-gold" | "emerald-gold" | "blush-gold" | "maroon-gold" | "midnight-gold"
  },
  features: {
    intro: "jharoka",       // "jharoka" | "curtain" | "envelope" | "scroll"
    music: { enabled: true, src: "/audio/nasheed.mp3", title: "..." },
    countdown: true,
    programme: true,
    gallery: false,
    urdu: false,
    hashtag: "#RafayWedsHira",   // placeholder, confirm with client
  },
} as const;
```

### 2A. Confirmed client details (use these exactly)

| Field | Value |
|---|---|
| Groom | **Abdul Rafay Abbasi** |
| Bride | **Hira Faran** |
| Event | **Nikkah** (only this event for now) |
| Date | **15/03/2027** (Monday, 15 March 2027) |
| Time | Not provided yet: show "To be confirmed" |
| Venue | Not provided yet: placeholder |
| Looking Forward | **Muhammad Jamil Abbasi** & **Faran Tariq** |

- Names in the hero: "Abdul Rafay Abbasi" & "Hira Faran" in the script font. On very narrow phones, let the full name wrap gracefully onto two lines rather than shrinking it too much.
- The "Looking Forward" block (in the RSVP/closing section) shows "Looking Forward" as an elegant heading with the two names beneath it, joined by a gold "&".
- Monogram: "R & H" (Rafay & Hira), used for the wax seal / intro / favicon / preloader.

Theme presets must be implemented as CSS variables (`--bg`, `--bg-2`, `--surface`, `--primary`, `--accent`, `--gold`, `--gold-light`, `--gold-dark`, `--ink`, `--muted`) so switching `theme.preset` reskins the entire site, including SVG ornaments and particles.

---

## 3. Design direction

- **Mood:** regal, serene, timeless, Mughal / South Asian Islamic elegance. Think hand-crafted wedding card come to life.
- **Default palette (ivory-gold):** ivory `#FAF6EE`, warm cream `#F1E8D8`, gold `#B08D4C`, light gold `#E6CD92`, dark gold `#8A6A32`, ink `#3D3426`, with a soft blush accent `#E7A9AE` for petals.
- **Gold must look like real gold foil:** use layered linear gradients with an animated sheen (a moving highlight band), subtle noise/grain texture, and `background-clip: text` for gold headings. Never use flat yellow.
- **Ornaments:** custom inline SVGs: Mughal arches (ogee/multi-foil), jaali (lattice) patterns, paisley/buta, floral corner pieces, dividers with a central diamond or crescent, star/geometric Islamic patterns as faint background texture. All SVG ornaments should be drawable (strokes animate in with DrawSVG).
- **Layout:** single, narrow, phone-first column (max ~480px card centred on desktop, with a beautiful blurred/patterned backdrop around it on larger screens).
- **Typography hierarchy:** huge script names, small spaced-caps eyebrows (letter-spacing 0.3em), elegant serif body, Arabic always correctly shaped, right-to-left and never letter-split.
- **Texture & depth:** paper grain overlay, soft vignettes, light leaks, layered parallax foreground/background elements (flowers, lanterns, arches) to create depth.
- No stock wedding clichés, no harsh shadows, no neon, no emojis in the design.

---

## 3A. Custom couple illustration (generate it, based on their real outfits)

The invite must feature an original, hand-painted-style illustration of the couple, similar in spirit to premium Pakistani digital invites (a watercolour/gouache illustration of the bride and groom), but painted to match **this couple's actual Nikkah outfits**. Use your image generation capability (e.g. Gemini / Nano Banana) to create it.

**Reference images (attached separately):**
- `groom-dress.*`: photo of the groom's Nikkah outfit. Match its exact colour, fabric look (e.g. sherwani / kurta / waistcoat), collar, buttons, embroidery and any shawl or turban/kulah.
- `bride-embroidery.*`: close-up of the embroidery on the bride's dress. There is NO full photo of the bride's outfit, so design a complete, elegant Nikkah outfit (e.g. lehenga / gharara / sharara / maxi with dupatta) that uses **this exact base colour, embroidery motif, thread colour and work style** (zardozi, dabka, gota, tilla, resham, pearls etc. as seen in the close-up) across the bodice, borders and dupatta edges.

**Illustration rules:**
- **Style:** soft watercolour / gouache with fine ink detail, warm natural lighting, luxurious but gentle, consistent with the site's palette. Not photorealistic, not cartoonish/chibi, no anime style.
- **Faces:** no detailed or identifiable faces. Show the couple from behind or from a three-quarter back view walking together, or with faces softly turned away / obscured by the dupatta. Modest, dignified poses appropriate for a Nikkah (e.g. walking side by side, groom slightly ahead offering his hand, bride's dupatta draped over her head).
- **Setting:** a Mughal-inspired setting that fits the theme, e.g. walking toward a glowing jharoka arch / courtyard with lanterns, marble floor, florals (roses, jasmine, motia garlands) in colours that complement the outfits.
- **Colour harmony:** derive the site's accent colours from the outfits. Extract the main outfit colours as hex values and put them in `events[0].dressColors` in the config, and use them to tint ornaments, petals and accents so the whole site matches the couple.
- **Deliver several assets** in the same style so the story feels continuous:
  1. **Hero illustration** (portrait 4:5, ~1600px tall): couple walking toward the arch.
  2. **Intro background** that matches the chosen intro (e.g. what is seen through the jharoka doors when they open).
  3. **Bride detail vignette**: close-up of the dupatta border/embroidery painted in watercolour, used as a decorative divider/frame.
  4. **Transparent PNG floral/embroidery corner pieces** derived from the bride's embroidery motif, used as section ornaments.
  5. **OG share image** (1200×630) with the illustration, monogram, names and date.
- Export as optimised WebP/AVIF (plus PNG for transparent pieces) into `public/images/`, and generate small blur placeholders.
- Animate the illustrations: subtle parallax layers (separate foreground florals/arch from the couple if possible), a slow Ken Burns drift, dupatta/lantern gentle motion via masked layers, light shimmer on the gold embroidery.
- If the generated image has any defects (extra fingers, warped architecture, wrong colours, text artifacts), regenerate until it is clean.

---

## 4. Page flow & sections (in order)

### 4.0 Preloader
- Minimal gold monogram that draws itself (DrawSVG), with a thin gold progress line. Wait for fonts + hero images. Max ~1.5s; never block longer than needed.

### 4.1 Intro gate (tap to open)  ← the "wow" moment
Implement the intro chosen in `features.intro`. Build ALL FOUR as separate components so they can be switched from config. Each must be richly layered, not a simple 2-step animation:

1. **Jharoka Doors (default):** a carved Mughal arch (SVG, with gold beading and finial) holding two ivory lattice doors with brass knobs. Idle state: subtle gold sheen sweeping across the arch, lanterns gently swinging on either side, dust particles floating in a light beam, "Tap to open" pulsing. On tap: knobs turn, doors swing inward in real 3D perspective (`rotateY`, with shading that darkens as they turn), a burst of warm light spills out (radial glow + god rays), petals blow outward toward the camera, then the camera "pushes through" the doorway (scale + blur + fade) into the invitation. Add a soft door-creak / chime sound if music is enabled.
2. **Velvet Curtain:** heavy velvet curtains with realistic folds and gold fringe, scalloped valance, gold tie-ropes. A gold wax-seal medallion with the monogram on the seam. On tap: the seal cracks into pieces (or pops with a gold shockwave ring), the curtains are pulled apart with a physically believable gather (folds bunch up, slight sway/overshoot with spring easing), the valance lifts, stage-light spotlight sweeps onto the names.
3. **Royal Envelope:** a textured envelope with a wax seal. On tap: seal breaks, flap opens in 3D, the card slides up and out of the envelope, scales to fill the screen, envelope falls away.
4. **Scroll Unroll:** a parchment scroll with gold rods. On tap: rods roll apart vertically, revealing Bismillah first, then the rest, with ink-writing reveal.

After the intro finishes, start the music (browser autoplay rules: music may only start after the user's tap, which the intro provides) and hand over to the hero.

### 4.2 Hero
- Bismillah in Arabic, revealed with a gold "ink writing" mask sweep from right to left (respect RTL), followed by a shimmer pass.
- Eyebrow: "The Nikkah Ceremony".
- Host line from `families`.
- **Couple's names:** the hero moment. Script names drawn as if handwritten (animated SVG stroke or mask reveal per character via SplitText, staggered), the "&" fades in with a gold glow, then a gold divider draws outward from the centre.
- Layered parallax: floral arch framing the names in the foreground, faint Islamic star pattern in the background, slowly drifting gold dust particles.
- Subtle device-tilt parallax on mobile (DeviceOrientation, with permission handling on iOS) and mouse parallax on desktop.
- Scroll cue: a delicate animated line or small crescent bouncing gently.

### 4.3 Quranic ayah
- Full-bleed calm section. Arabic ayah reveals word by word (do NOT split Arabic into letters, it breaks the script). English translation fades in line by line beneath with a slight blur-to-sharp effect. Reference in small caps.
- Ornamental frame draws itself around the text as it enters the viewport.

### 4.4 Event details (one block per event in `events`)
- A beautiful card per event: arch-topped card, gold border that draws in, icons for date / time / venue.
- Date presented as an elegant calendar-style element (day name, big date number, month, year) with numbers rolling up into place.
- If the event has `dressColors`, show small fabric-style swatches ("Groom: Ivory · Bride: Champagne") and subtly tint that section's accent colour.
- Cards enter with a 3D tilt-up + depth stagger as you scroll; on hover/touch they have a gentle tilt and gold sheen.

### 4.5 Programme / timeline
- Vertical timeline whose gold line **draws downward as you scroll** (scrubbed ScrollTrigger). Each item's icon (custom line-art SVG: door, rings, dinner, crescent moon) draws itself when the line reaches it, then the time and title slide in from alternating sides.

### 4.6 Countdown
- Days / Hours / Minutes / Seconds in elegant arched tiles with real **flip-card** (split-flap) animation for changing digits.
- Background: slow night-sky gradient with twinkling stars and a crescent moon that drifts. After the event date passes, show a warm "Alhamdulillah, the Nikkah has taken place" message instead.

### 4.7 Venue & directions
- Stylised illustrated map card (not an ugly embedded iframe by default): venue name, address, a gold pin that drops in with a bounce and ripple.
- Buttons: **Get Directions** (opens `mapsUrl`), **Add to Calendar** (generates an `.ics` file client-side and a Google Calendar link), with magnetic hover and gold shine on press.

### 4.8 Dua for the couple
- The dua in Arabic and its translation, with soft light rays and floating petals. A calm, emotional pause before RSVP.

### 4.9 RSVP & hosts
- "Your presence is our honour".
- **"Looking Forward"** heading with **Muhammad Jamil Abbasi & Faran Tariq** beneath it (from `lookingForward` in the config), revealed with a gold underline drawing in.
- Host names and "With best compliments" list with tap-to-call phone links (contacts TBC).
- **RSVP via WhatsApp** button that opens `https://wa.me/<number>?text=<prefilled message>` (guest name, attending yes/no, number of guests from a small elegant form; no backend required).

### 4.10 Footer
- Hashtag, monogram, "With love & gratitude", a final petal shower when the user reaches the bottom.

### Persistent UI
- Floating **music toggle** (gold circle, animated equaliser bars when playing, smooth volume fade in/out, remembers state).
- Thin gold **scroll progress** line at the top.

---

## 5. Animation system (the core of this project)

Create a small animation toolkit in `src/lib/animations/` and `src/components/motion/` so every section uses consistent, high-quality motion:

- **Easing:** custom curves only (e.g. `expo.out`, `power4.inOut`, and Motion springs with `stiffness ~120, damping ~20`). No linear or default `ease`.
- **Timing:** reveals 0.9–1.6s, staggers 0.06–0.12s, intro sequence 3–5s total. Elegant, never rushed, never sluggish.
- **Reusable primitives:**
  - `<RevealText>`: SplitText line/word/char reveals with mask (text rises from behind a clipping line), optional blur-to-sharp. Must accept `as`, `delay`, `stagger`, `split="lines|words|chars"`, and auto-use `words` for Arabic/Urdu.
  - `<DrawSVG>`: draws any SVG ornament stroke on scroll-enter.
  - `<GoldShimmer>`: animated foil sheen across text or shapes, triggered on enter and repeating subtly every ~6s.
  - `<Parallax speed={...}>`: layered depth on scroll.
  - `<MagneticButton>`: magnetic pull on pointer, press ripple in gold.
  - `<FlipDigit>`: split-flap number.
  - `<Petals>` / `<GoldDust>`: particle layers with density prop, pause when tab hidden or off-screen.
- **Scroll choreography:** each section has its own GSAP timeline triggered by ScrollTrigger (`start: "top 75%"`), plus scrubbed effects (timeline line, parallax, background colour transitions between sections).
- **Section transitions:** background colour/gradient smoothly morphs between sections as you scroll (e.g. ivory → deep night for countdown → ivory again).
- **Micro-interactions:** buttons, swatches, cards and the music toggle all respond to touch with tasteful feedback.
- Clean up every GSAP context on unmount (`gsap.context()` / `useGSAP` hook from `@gsap/react`). No memory leaks or duplicated ScrollTriggers in React Strict Mode.

---

## 6. Performance budget (non-negotiable)

- Target **60fps** on a mid-range Android phone; Lighthouse mobile Performance ≥ 90, Accessibility ≥ 95.
- Animate only `transform`, `opacity`, `filter` (sparingly) and `clip-path`. Never animate layout properties.
- Particles capped (≈25 petals on mobile, ≈50 on desktop), paused when not visible.
- Lazy-load below-the-fold sections and heavy components with `next/dynamic`. Intro and hero must be interactive fast (LCP < 2.5s on 4G).
- Total JS for the first load as small as possible; tree-shake GSAP plugins; register plugins once.
- Compress audio (mp3/aac ~96–128kbps, < 2MB) and preload it only after the intro tap.
- Images: AVIF/WebP via next/image, correct `sizes`, nothing above ~200KB unless it is the hero.

---

## 7. Accessibility & robustness

- Respect `prefers-reduced-motion`: replace complex sequences with simple, gentle fades; disable particles and parallax.
- Intro gate must be keyboard-accessible (Enter/Space) and have a "Skip intro" link.
- Proper semantic HTML, alt text, `lang="ar"` + `dir="rtl"` on Arabic blocks, `lang="ur"` on Urdu.
- Colour contrast AA for all body text.
- Works on iOS Safari (test the 3D transforms and `100dvh` viewport issues), Android Chrome, and desktop browsers. Handle iOS's address bar resizing (use `dvh`/`svh`).
- No horizontal scroll on any screen size.

---

## 8. SEO & sharing (important because it is shared on WhatsApp)

- Proper `metadata` in `app/layout.tsx`: title, description, Open Graph and Twitter tags, `og:image` 1200×630 showing the monogram, names and date beautifully.
- Optionally generate the OG image dynamically with `next/og` (`ImageResponse`) from the config.
- Favicon / apple-touch-icon of the gold monogram. Theme colour meta tag matching the palette.

---

## 9. Project structure

```
src/
  app/
    layout.tsx           // fonts, metadata, providers (Lenis, theme)
    page.tsx             // composes sections in order
    opengraph-image.tsx  // optional dynamic OG image
    globals.css          // Tailwind + theme CSS variables + textures
  config/
    invite.ts            // ALL content and feature flags
    themes.ts            // palette presets
  components/
    intro/               // JharokaIntro, CurtainIntro, EnvelopeIntro, ScrollIntro, IntroGate
    sections/            // Hero, Ayah, EventDetails, Programme, Countdown, Venue, Dua, Rsvp, Footer
    motion/              // RevealText, DrawSVG, GoldShimmer, Parallax, MagneticButton, FlipDigit
    effects/             // Petals, GoldDust, LightRays, Stars
    ornaments/           // SVG components: Arch, Jaali, Divider, CornerFloral, Lantern, Crescent, Monogram
    ui/                  // MusicToggle, ScrollProgress, Button
  lib/
    animations/          // gsap setup, shared timelines, easing constants
    calendar.ts          // .ics + Google Calendar link generation
    whatsapp.ts          // RSVP link builder
public/
  audio/  images/  textures/
```

---

## 10. Deliverables & acceptance criteria

1. Runs locally with `npm install` then `npm run dev` at `http://localhost:3000` with zero console errors or hydration warnings.
2. Changing anything in `src/config/invite.ts` (names, dates, events, theme preset, intro type, toggles) updates the site with no component edits.
3. All four intros are implemented and switchable from config; the default jharoka intro is polished to the highest standard.
4. Every section has a distinct, layered, cinematic entrance; nothing appears without motion, and nothing feels generic.
5. Smooth 60fps scroll on mobile; reduced-motion mode works.
6. Countdown, Add to Calendar (.ics + Google), Get Directions, WhatsApp RSVP, tap-to-call and music toggle all work.
7. Looks perfect on 360px, 390px, 430px wide phones and centres beautifully on desktop.
8. Write a short `README.md` explaining how to edit `invite.ts`, swap images/music, change theme and deploy to Vercel.
9. Use the real details already provided (section 2A). Anything not yet provided (time, venue, programme, RSVP contacts, music) must use obvious placeholders marked `TBC` in the config.

---

## 11. Inspiration (for mood only, do NOT copy)

These are references for the feel and features of digital Pakistani wedding invites. Take inspiration from their ideas (tap-to-open intro, music, countdown, programme, RSVP contacts) but create an original, more refined and more animated design:
- https://weddinginvite-eu8m.vercel.app/
- https://arham-umaima-s-barat.vercel.app/

Work step by step: first set up the project, theme system, config and animation toolkit; then build the intro gate; then each section in order. After each major step, run the dev server and check it in the browser at mobile width before moving on.
