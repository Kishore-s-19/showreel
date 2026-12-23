import argparse
import functools
import http.server
import io
import socketserver
import subprocess
import sys
import threading
import time
from pathlib import Path
from PIL import Image
import imageio_ffmpeg
from playwright.sync_api import sync_playwright

ROOT = Path(r"c:\Users\db2admin.DESKTOP-F4BQE1P\Desktop\KISHORE-CONTRA-AD")
TUT = ROOT / "jitter-tutorial"
OUT_MP4 = ROOT / "07-FINAL-EXPORT" / "JITTER-TUTORIAL-FROM-SCRATCH.mp4"
OUT_SHEET = ROOT / "07-FINAL-EXPORT" / "JITTER-TUTORIAL-CONTACT-SHEET.jpg"

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass

def start_server(d: Path):
    httpd = socketserver.TCPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(d)))
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd, httpd.server_address[1]

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--fps", type=int, default=30)
    ap.add_argument("--duration", type=float, default=72.0)
    ap.add_argument("--sheet-only", action="store_true")
    args = ap.parse_args()

    httpd, port = start_server(TUT)
    url = f"http://127.0.0.1:{port}/tutorial.html"
    ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()

    sample_ts = [2.2, 9.0, 16.5, 25.0, 32.5, 39.2, 46.5, 53.8, 61.5, 68.5]
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True, channel="chrome")
        page = browser.new_page(viewport={"width": 1920, "height": 1080}, device_scale_factor=1)
        page.goto(url, wait_until="networkidle", timeout=30000)
        try:
            page.evaluate("() => document.fonts.ready")
        except Exception:
            pass
        page.wait_for_timeout(1200)

        # Contact sheet (5x2 = 10 chapters)
        sheet = Image.new("RGB", (1920, 432), (10, 8, 16))
        for idx, t in enumerate(sample_ts):
            page.evaluate(f"window.renderAt({t})")
            page.wait_for_timeout(60)
            b = page.screenshot(type="jpeg", quality=92)
            im = Image.open(io.BytesIO(b)).resize((384, 216), Image.Resampling.LANCZOS)
            sheet.paste(im, ((idx % 5) * 384, (idx // 5) * 216))
        sheet.save(OUT_SHEET, "JPEG", quality=92)
        print(f"Saved tutorial contact sheet: {OUT_SHEET}", flush=True)

        if args.sheet_only:
            browser.close()
            httpd.shutdown()
            return

        total = int(round(args.duration * args.fps))
        cmd = [
            ffmpeg_exe, "-y",
            "-f", "image2pipe", "-vcodec", "mjpeg",
            "-r", str(args.fps), "-i", "-",
            "-c:v", "libx264", "-preset", "medium", "-crf", "18",
            "-pix_fmt", "yuv420p", "-movflags", "+faststart",
            str(OUT_MP4),
        ]
        t0 = time.time()
        print(f"Rendering {total} frames ({args.fps} fps, {args.duration}s) -> {OUT_MP4}", flush=True)
        proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.PIPE)
        for fi in range(total):
            t = fi / args.fps
            page.evaluate(f"window.renderAt({t:.4f})")
            proc.stdin.write(page.screenshot(type="jpeg", quality=88))
            if (fi + 1) % 300 == 0 or fi + 1 == total:
                el = time.time() - t0
                rate = (fi + 1) / max(0.01, el)
                eta = (total - fi - 1) / max(0.01, rate)
                print(f"  frame {fi+1}/{total} ({100*(fi+1)/total:.1f}%) | {rate:.1f} fps | ETA {eta:.0f}s", flush=True)

        proc.stdin.close()
        err = proc.stderr.read().decode("utf-8", errors="ignore")
        rc = proc.wait()
        browser.close()
        httpd.shutdown()
        if rc != 0:
            print("FFMPEG ERROR:\n", err[-1500:], file=sys.stderr)
            sys.exit(rc)
        print(f"DONE! {OUT_MP4} ({OUT_MP4.stat().st_size / (1024*1024):.2f} MB) in {time.time() - t0:.1f}s", flush=True)

if __name__ == "__main__":
    main()
