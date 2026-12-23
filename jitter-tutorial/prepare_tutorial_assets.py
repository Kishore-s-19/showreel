from pathlib import Path
from PIL import Image

ROOT = Path(r"c:\Users\db2admin.DESKTOP-F4BQE1P\Desktop\KISHORE-CONTRA-AD")
TUT = ROOT / "jitter-tutorial"
ASSETS = TUT / "assets"
ASSETS.mkdir(parents=True, exist_ok=True)

SUB_STEPS = Path(r"C:\Users\db2admin.DESKTOP-F4BQE1P\.gemini\antigravity\brain\30202b32-7210-4559-b8d5-098ab04a707b\.system_generated\steps")

# Crop top header bar (y=0..62) off real Jitter UI screenshots so NO profile avatar badge appears anywhere!
# Actual screenshot size is 1366x593 (or similar) — clamp cleanly to full right edge for Inspector panels.
UI_SHOTS = {
    "ui_timeline.png": (SUB_STEPS / "60/media_0.png", (0, 62, 1366, 593)),
    "ui_layers_group.png": (SUB_STEPS / "124/media_0.png", (0, 62, 1366, 593)),
    "ui_easing.png": (SUB_STEPS / "76/media_0.png", (840, 62, 1366, 593)),
    "ui_inspector_scene.png": (SUB_STEPS / "132/media_0.png", (1095, 62, 1366, 560)),
    "ui_inspector_holder.png": (SUB_STEPS / "143/media_0.png", (1095, 62, 1366, 560)),
    "ui_inspector_scale.png": (SUB_STEPS / "68/media_0.png", (1095, 62, 1366, 560)),
    "ui_inspector_move.png": (SUB_STEPS / "92/media_0.png", (1095, 62, 1366, 560)),
    "ui_scrub_000.png": (SUB_STEPS / "168/media_0.png", (420, 88, 920, 390)),
    "ui_scrub_175.png": (SUB_STEPS / "204/media_0.png", (420, 88, 920, 390)),
    "ui_scrub_350.png": (SUB_STEPS / "224/media_0.png", (420, 88, 920, 390)),
}

for out_name, (src, crop_box) in UI_SHOTS.items():
    if not src.exists():
        print(f"[MISSING UI] {src}")
        continue
    im = Image.open(src).convert("RGB")
    l, t, r, b = crop_box
    box = (max(0, min(l, im.width - 10)), max(0, min(t, im.height - 10)), min(r, im.width), min(b, im.height))
    im = im.crop(box)
    im.save(ASSETS / out_name, "JPEG", quality=92)
    print(f"[{out_name}] {im.width}x{im.height} (from {im.size}, header cropped)")

# Copy clean Kishore project card thumbnails (ZERO avatar!)
SR_ASSETS = ROOT / "showreel-builder/assets"
for name in [
    "groomup-home.jpg",
    "groomup-collection.jpg",
    "groomup-shirts.jpg",
    "groomup-pdp.jpg",
    "journey-fleet.jpg",
    "journey-home.jpg",
    "hershey-splash.jpg",
    "hershey-pdp.jpg",
    "menuar-desktop.jpg",
    "K-Monogram-Charcoal-Champagne.svg",
]:
    src = SR_ASSETS / name
    if src.exists():
        (ASSETS / name).write_bytes(src.read_bytes())
        print(f"[card] {name}")

print("TUTORIAL ASSETS READY.")
