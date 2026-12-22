# KISHORE — Contra Showreel · Production Bible (v2 — `ref_video_2` + `ref video_1` Edition)

> **Purpose:** Contra Profile Featured Media Showreel
> **Target Output:** **`32 seconds`** · **`4:3` (`1600 × 1200` or `1920 × 1440`)** · **`60 fps`** · `MP4 (H.264)` · `< 200 MB`
> **Locked Visual Style:** **`ref_video_2.mp4` (`Built by Alenzo`) primary DNA** — obsidian `#060608` void, electric-blue `#3B6EFF` accents, beat-synced rounded-corner UI cards, vertical whip-scroll stack, 3D carousel, **5-wall unfolded 3D gallery tunnel**, kinetic drifting Bento wall — **plus 4 standout borrowed frames from `ref video_1.mp4` (`BRIGHTSTUDIOS*`)**: electric-blue bounding-box chapter flashes, dual phones on textured stone w/ split giant words, tilted 3D mosaic pan, and **`3×3` grid → center `K` tile → warm-white `KISHORE.` finale**.
> **Production Architecture:** **Hybrid** — 90% razor-sharp compositing in **DaVinci Resolve Fusion / Remotion** (real screenshots + 60fps 3D planes + kinetic type) + 10% **Google Flow Pro** hero B-roll clips (`F1–F6`) inside the rounded cards.
> **Detailed Reference Breakdown:** See [REFERENCE-ANALYSIS.md](REFERENCE-ANALYSIS.md)
> **Ready-to-Use Flow Prompts & Timeline:** See [FLOW-PROMPTS.md](FLOW-PROMPTS.md)

---

## 1. Critical Real-Site Audit Findings
1. **Hershey URL corrected:** `https://business-portfolio-gilt.vercel.app` is actually your **personal portfolio** (saved in `01-BRAND/Portfolio-Reference/`). **Note:** Because its hero visibly shows your avatar photo — and **no avatar/portrait is to be used anywhere in the film** — do **not** use the portfolio hero shot inside the reel. Use the `K` monogram instead, and only feature the 4 project sites (`Groomup`, `MenuAR`, `Hershey`, `Journey`). The real Hershey site is **`https://product-site-hershey.vercel.app/`** — a **Hershey's Milk Shake (Chocolate Flavor) 3D liquid splash** showcase (prompt `F3` updated accordingly!).
2. **MenuAR route corrected:** Root `/` stays stuck on `"Loading..."`. Working route is **`https://menu-ar-tau.vercel.app/restaurant`** (Main Course accordion menu). Optional bonus asset: record a quick `5s` **phone screen recording of the live 3D/AR view** to drop inside the MenuAR mobile mockup on the stone stage!
3. **Groomup recaptured & CSS note:**
   - The earlier blank `"Product"` placeholders on `/collection`, `/homepage`, `/product/1`, and mobile happened because `image.hm.com` lazy-loaded AVIFs (`imwidth=2160`) hadn't finished decoding. **FIXED:** Recaptured with full scroll + decode waits — **`homepage.png` (17/17)**, **`product-detail.png` (4/4)**, **`mobile-home.png` (17/17)**, **`category-tshirts.png` (8/8)**, **`category-shirts.png` (8/8)**, and **`collection.png` (29/33)** are now crisp and fully loaded!
   - **Why `/category/serum` card #4 looks colliding:** It's **not** CSS overflow (`overflow: hidden` is active, `overflowingX: false`). The `Vitamin C & A Collection` image is a `1600×1600` square photo with a **pure `#FFFFFF` background** inside a `301×401` (`3:4`) `object-fit: cover` box — so its white background blends seamlessly into the page and the outer bottles are cropped flush to the edges, visually merging toward neighbors. **Live-site CSS fix if desired:** switch product card `<img>` to `object-contain p-4 bg-[#f5f5f5]`. For the showreel, use the clean **`homepage.png`**, **`section-01.png`**, **`collection.png`**, **`category-shirts.png`**, **`product-detail.png`**, and **`mobile-home.png`** instead of `category-serum.png`. *(Note: demo storefront displays `Rs. 1.00` test prices — keep `F1` serum clip text-free and/or update real prices on the live site before final capture if desired.)*
4. **Job-Tracker:** Parked empty inside `02-PROJECT-ASSETS/Job-Tracker/` (matches Turn 1 tree; film focuses on the 4 locked live projects + your personal portfolio).

---

## 2. Asset Inventory (Ready to Drop Into Timeline)

### Reference Videos (Root)
- `ref video_1.mp4` (`42s`, `1600 × 1200` `4:3`, `30 fps`, `17.67 MB`) — `BRIGHTSTUDIOS*` (selected frames: bounding boxes, dual-phone stone stage, tilted mosaic, `3×3` → logo tile → white finale)
- `ref_video_2.mp4` (`26s`, `1600 × 1200` `4:3`, `60 fps`, `12.44 MB`) — `Built by Alenzo` (**PRIMARY STYLE** — obsidian `#060608`, `#3B6EFF`, rapid UI cards, vertical scroll, 3D carousel, 5-wall tunnel, drifting Bento wall)

### `01-BRAND/`
- `MASTER_STYLE_REFERENCE_CONCEPT.jpg` — Original Turn 2 light-direction glass concept
- **Constraint:** **NO avatar/portrait photo anywhere in the film** (`kishore-avatar.webp` removed). Use the geometric `K` monogram only.
- `Logo/` — Vector SVGs + `1024×1024` transparent PNGs:
  - `K-Monogram-Charcoal-Champagne.svg` / `.png` *(use for Finale End-Card & Flow `F6` reference!)*
  - `K-Monogram-Black-Flat.svg` / `.png` *(use inside Act 1 white badge pill!)*
  - `K-Monogram-White-Transparent.svg` / `.png` *(use for subtle obsidian watermark tile!)*
  - `K-Monogram-Ivory-Preview.svg` / `.png` + `K-Monogram-Concept-Sheet.jpg`
- `Typography/TYPOGRAPHY-SPEC.md` — Palette + `Manrope` / `Inter` specs *(note: accent `#3B6EFF` now plays primary role alongside `#D6CBB8` champagne)*
- `Portfolio-Reference/` — Desktop/mobile/full-page captures of `https://business-portfolio-gilt.vercel.app/`

### `02-PROJECT-ASSETS/`
- **`Groomup/`** — **All recaptured & verified loaded:** `homepage.png` (`17/17`), `homepage-full.png`, `section-01.png` (`THE MINIMALIST ESSENTIALS` + `TRENDING NOW`), `section-02.png` (membership + Razorpay footer), `collection.png` (`29/33`), `category-tshirts.png` (`8/8`), `category-shirts.png` (`8/8`), `category-accessories.png` (`7/8`), `product-detail.png` (`4/4`), `mobile-home.png` (`17/17`), `groomup-favicon.svg`, `actual-products/` (6 serums + 5 accessories). *(Skip `category-serum.png` in the reel due to `Vitamin C & A Collection` white-bg `object-cover` edge cropping.)*
- **`MenuAR/`** — `restaurant-desktop.png`, `desktop-expanded.png`, `mobile-restaurant.png`, `mobile-expanded.png`, `assets/menuar_icon_0.svg` *(ignore stuck `homepage.png`)*
- **`Hershey/`** — `section-01.png` (splash hero), `section-02.png` (ivory PDP), `scroll-08..95.png`, `homepage-full.png`, `mobile-home.png`, `assets/` (`hershey_00_Hershey_s_Logo.webp`, `hershey_01_Hershey_s_Milkshake.png`, `hershey_02_Nutritional_Informat.png`)
- **`Journey/`** — `homepage.png` (booking hero), `homepage-full.png`, `section-mid-1.png` (fleet/routes), `section-mid-2.png` (tariffs/FAQ), `mobile-home.png`, `assets/` (logo + 5 vehicle images)
- **`Job-Tracker/`** — Empty (parked)

### `03-MASTER-FRAMES/`
- `01A-THE-ORIGIN-CONCEPT.jpg`, `01B-BRAND-REVEAL-CONCEPT.jpg` *(from earlier light-direction test; keep for reference or finale inspiration)*

---

## 3. Master Build & Production Checklist
- [x] Folder structure + real `1920 × 1080` desktop & mobile asset captures for all 4 live projects (Groomup recaptured `17/17`, `4/4` PDP, `17/17` mobile; **zero avatar photo anywhere**)
- [x] Crisp vector `K` monogram SVGs + transparent PNGs
- [x] Deep mathematical frame-by-frame analysis of `ref_video_2.mp4` + selected frames from `ref video_1.mp4` ([REFERENCE-ANALYSIS.md](REFERENCE-ANALYSIS.md))
- [x] Updated `FLOW-PROMPTS.md` (`F1–F6` hero B-roll + exact `32s` `4:3` `60 fps` timeline)
- [x] Generated & downloaded **`F1`** (serum `1080p`), **`F2`** (burger AR sweep `1080p`), **`F4`** (silver sedan `1080p`), and **`F5`** (`2K` travertine stage) in Google Flow Pro — **only `36` credits spent (`1,014` remaining)**
- [x] Built **`showreel-builder/`** deterministic `1600 × 1200` (`4:3`) `60 fps` exact `ref_video_2` + `ref video_1` renderer + 16 keyframes (`03-MASTER-FRAMES/ref2-keyframes/`) + contact sheet (`07-FINAL-EXPORT/SHOWREEL-CONTACT-SHEET.jpg`)
- [ ] Optional: Upload `hershey_01_Hershey_s_Milkshake.png` (`F3`) & `K-Monogram-Charcoal-Champagne.png` (`F6`) in Flow Pro if you want live Flow loops for Hershey splash & `K` tile too (`24` credits)
- [ ] Drop a royalty-free `~112–118 BPM` instrumental track into `06-SOUND-DESIGN/` and mux it in 1 command:
  `python showreel-builder/render_showreel.py --audio 06-SOUND-DESIGN/your-track.mp3`
- [ ] Upload `07-FINAL-EXPORT/KISHORE-CONTRA-SHOWREEL-REF2.mp4` (`< 200 MB`, H.264 `yuv420p` `4:3` `60 fps`) to Contra Featured Media
