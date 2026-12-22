# Typography & Brand Visual System — KISHORE Digital Experience Film

## 1. Color Palette (Light / Minimal Editorial Direction)
| Role | Name | Hex | Usage |
|---|---|---|---|
| Primary Canvas | Warm Ivory | `#F6F4EF` | Studio backgrounds, end-card ground, light surfaces |
| Secondary Neutral | Architectural Mist | `#EAE7E0` | Subtle gradient stops, pedestals, soft shadows |
| Primary Ink | Deep Charcoal / Graphite | `#1C1D20` | `K` monogram fill, primary titles, wordmark |
| Metallic Accent | Champagne Silver | `#D6CBB8` | Monogram bevel facet ridges, light glints, hairlines |
| Engineering Accent | Restrained Electric Blue | `#2E6BE6` | Scene 06 architecture node links ONLY (use sparingly) |

## 2. Typefaces (For DaVinci Resolve Post-Production — NEVER in Google Flow)
- **Primary Display & UI:** `Manrope` (Google Fonts, free SIL OFL) — geometric humanist sans with architectural clarity.
- **Fallback / Alternate:** `Inter` (Google Fonts, free SIL OFL) — clean neutral grotesque for tiny lower-thirds and specs.
- **Download:**
  - Manrope: https://fonts.google.com/specimen/Manrope
  - Inter: https://fonts.google.com/specimen/Inter

## 3. On-Screen Text Hierarchy & Title Specs (1920 × 1080 @ 24 fps)
| Scene | Time | Primary Line | Secondary / Lower-Third | Weight / Tracking |
|---|---|---|---|---|
| 01 · Brand Reveal | `00:03.5–00:05.0` | `KISHORE` (next to `K` monogram) | `INDEPENDENT AI SOFTWARE DEVELOPER` / `Ideas deserve to become experiences.` | 600–700 / `+0.18em` caps |
| 02 · GroomupApp | `00:08.5–00:13.0` | `GROOMUP.` | `COMMERCE, ENGINEERED END TO END.` · `React · Spring Boot · MySQL · JWT · Razorpay` | 600 / `+0.14em` |
| 03 · MenuAR | `00:15.5–00:20.0` | `MENUAR.` | `BRIDGING PHYSICAL AND DIGITAL EXPERIENCES.` | 600 / `+0.14em` |
| 04 · Hershey | `00:22.5–00:27.0` | `HERSHEY.` | `CRAFTING DIGITAL BRAND EXPERIENCES.` | 600 / `+0.14em` |
| 05 · Journey | `00:29.5–00:34.0` | `JOURNEY CAR RENTALS.` | `TECHNOLOGY THAT MOVES BUSINESSES FORWARD.` | 600 / `+0.14em` |
| 06 · Engineering | `00:36.0–00:41.0` | `ENGINEERED TO WORK TOGETHER.` | `REACT  /  JAVA  /  SPRING BOOT  /  MYSQL  /  REST APIs` *(only verified tech used)* | 600 / `+0.16em` |
| 07 · Convergence | `00:42.5–00:46.0` | `FOUR PROJECTS. ONE CREATIVE MINDSET.` | *(none)* | 500 / `+0.16em` |
| 08 · Brand Finale | `00:46.5–00:50.0` | `K` monogram + `KISHORE` | `AI SOFTWARE DEVELOPER` · `Ideas deserve to become experiences.` · `LET'S CREATE SOMETHING MEANINGFUL.` | 600–700 / `+0.18em` |

## 4. Brand Mark Assets in `01-BRAND/Logo/`
- `K-Monogram-Charcoal-Champagne.svg` & `.png` — Primary mark on light/ivory backgrounds (transparent bg).
- `K-Monogram-Ivory-Preview.svg` & `.png` — Reference swatch on `#F6F4EF`.
- `K-Monogram-Black-Flat.svg` & `.png` — Solid `#111111` monochrome flat vector mark (transparent bg).
- `K-Monogram-White-Transparent.svg` & `.png` — Solid `#F6F4EF` light mark for dark scenes/overlays (transparent bg).
- `K-Monogram-Concept-Sheet.jpg` — Original Nano Banana concept sheet.

## 5. Motion & Safe-Area Rules
- Title opacity fade: `12–18 frames` ease-out in, subtle `6–10 px` vertical rise (no bounce/slide gimmicks).
- Safe margin: Keep titles inside `10%` title-safe frame (`x: 192–1728`, `y: 108–972`).
- Hold final `0.5s` of Scene 01 and final `2.5–3s` of Scene 08 completely stable for readability.
- Avoid placing titles over busy UI pixels — use negative space (`left 45%` in Scenes 01 & 08).
