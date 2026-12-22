import argparse
import functools
import http.server
import socketserver
import subprocess
import sys
import threading
import time
from pathlib import Path
from PIL import Image
import io
import imageio_ffmpeg
from playwright.sync_api import sync_playwright

ROOT = Path(r"c:\Users\db2admin.DESKTOP-F4BQE1P\Desktop\KISHORE-CONTRA-AD")
BUILDER = ROOT / "showreel-builder"
EXPORT_DIR = ROOT / "07-FINAL-EXPORT"
KEYFRAME_DIR = ROOT / "03-MASTER-FRAMES" / "ref2-keyframes"
EXPORT_DIR.mkdir(parents=True, exist_ok=True)
KEYFRAME_DIR.mkdir(parents=True, exist_ok=True)

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass

def start_server(directory: Path):
    handler = functools.partial(QuietHandler, directory=str(directory))
    httpd = socketserver.TCPServer(("127.0.0.1", 0), handler)
    port = httpd.server_address[1]
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    return httpd, port

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--fps", type=int, default=60)
    parser.add_argument("--duration", type=float, default=30.617)
    parser.add_argument("--out", type=str, default=str(EXPORT_DIR / "KISHORE-CONTRA-SHOWREEL-REF2.mp4"))
    parser.add_argument("--audio", type=str, default="")
    parser.add_argument("--keyframes-only", action="store_true")
    args = parser.parse_args()

    httpd, port = start_server(BUILDER)
    url = f"http://127.0.0.1:{port}/showreel.html"
    ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
    out_path = Path(args.out)

    # Save exact ref2 keyframes (16 key beats) so Kishore can inspect or optionally feed into Flow!
    key_beats = [
        (0.60, "01-title-hook"),
        (2.35, "02-groomup-hero"),
        (3.25, "03-hershey-splash"),
        (4.45, "04-journey-booking"),
        (5.90, "05-groomup-collection"),
        (7.00, "06-bounding-box-flash"),
        (7.60, "07-stack-f1-serum"),
        (8.90, "08-stack-hershey-pdp"),
        (10.45, "09-stack-pullback"),
        (10.95, "10-bento-teaser"),
        (12.50, "11-carousel-f2-burger-ar"),
        (14.70, "12-dual-phone-stone"),
        (17.80, "13-tunnel-5wall-journey"),
        (20.60, "14-tilted-mosaic-drop"),
        (23.60, "15-drifting-bento-wall"),
        (29.20, "16-ivory-finale-kishore"),
    ]

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True, channel="chrome")
        page = browser.new_page(viewport={"width": 1600, "height": 1200}, device_scale_factor=1)
        page.goto(url, wait_until="networkidle", timeout=30000)
        try:
            page.evaluate("() => document.fonts.ready")
        except Exception:
            pass
        page.wait_for_timeout(1200)

        # Capture keyframes + contact sheet first
        thumbs = []
        for t_s, name in key_beats:
            page.evaluate(f"window.renderAt({t_s})")
            page.wait_for_timeout(80)
            png_bytes = page.screenshot(type="jpeg", quality=92)
            (KEYFRAME_DIR / f"{name}.jpg").write_bytes(png_bytes)
            im = Image.open(io.BytesIO(png_bytes)).resize((400, 300), Image.Resampling.LANCZOS)
            thumbs.append(im)

        sheet = Image.new("RGB", (1600, 1200), (0, 0, 0))
        for i, im in enumerate(thumbs):
            sheet.paste(im, ((i % 4) * 400, (i // 4) * 300))
        sheet_path = EXPORT_DIR / "SHOWREEL-CONTACT-SHEET.jpg"
        sheet.save(sheet_path, "JPEG", quality=92)
        print(f"Saved 16 keyframes + contact sheet: {sheet_path}", flush=True)

        if args.keyframes_only:
            browser.close()
            httpd.shutdown()
            return

        # Full H.264 60fps MP4 render piped directly into ffmpeg
        total_frames = int(round(args.duration * args.fps))
        cmd = [
            ffmpeg_exe, "-y",
            "-f", "image2pipe", "-vcodec", "mjpeg",
            "-r", str(args.fps), "-i", "-",
        ]
        if args.audio and Path(args.audio).exists():
            cmd += ["-i", args.audio, "-shortest", "-c:a", "aac", "-b:a", "192k"]
        cmd += [
            "-c:v", "libx264", "-preset", "medium", "-crf", "17",
            "-pix_fmt", "yuv420p", "-movflags", "+faststart",
            str(out_path),
        ]

        t0 = time.time()
        print(f"Rendering {total_frames} frames ({args.fps} fps, {args.duration:.3f}s) -> {out_path}", flush=True)
        proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.PIPE)
        for fi in range(total_frames):
            t = fi / args.fps
            page.evaluate(f"window.renderAt({t:.6f})")
            jpg = page.screenshot(type="jpeg", quality=90)
            proc.stdin.write(jpg)
            if (fi + 1) % 180 == 0 or fi + 1 == total_frames:
                el = time.time() - t0
                rate = (fi + 1) / max(0.01, el)
                eta = (total_frames - fi - 1) / max(0.01, rate)
                print(f"  frame {fi+1}/{total_frames} ({100*(fi+1)/total_frames:.1f}%) | {rate:.1f} fps | ETA {eta:.0f}s", flush=True)

        proc.stdin.close()
        stderr = proc.stderr.read().decode("utf-8", errors="ignore")
        rc = proc.wait()
        browser.close()
        httpd.shutdown()

        if rc != 0:
            print("FFMPEG ERROR:\n", stderr[-1500:], file=sys.stderr)
            sys.exit(rc)

        mb = out_path.stat().st_size / (1024 * 1024)
        print(f"DONE! {out_path} ({mb:.2f} MB) in {time.time() - t0:.1f}s", flush=True)

if __name__ == "__main__":
    main()
