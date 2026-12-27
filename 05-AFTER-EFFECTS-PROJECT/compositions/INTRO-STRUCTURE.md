# After Effects Composition Structure — `MASTER_INTRO_5S`

- **Project File:** `05-AFTER-EFFECTS-PROJECT/Kishore-Developer-Showreel.aep`
- **Preview Export:** `07-FINAL-EXPORT/INTRO-5-SECOND-PREVIEW.mp4`
- **Specs:** `1920 × 1080` · `16:9` · `30 fps` · `5.00s` (`150 frames`) · H.264 Main `yuv420p` (`10.2 Mbps` avg, VBR Target `15 Mbps`) · Rec.709 · AAC Stereo `48 kHz` (`189 kbps`)
- **Avatar Usage:** None (geometric `K` monogram vector shape layers only)

## Project Panel Hierarchy

### `01_COMPS/`
1. **`MASTER_INTRO_5S`** (`1920 × 1080`, `30 fps`, `5.00s`, Motion Blur ON, Shutter `180°`)
   - `AUDIO_Intro_SFX_Stereo` (`intro-sfx-stereo.wav` — custom stereo 48kHz sound design)
   - `Polish_Subtle_Glow_Tint` (adjustment layer, micro contrast `+6`)
   - `Sticky_Nav_Ctrl` + sticky top bar (`Nav_Bar_BG`, `Nav_Bar_Rule`, `NavK_*`, `Nav_Wordmark`, `Nav_Links`, `Nav_CTA_BG`, `Nav_CTA_Tx`) — fades out cleanly for the `230%` macro zoom and returns on pull-back
   - `SCENE_01B_PORTFOLIO_CAMERA_RIG` (`PRE_02_PORTFOLIO_SITE`, `collapseTransformation = true`, Anchor/Position/Scale camera rig + velocity-matched Directional Blur)
   - `SCENE_01A_LOGO_HOOK` (`PRE_01_LOGO_HOOK`, whip exit `1.26s → 1.56s` with Directional Blur)
   - `BG_Base_Gallery` (`#FAFAFC`)

2. **`PRE_01_LOGO_HOOK`** (`1920 × 1080`, `0.00s → 1.48s`)
   - `BG_DotGrid` (`bg-dotgrid-1920x1080.png`)
   - `Subtle_Dot_Halo` (4 concentric vector dot rings)
   - `Guide_Left` / `Guide_Right` (dashed trim-path construction lines) + `Anchor_L` / `Anchor_R` + `Coord_Tag`
   - `K_Mark_Ctrl` + `IntroK_Stem`, `IntroK_Upper`, `IntroK_Lower`, `IntroK_Bevel*` (exact `K-Monogram-Black-Flat.svg` + `K-Monogram-Charcoal-Champagne.svg` geometry as native AE Shape Layers)
   - `Wordmark_Reveal_Matte` (Alpha Track Matte) + `Wordmark_KISHORE`
   - `Intro_Role_Micro` (`AI SOFTWARE DEVELOPER • FULL-STACK • UI/UX`)
   - `Figma_BBox` + 4 expression-pinned `BBox_Handle_*` corners + expression-driven live `Dim_Badge_Pill` / `Dim_Badge_Text` (`120 × 124` → `500 × 124`)

3. **`PRE_02_PORTFOLIO_SITE`** (`1920 × 2600` tall continuous-scroll canvas)
   - Hero section (`Y: 84–1080`): eyebrow, track-matted 2-line headline (`Software that turns / ideas into products`), subcopy, primary/secondary buttons, `PRE_03_HERO_SHOWCASE_CARD` (`Hero_Morph_Showcase`), 3-column proof/stack strip (`4+`, `Full-Stack`, `Crafted UI`)
   - Selected Work Accordion (`Y: 1180–2200`):
     - `Row01`: `01 GroomupApp` + `Click_Halftone_Burst` (`PRE_05_DOT_BURST`) + animated `+` → `−` icon + `Click_Ripple_Ring` + `Row01_Drawer_Matte` revealing `PRE_04_GROOMUP_PREVIEW`, description, 4 stack bullets, and CTA
     - `Rows_2to4_Push_Ctrl`: pushes `02 MenuAR`, `03 Hershey's Milkshake`, and `04 Journey Car Rentals` smoothly down by `426 px`
     - `UI_Cursor`: custom vector arrow cursor with tactile click dip at `3.62s`

4. **`PRE_03_HERO_SHOWCASE_CARD`** (`560 × 390`)
   - Animated rounded-corner `Morph_Mask` (squircle → capsule → card) over `hero-aurora-card.png`, transitioning from white `CardK` monogram prism into real `groomup-homepage.png` teaser

5. **`PRE_04_GROOMUP_PREVIEW`** (`720 × 420`)
   - Dark-bezel macOS browser frame (`groomup-app.vercel.app`) with subtle animated scroll on `groomup-homepage.png`

6. **`PRE_05_DOT_BURST`** (`720 × 720`)
   - 7 staggered concentric vector halftone dot rings (`#2563EB` / `#3B82F6`) bursting radially at `3.62s`

### `02_ASSETS/`
- `bg-dotgrid-1920x1080.png`, `hero-aurora-card.png`
- `groomup-homepage.png`, `hershey-splash.png`, `journey-hero.png`, `menuar-expanded.png`
- `K-Monogram-Black-Flat.png`, `K-Monogram-Charcoal-Champagne.png`
- `intro-sfx-stereo.wav` (48kHz 16-bit stereo)
