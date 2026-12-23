# KISHORE — Contra Showreel

A `30.6s`, **`1600 × 1200` (`4:3`)**, **`60 fps`**, H.264 (`yuv420p`) motion-graphic portfolio showreel built for Contra Featured Media — combining real live-site captures, a custom vector `K` monogram, Google Flow Pro `1080p` hero B-roll, and a deterministic HTML/CSS-3D + Playwright + FFmpeg rendering pipeline.

## Final Export
- **`07-FINAL-EXPORT/KISHORE-CONTRA-SHOWREEL-REF2.mp4`** (`40.04 MB`, `1600 × 1200` `4:3`, `60 fps`, `H.264`, silent master ready for music)
- **`07-FINAL-EXPORT/SHOWREEL-CONTACT-SHEET.jpg`** — 16-beat preview sheet
- **`07-FINAL-EXPORT/JITTER-TUTORIAL-FROM-SCRATCH.mp4`** (`13.37 MB`, `1920 × 1080`, `30 fps`, `72s`) — Step-by-step tutorial reverse-engineering the Jitter `Animated Web Gallery` template (paired with `JITTER-TEMPLATE-BREAKDOWN.md` and `jitter-tutorial/`)

![Showreel Contact Sheet](07-FINAL-EXPORT/SHOWREEL-CONTACT-SHEET.jpg)

## Showcased Projects
1. **GroomupApp** — [groomup-app.vercel.app](https://groomup-app.vercel.app) (e-commerce storefront, collections, PDP, mobile)
2. **MenuAR** — [menu-ar-tau.vercel.app/restaurant](https://menu-ar-tau.vercel.app/restaurant) (interactive AR restaurant menu)
3. **Hershey's Milk Shake** — [product-site-hershey.vercel.app](https://product-site-hershey.vercel.app) (scroll-driven 3D liquid splash showcase)
4. **Journey Car Rentals** — [journeycarrentals.in](https://journeycarrentals.in) (South India outstation cab booking & fleet)

## Structure
- `01-BRAND/` — Vector `K` monogram SVGs/PNGs, typography spec, style reference
- `02-PROJECT-ASSETS/` — Real `1920 × 1080` desktop & mobile captures and brand assets
- `03-MASTER-FRAMES/` — `F5` `2K` travertine stone stage, concept frames, and `ref2-keyframes/` (`16` beat stills)
- `04-FLOW-VIDEOS/` — `1080p Upscaled` Google Flow Pro B-roll (`F1` serum, `F2` burger AR sweep, `F4` silver sedan)
- `06-SOUND-DESIGN/` — Drop a licensed `~112–118 BPM` instrumental track here to mux into the master MP4
- `07-FINAL-EXPORT/` — Rendered MP4 + contact sheet
- `showreel-builder/` — Deterministic `window.renderAt(t)` HTML/CSS-3D + Playwright + FFmpeg renderer
- `PRODUCTION-BIBLE.md` · `FLOW-PROMPTS.md` · `REFERENCE-ANALYSIS.md` — Full planning docs & prompts

## Rebuild / Add Music
Requires Python 3 with `playwright`, `opencv-python`, `pillow`, and `imageio-ffmpeg` (plus Chrome).

```powershell
# 1. Regenerate showreel-builder/assets/ from project captures & Flow videos
python showreel-builder\prepare_assets.py

# 2. Preview 16 keyframes + contact sheet
python showreel-builder\render_showreel.py --keyframes-only

# 3. Render full 60fps H.264 MP4 (optionally muxing a licensed music track)
python showreel-builder\render_showreel.py --fps 60 --duration 30.617 --audio 06-SOUND-DESIGN\track.mp3
```
