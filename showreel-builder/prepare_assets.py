import shutil
from pathlib import Path
import cv2
from PIL import Image

ROOT = Path(r"c:\Users\db2admin.DESKTOP-F4BQE1P\Desktop\KISHORE-CONTRA-AD")
BUILDER = ROOT / "showreel-builder"
ASSETS = BUILDER / "assets"
ASSETS.mkdir(parents=True, exist_ok=True)

# 1. Extract crisp 96-frame sequences for F1, F2, F4 (1280x720 JPG q=90)
VIDEOS = {
    "f1": ROOT / "04-FLOW-VIDEOS" / "Groomup" / "F1-groomup-serum-1080p.mp4",
    "f2": ROOT / "04-FLOW-VIDEOS" / "MenuAR" / "F2-menuar-burger-ar-1080p.mp4",
    "f4": ROOT / "04-FLOW-VIDEOS" / "Journey" / "F4-journey-sedan-1080p.mp4",
}

for key, path in VIDEOS.items():
    out_dir = ASSETS / key
    out_dir.mkdir(parents=True, exist_ok=True)
    cap = cv2.VideoCapture(str(path))
    i = 0
    while True:
        ok, frame = cap.read()
        if not ok:
            break
        # Crop slightly on bottom-right? NO — keep authentic untouched full frame!
        resized = cv2.resize(frame, (1280, 720), interpolation=cv2.INTER_AREA)
        cv2.imwrite(str(out_dir / f"{i:03d}.jpg"), resized, [cv2.IMWRITE_JPEG_QUALITY, 90])
        i += 1
    cap.release()
    print(f"[{key}] extracted {i} frames from {path.name}")

# 2. Copy & optimize verified project screenshots (NO avatar, NO serum card #4, NO stuck MenuAR /, NO portfolio hero)
IMAGES = {
    "groomup-home.jpg": (ROOT / "02-PROJECT-ASSETS/Groomup/homepage.png", 1600),
    "groomup-collection.jpg": (ROOT / "02-PROJECT-ASSETS/Groomup/collection.png", 1600),
    "groomup-section-01.jpg": (ROOT / "02-PROJECT-ASSETS/Groomup/section-01.png", 1600),
    "groomup-section-02.jpg": (ROOT / "02-PROJECT-ASSETS/Groomup/section-02.png", 1600),
    "groomup-shirts.jpg": (ROOT / "02-PROJECT-ASSETS/Groomup/category-shirts.png", 1600),
    "groomup-tshirts.jpg": (ROOT / "02-PROJECT-ASSETS/Groomup/category-tshirts.png", 1600),
    "groomup-pdp.jpg": (ROOT / "02-PROJECT-ASSETS/Groomup/product-detail.png", 1600),
    "groomup-mobile.jpg": (ROOT / "02-PROJECT-ASSETS/Groomup/mobile-home.png", 780),
    "groomup-full.jpg": (ROOT / "02-PROJECT-ASSETS/Groomup/homepage-full.png", 1280),

    "hershey-splash.jpg": (ROOT / "02-PROJECT-ASSETS/Hershey/section-01.png", 1600),
    "hershey-scroll-22.jpg": (ROOT / "02-PROJECT-ASSETS/Hershey/scroll-22.png", 1600),
    "hershey-scroll-50.jpg": (ROOT / "02-PROJECT-ASSETS/Hershey/scroll-50.png", 1600),
    "hershey-pdp.jpg": (ROOT / "02-PROJECT-ASSETS/Hershey/section-02.png", 1600),
    "hershey-order.jpg": (ROOT / "02-PROJECT-ASSETS/Hershey/scroll-78.png", 1600),
    "hershey-full.jpg": (ROOT / "02-PROJECT-ASSETS/Hershey/homepage-full.png", 1280),

    "journey-home.jpg": (ROOT / "02-PROJECT-ASSETS/Journey/homepage.png", 1600),
    "journey-fleet.jpg": (ROOT / "02-PROJECT-ASSETS/Journey/section-mid-1.png", 1600),
    "journey-tariffs.jpg": (ROOT / "02-PROJECT-ASSETS/Journey/section-mid-2.png", 1600),
    "journey-mobile.jpg": (ROOT / "02-PROJECT-ASSETS/Journey/mobile-home.png", 780),
    "journey-full.jpg": (ROOT / "02-PROJECT-ASSETS/Journey/homepage-full.png", 1280),

    "menuar-desktop.jpg": (ROOT / "02-PROJECT-ASSETS/MenuAR/desktop-expanded.png", 1600),
    "menuar-mobile.jpg": (ROOT / "02-PROJECT-ASSETS/MenuAR/mobile-expanded.png", 780),
    "menuar-closed.jpg": (ROOT / "02-PROJECT-ASSETS/MenuAR/restaurant-desktop.png", 1600),

    "stone-stage.jpg": (ROOT / "03-MASTER-FRAMES/F5-stone-stage-4x3-2k.png", 1600),
}

for out_name, (src, max_w) in IMAGES.items():
    if not src.exists():
        print(f"[MISSING] {src}")
        continue
    im = Image.open(src).convert("RGB")
    if im.width > max_w:
        nh = int(round(im.height * (max_w / im.width)))
        im = im.resize((max_w, nh), Image.Resampling.LANCZOS)
    im.save(ASSETS / out_name, "JPEG", quality=92, optimize=True)
    print(f"[{out_name}] {im.width}x{im.height}")

# 3. Copy crisp K monogram SVGs
for svg_name in ["K-Monogram-Black-Flat.svg", "K-Monogram-Charcoal-Champagne.svg", "K-Monogram-White-Transparent.svg"]:
    shutil.copy2(ROOT / "01-BRAND/Logo" / svg_name, ASSETS / svg_name)
    print(f"[{svg_name}] copied")

# 4. Also save a crisp pre-cropped 4:3 card image for Journey vehicles showcase
veh_dir = ROOT / "02-PROJECT-ASSETS/Journey/assets"
if (veh_dir / "vehicle-sedan.webp").exists():
    im = Image.open(veh_dir / "vehicle-sedan.webp").convert("RGB")
    im.save(ASSETS / "journey-sedan-card.jpg", "JPEG", quality=92)

print("ALL SHOWREEL ASSETS PREPARED.")
