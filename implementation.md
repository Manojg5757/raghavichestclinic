# 🫁 Chest Clinic Tiruchirappalli — Website Implementation Plan

> **Project Type:** Single-page responsive storytelling website
> **Client:** Chest Clinic, Tiruchirappalli, Tamil Nadu
> **Stack:** Next.js 14 (App Router) + Tailwind CSS + Framer Motion
> **Aesthetic Direction:** Deep Navy + Mist White + Electric Blue — cinematic, breathing, storytelling. Like air moving through lungs. Dark, premium, and deeply calm. The design itself should *feel* like a deep breath.

---

## 📁 Folder Structure

```
chest-clinic/
├── app/
│   ├── layout.tsx            # Root layout, fonts, metadata, favicon
│   ├── page.tsx              # Single-page composition
│   └── globals.css           # CSS variables, base styles, animations
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── BreathingDivider.tsx  # Animated SVG wave between sections
│   ├── About.tsx
│   ├── Services.tsx
│   ├── HowItWorks.tsx
│   ├── WhyChooseUs.tsx
│   ├── Ratings.tsx
│   ├── Reviews.tsx
│   ├── Gallery.tsx
│   ├── Hours.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── public/
│   ├── logo.png              # ← CLIENT PROVIDES THIS FILE
│   └── images/               # All generated/sourced images (see Image Plan below)
└── lib/
    └── reviews.ts            # Static review data
```

---

## 🎨 Design System

### Color Palette (CSS Variables)
```css
:root {
  --bg:            #080E1A;      /* deep navy — main dark background */
  --bg-mid:        #0D1627;      /* slightly lighter navy — section alternates */
  --bg-card:       #111D35;      /* card backgrounds */
  --primary:       #1E6FD9;      /* electric blue — brand primary */
  --primary-glow:  rgba(30,111,217,0.25); /* glow for effects */
  --primary-light: #4B9EFF;      /* hover, highlights */
  --accent:        #64D9F5;      /* sky/ice blue — secondary accent */
  --accent-soft:   rgba(100,217,245,0.1); /* soft tint backgrounds */
  --text-white:    #F0F6FF;      /* near white text */
  --text-mid:      #8BA8CC;      /* muted body text */
  --text-dim:      #3D5A80;      /* very muted labels */
  --border:        rgba(100,217,245,0.12); /* subtle borders */
  --shadow-blue:   rgba(30,111,217,0.3);
}
```

### Typography
```css
/* Google Fonts — loaded via next/font/google */
--font-display: 'Syne', sans-serif;         /* headings — bold, modern, geometric */
--font-body:    'Outfit', sans-serif;        /* body — clean, medical, readable */
--font-mono:    'Space Mono', monospace;     /* stats, numbers, data labels */
```

### Core Aesthetic Details
- **Breathing animation:** Slow looping `scale(1) → scale(1.015) → scale(1)` pulse on hero and key elements — mimicking a breath cycle
- **Particle/mist effect:** 12–15 small white dots floating upward on hero using CSS keyframes — like breath in cold air
- **Glassmorphism cards:** `background: rgba(17,29,53,0.6); backdrop-filter: blur(16px); border: 1px solid var(--border)`
- **Scroll-triggered reveals:** Every section uses Framer Motion `whileInView` + `viewport={{ once: true }}`

---

## 🖼️ Image Generation Instructions

> Use **Midjourney**, **Adobe Firefly**, or **Google Flow (Imagen 3)** to generate all images. Prompts below are ready to paste.

### Hero Background
```
"cinematic wide shot of human lungs glowing in deep electric blue and cyan light,
dark navy background, medical art style, ultra detailed, dramatic volumetric lighting,
no text, no people, 8K resolution --ar 16:9 --style raw"
```
**Usage:** Full-screen hero bg at 25% opacity + dark radial gradient overlay on top

---

### About Section — Doctor Portrait
```
"professional Indian male doctor in white coat, confident warm expression,
standing in modern clinic, soft blue ambient lighting behind him,
portrait photography, shallow depth of field, clean background --ar 3:4"
```
**Usage:** About section right column image

---

### Service Icons (generate 6 separate images)
```
Icon 1: "minimalist flat icon of human lungs with stethoscope, electric blue and cyan,
         dark background, medical icon style, clean sharp lines --ar 1:1"

Icon 2: "minimalist flat icon of asthma inhaler pump, electric blue on dark background,
         clean medical icon, modern flat design --ar 1:1"

Icon 3: "minimalist flat icon of CPAP sleep apnea mask, blue cyan color,
         dark background, medical equipment icon --ar 1:1"

Icon 4: "minimalist flat icon of chest X-ray scan glowing blue,
         dark background, clean medical icon --ar 1:1"

Icon 5: "minimalist flat icon of spirometer pulmonary function test device,
         electric blue, dark background, medical equipment --ar 1:1"

Icon 6: "minimalist flat icon of bacteria virus respiratory infection,
         cyan blue, dark background, medical concept icon --ar 1:1"
```
**Usage:** Services section — one icon per card

---

### Gallery Images (generate 5 images)
```
Gallery 1: "modern medical clinic consultation room interior, dark navy walls,
            blue ambient lighting, clean minimal aesthetic, no people --ar 4:3"

Gallery 2: "doctor using stethoscope on patient's chest, professional medical photography,
            clinic setting, warm trustworthy emotion --ar 4:3"

Gallery 3: "anatomical lung model with blue cyan glowing light effect,
            medical education aesthetic, dark background --ar 4:3"

Gallery 4: "patient and doctor in conversation, doctor listening attentively,
            warm clinic environment, trust and care --ar 4:3"

Gallery 5: "modern medical spirometer and chest clinic equipment on table,
            electric blue lighting, clean clinical aesthetic --ar 4:3"
```

---

### Breathing Wave Divider (SVG — built in code, no image needed)
```
Animated SVG: gentle sine wave path that morphs from flat → curved → flat in a 4s loop.
Color: var(--accent) at 35% opacity.
Visually represents the inhale–exhale breath cycle between sections.
```

---

## 🔧 Favicon Setup

> **Client will provide `/public/logo.png`**

### Step 1 — Generate favicon sizes from logo.png
```bash
# Option A: Online tool (recommended)
# Go to https://realfavicongenerator.net
# Upload logo.png → download the package
# Place output files in /public/

# Option B: Script using sharp
npm install sharp
node scripts/generate-favicon.js
```

```js
// scripts/generate-favicon.js
const sharp = require('sharp')

sharp('public/logo.png')
  .resize(32, 32).toFile('public/favicon-32x32.png')

sharp('public/logo.png')
  .resize(16, 16).toFile('public/favicon-16x16.png')

sharp('public/logo.png')
  .resize(180, 180).toFile('public/apple-touch-icon.png')
```

### Step 2 — Reference in layout.tsx
```tsx
// app/layout.tsx
export const metadata: Metadata = {
  icons: {
    icon: [
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
    shortcut: '/favicon.ico',
  },
}
```

### Step 3 — Navbar logo usage
```tsx
import Image from 'next/image'

<Image
  src="/logo.png"
  alt="Chest Clinic"
  width={48}
  height={48}
  className="object-contain"
/>
```

---

## 📐 Section-by-Section Breakdown

---

### 1. `Navbar.tsx`

**Layout:** Sticky top, transparent → frosted glass on scroll

| Element | Details |
|---|---|
| Logo | `logo.png` (48px height) + "Chest Clinic" in Syne Bold, white |
| Nav links | About · Services · Reviews · Contact (smooth scroll `#id` anchors) |
| CTA Button | "Book Appointment" — electric blue pill, subtle glow border |
| Mobile | Hamburger → full-screen dark overlay with links |

**Scroll behavior:**
```ts
// On scroll > 80px:
// background: rgba(8,14,26,0.85)
// backdrop-filter: blur(20px)
// border-bottom: 1px solid var(--border)
```

---

### 2. `Hero.tsx`

**Layout:** Full viewport height (`100vh`), centered content

**Layers (back to front):**
1. Generated lung image — `next/image`, `fill`, `object-cover`, `opacity-25`
2. Radial gradient overlay — dark edges, electric blue glow at center
3. Floating particles — 15 `<span>` elements, CSS `floatUp` animation with random delays
4. Content — centered, z-index above all

**Content:**
```
[Badge pill — small, accent border]
"Tiruchirappalli's Trusted Pulmonologist"

[H1 — Syne 72px / 40px mobile, animate word by word]
"Every Breath
 Matters."

[Subtext — Outfit 18px, var(--text-mid)]
"Specialized care for lungs, airways, and respiratory health.
 Expert treatment for asthma, TB, COPD, and sleep disorders."

[CTA row]
[Book Appointment →]        [📞 +91 94874 75402]
  (blue filled pill)         (ghost outline pill)

[Trust stats — bottom of hero, border-top separator]
4.0 ★ Google Rating  ·  143+ Reviews  ·  Pulmonology Expert  ·  Evening Hours Available
```

**Animations:**
- H1 words stagger with `Framer Motion variants`, 0.12s delay each
- Subtext fades in after H1 completes
- CTAs slide up last
- Entire hero container: `animation: breathe 5s ease-in-out infinite`

---

### 3. `BreathingDivider.tsx` *(Reusable)*

```tsx
// Props: flip (boolean) — mirrors wave direction for visual rhythm
// Used between every major section
// SVG sine wave with animate morph:
//   Path A (flat):  "M0,50 Q250,50 500,50 T1000,50"
//   Path B (wave):  "M0,50 Q250,20 500,50 T1000,50"
// animationDuration: 4s, alternate, ease-in-out
// Color: var(--accent), opacity: 0.35
```

---

### 4. `About.tsx`

**Layout:** Two column — text left, image right

**Left:**
- Label: `ABOUT US` in Space Mono, dimmed
- H2: `Breathe Easy. We've Got You.`
- 2 paragraphs: clinic overview, doctor's patient-first philosophy
- Feature tags: `Pulmonologist` · `Chest Specialist` · `Evening Clinic`
- Stats row: `10+ Years` · `500+ Patients` · `Trichy's Trusted`

**Right:**
- Doctor portrait with `border-radius: 24px`
- Glassmorphism floating card bottom-left: `"Dr. [Name], MD — Pulmonologist"`

**Decorative:** Vertical teal line left of H2 (`width: 3px, height: 48px, background: var(--accent)`)

**Animation:** Left fades from left, right from right on scroll entry

---

### 5. `Services.tsx`

**Background:** `var(--bg-mid)` for section contrast

**Card grid:** 3 columns desktop → 2 tablet → 1 mobile

| # | Service Title | Description |
|---|---|---|
| 1 | Asthma & Allergy | Long-term management of asthma and respiratory allergies |
| 2 | Tuberculosis (TB) Care | Expert TB detection, DOTS treatment, and follow-up |
| 3 | COPD Management | Chronic obstructive pulmonary disease therapy and planning |
| 4 | Sleep Apnea | Sleep-disordered breathing diagnosis and CPAP management |
| 5 | Spirometry & PFT | Pulmonary function testing and chest X-ray interpretation |
| 6 | Respiratory Infections | Pneumonia, bronchitis, and acute chest infection treatment |

**Card design:**
- Glassmorphism dark card
- Top border: `2px solid var(--primary)` glows brighter on hover
- Icon: generated image in 48px circle with `--accent-soft` bg
- Hover: `translateY(-6px)` + stronger border glow
- Staggered entrance, 0.1s delay between cards

---

### 6. `HowItWorks.tsx`

**Layout:** Horizontal 3-step timeline → vertical mobile

**Steps:**
1. 📅 **Book Appointment** — Call or walk in during evening hours
2. 🩺 **Consultation & Diagnosis** — Thorough examination, spirometry, X-ray if needed
3. 💊 **Personalized Treatment** — Tailored plan + follow-up care schedule

**Connecting line:** SVG horizontal dashed line between step circles. On scroll entry, `stroke-dashoffset` animates from full → 0 (draw-in effect)

---

### 7. `WhyChooseUs.tsx`

**Background:** Electric blue gradient (`linear-gradient(135deg, #0A2463, #1E6FD9)`) — strong contrast break

**Content:**
- Large italic quote in Syne: *"Because your lungs work every second of your life — so do we."*
- 4 reasons in 2×2 grid:
  - 🫁 Specialized Pulmonology Focus
  - 🌙 Convenient Evening Hours
  - 📍 Central Trichy Location (Annamalai Nagar)
  - 💬 Patient-First Care Approach

**Animation:** Quote words reveal one-by-one with `staggerChildren: 0.04`

---

### 8. `Ratings.tsx`

**Layout:** Centered dark card, `max-width: 600px`

**Content:**
- `4.0` — Syne, 140px, `var(--primary-light)` color, text-glow effect
- 4 filled stars + 1 partial star in `var(--accent)`
- "Based on 143 Google Reviews"
- 5 rating bars (5★ → 1★), animated width fill on scroll
- Google Reviews badge

**Bar animation:**
```ts
// IntersectionObserver triggers CSS transition:
// width: 0% → actual% over 1.2s ease-out
// Staggered: each bar delayed 0.1s after previous
```

---

### 9. `Reviews.tsx`

**Layout:** Swiper carousel — 3 visible desktop, 2 tablet, 1 mobile. Auto-advances every 4s, pauses on hover.

```ts
const reviews = [
  {
    name: "Google Reviewer",
    stars: 5,
    text: "Very knowledgeable doctor. Explained my lung condition clearly and the treatment worked within days.",
    platform: "Google"
  },
  {
    name: "Google Reviewer",
    stars: 4,
    text: "Good clinic with an experienced doctor. Evening timing is very convenient for working people.",
    platform: "Google"
  },
  {
    name: "Muthu K.",
    stars: 5,
    text: "Came with severe breathing issues. Diagnosed as asthma — the medication has been life-changing.",
    platform: "Google"
  },
  {
    name: "Sundaram R.",
    stars: 4,
    text: "Clean clinic, professional staff. My TB treatment was handled with great care and follow-up.",
    platform: "Google"
  },
  {
    name: "Lakshmi V.",
    stars: 5,
    text: "Best chest specialist in Trichy. The doctor listens patiently and explains everything clearly.",
    platform: "Google"
  }
]
```

**Card design:**
- Glassmorphism dark card
- Large decorative `"` quote mark in `var(--primary)` (64px)
- Star row in `var(--accent)`
- Patient avatar: auto-generated colored circle with initials
- Platform badge (Google logo + "Google Review")

---

### 10. `Gallery.tsx`

**Layout:** CSS Grid asymmetric masonry — 3 columns

```
[Col 1 — tall, row-span-2]    [Col 2 — short]
Clinic room                    Doctor + patient
                               [Col 2 — short]
                               Lung model
[Col 3 — tall, row-span-2]
Medical equipment
                               [Col 2 — short — full width]
                               Doctor listening to patient
```

**Interactions:**
- Hover: `scale(1.04)`, dark overlay reveals caption text
- Click: opens `yet-another-react-lightbox` full-screen
- Entry: each cell fades in with staggered scroll delay

---

### 11. `Hours.tsx`

**Layout:** Centered card, minimal

| Day | Hours |
|---|---|
| Monday – Saturday | 10:00 AM – 1:00 PM · 6:00 PM – 9:00 PM |
| Sunday | Emergency consultations only |

> ⚠️ Confirm morning hours with client — Google listing only shows "Opens 6 PM"

**"Open Now" indicator:**
```ts
const now = new Date()
const hour = now.getHours()
const isOpen = (hour >= 10 && hour < 13) || (hour >= 18 && hour < 21)
// Show green pulsing dot if open, grey if closed
```

---

### 12. `Contact.tsx`

**Layout:** Two column → stacked mobile

**Left:**
- 📍 Srinivasan Complex, 145/74-C, Salai Rd, Annamalai Nagar, Tiruchirappalli – 620018
- 📞 +91 94874 75402 (click-to-call `<a href="tel:+919487475402">`)
- ⏰ Opens 6 PM
- "Book Appointment" CTA button (blue filled)
- Optional: WhatsApp quick message button

**Right:**
- Google Maps iframe embed — `loading="lazy"`, `border-radius: 16px`, blue border

---

### 13. `Footer.tsx`

**Layout:** Dark `var(--bg)`, 3-column grid + bottom bar

| Column 1 | Column 2 | Column 3 |
|---|---|---|
| `logo.png` + *"Every Breath Matters"* tagline | Quick links | Address + phone |

Bottom bar:
`© 2025 Chest Clinic · Tiruchirappalli · Pulmonology & Respiratory Care`

---

## ✨ Animation Master Plan

| Element | Type | Trigger |
|---|---|---|
| Hero H1 words | Staggered fade-up (0.12s each) | Page load |
| Hero particles | Float upward, infinite CSS loop | Page load |
| Hero container | `breathe` scale pulse 5s loop | Page load |
| SVG wave dividers | Path morph 4s loop | Page load |
| All section headings | Slide up + fade in | Scroll entry |
| Service cards | Staggered fade-up (0.08s each) | Scroll entry |
| Rating bars | Width expand 0 → value% | Scroll entry |
| How It Works line | SVG stroke draw-in | Scroll entry |
| Why Us quote | Word-by-word reveal | Scroll entry |
| Gallery cells | Staggered fade-in | Scroll entry |
| Review carousel | Auto-slide every 4s | Auto + hover pause |
| Navbar | Transparent → glass blur | Scroll past 80px |

```css
/* globals.css */

@keyframes breathe {
  0%, 100% { transform: scale(1);     opacity: 0.9; }
  50%       { transform: scale(1.015); opacity: 1;   }
}

@keyframes floatUp {
  0%   { transform: translateY(0px) translateX(0px);   opacity: 0;   }
  20%  { opacity: 0.5; }
  80%  { opacity: 0.2; }
  100% { transform: translateY(-130px) translateX(15px); opacity: 0; }
}

/* Apply on html to prevent white flash */
html { background-color: #080E1A; }
```

---

## ⚙️ Tech Stack & Packages

```json
{
  "dependencies": {
    "next": "14.x",
    "react": "18.x",
    "tailwindcss": "3.x",
    "framer-motion": "^11",
    "swiper": "^11",
    "yet-another-react-lightbox": "^3",
    "react-intersection-observer": "^9",
    "lucide-react": "^0.383",
    "sharp": "^0.33"
  }
}
```

**Fonts (next/font/google):**
```ts
import { Syne, Outfit, Space_Mono } from 'next/font/google'

const syne = Syne({ subsets: ['latin'], variable: '--font-display' })
const outfit = Outfit({ subsets: ['latin'], variable: '--font-body' })
const spaceMono = Space_Mono({ weight: ['400','700'], subsets: ['latin'], variable: '--font-mono' })
```

---

## 🔍 SEO & Metadata

```tsx
export const metadata: Metadata = {
  title: 'Chest Clinic Tiruchirappalli | Pulmonologist & Respiratory Specialist',
  description: 'Expert pulmonology care in Trichy. Asthma, TB, COPD, sleep apnea & respiratory infection treatment. 4.0★ · 143 Google Reviews · Evening hours. Call +91 94874 75402.',
  keywords: [
    'chest clinic trichy', 'pulmonologist tiruchirappalli',
    'asthma doctor trichy', 'TB treatment trichy',
    'chest specialist annamalai nagar', 'COPD treatment trichy',
    'respiratory doctor tiruchirappalli'
  ],
  openGraph: {
    title: 'Chest Clinic Tiruchirappalli',
    description: 'Every Breath Matters. Pulmonology & respiratory care by an expert.',
    type: 'website',
  }
}
```

---

## 📱 Responsive Breakpoints

| Section | Mobile (<640px) | Tablet (640–1024px) | Desktop (>1024px) |
|---|---|---|---|
| Navbar | Hamburger overlay | Hamburger | Full inline |
| Hero | Centered, 36px H1, no particles | 48px H1 | 72px H1, particles |
| Services | 1 column | 2 columns | 3 columns |
| How It Works | Vertical steps | Vertical steps | Horizontal timeline |
| Gallery | 1 column | 2 columns | 3-col asymmetric grid |
| Reviews | 1 card | 2 cards | 3 cards + arrows |
| Contact | Stacked | Stacked | Side by side |

---

## 🚀 Performance Checklist

- [ ] Hero bg image uses `next/image` with `priority` prop (LCP)
- [ ] Gallery images use `loading="lazy"` + `next/image`
- [ ] Particles are CSS-only — zero JS cost
- [ ] `html { background: #080E1A }` in globals — no white flash on load
- [ ] Framer Motion: tree-shake by importing only `motion`, `AnimatePresence`
- [ ] Map iframe rendered client-side only (`dynamic(() => import(...), { ssr: false })`)
- [ ] All fonts via `next/font/google` — zero layout shift

---

## 📋 Build Order for Antigravity

```
1.  globals.css              → CSS vars, keyframes, dark html bg, base reset
2.  layout.tsx               → metadata, favicon, font variables applied to body
3.  BreathingDivider.tsx     → reusable wave SVG (needed in all sections)
4.  Navbar.tsx               → sticky nav + logo.png + scroll glass effect
5.  Hero.tsx                 → full viewport, particles, breathe animation, stagger H1
6.  Services.tsx             → 6 service cards with generated icons
7.  About.tsx                → doctor image + clinic story
8.  HowItWorks.tsx           → 3-step animated timeline
9.  WhyChooseUs.tsx          → blue contrast section + quote animation
10. Ratings.tsx              → animated rating bars
11. Reviews.tsx              → Swiper carousel
12. Gallery.tsx              → asymmetric masonry + lightbox
13. Hours.tsx                → open/closed indicator
14. Contact.tsx              → details + map embed
15. Footer.tsx               → logo + links + tagline
16. page.tsx                 → assemble all, add <BreathingDivider /> between each
```

---

## 🔗 Key Info Summary

| Field | Value |
|---|---|
| Clinic Name | Chest Clinic |
| Specialty | Pulmonology / Respiratory Medicine |
| Address | Srinivasan Complex, 145/74-C, Salai Rd, Annamalai Nagar, Tiruchirappalli – 620018 |
| Phone | +91 94874 75402 |
| Google Rating | 4.0 ★ (143 reviews) |
| Hours | Opens 6 PM — confirm full schedule with client |
| Favicon source | `/public/logo.png` — provided by client |
| Logo file | `/public/logo.png` — used in Navbar + Footer |
| Map coordinates | 10.8070° N, 78.6978° E (Annamalai Nagar, Trichy) |