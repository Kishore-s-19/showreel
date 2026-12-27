import math
import os
import re
import shutil
import subprocess
import wave
import numpy as np
from PIL import Image, ImageDraw
import imageio_ffmpeg

ROOT = r"c:\Users\Kishore\Desktop\showreel"
OUT = os.path.join(ROOT, "05-AFTER-EFFECTS-PROJECT", "assets", "v2")
os.makedirs(OUT, exist_ok=True)
FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()


def probe_video(path):
    p = subprocess.run([FFMPEG, "-i", path], capture_output=True, text=True, errors="replace")
    dm = re.search(r"Duration:\s*(\d+):(\d+):([\d.]+)", p.stderr)
    dur = int(dm.group(1))*3600 + int(dm.group(2))*60 + float(dm.group(3)) if dm else 0.0
    vm = re.search(r"Video:\s*([^,\s]+).*?,\s*(\d+)x(\d+).*?,\s*([\d.]+)\s*fps", p.stderr)
    return {"w": int(vm.group(2)), "h": int(vm.group(3)), "fps": float(vm.group(4)), "dur": round(dur, 2)} if vm else {}


def copy_assets():
    mapping = {
        "groomup_home.png":       r"02-PROJECT-ASSETS\Groomup\homepage.png",
        "groomup_collection.png": r"02-PROJECT-ASSETS\Groomup\collection.png",
        "groomup_pdp.png":        r"02-PROJECT-ASSETS\Groomup\product-detail.png",
        "groomup_shirts.png":     r"02-PROJECT-ASSETS\Groomup\category-shirts.png",
        "groomup_mobile.png":     r"02-PROJECT-ASSETS\Groomup\mobile-home.png",
        "menuar_desktop.png":     r"02-PROJECT-ASSETS\MenuAR\desktop-expanded.png",
        "menuar_mobile.png":      r"02-PROJECT-ASSETS\MenuAR\mobile-expanded.png",
        "hershey_splash.png":     r"02-PROJECT-ASSETS\Hershey\section-01.png",
        "hershey_pdp.png":        r"02-PROJECT-ASSETS\Hershey\section-02.png",
        "hershey_scroll50.png":   r"02-PROJECT-ASSETS\Hershey\scroll-50.png",
        "journey_home.png":       r"02-PROJECT-ASSETS\Journey\homepage.png",
        "journey_fleet.png":      r"02-PROJECT-ASSETS\Journey\section-mid-1.png",
        "journey_tariffs.png":    r"02-PROJECT-ASSETS\Journey\section-mid-2.png",
        "journey_mobile.png":     r"02-PROJECT-ASSETS\Journey\mobile-home.png",
    }
    for dst_name, rel in mapping.items():
        src = os.path.join(ROOT, rel)
        dst = os.path.join(OUT, dst_name)
        shutil.copy2(src, dst)
        im = Image.open(dst)
        print(f"IMG {dst_name}: {im.size}")

    # Copy Flow 1080p hero videos & trim/transcode clean 30fps intra-friendly MP4 (zero variable frame rate issues in AE!)
    vids = {
        "flow_groomup_serum.mp4": r"04-FLOW-VIDEOS\Groomup\F1-groomup-serum-1080p.mp4",
        "flow_menuar_burger.mp4": r"04-FLOW-VIDEOS\MenuAR\F2-menuar-burger-ar-1080p.mp4",
        "flow_journey_sedan.mp4": r"04-FLOW-VIDEOS\Journey\F4-journey-sedan-1080p.mp4",
    }
    for dst_name, rel in vids.items():
        src = os.path.join(ROOT, rel)
        dst = os.path.join(OUT, dst_name)
        meta = probe_video(src)
        print(f"VID_SRC {dst_name}: {meta}")
        # Re-encode silently to rock-solid CFR 30fps H.264 for flawless AE frame decoding
        subprocess.run([
            FFMPEG, "-v", "error", "-y", "-i", src,
            "-an", "-r", "30", "-vf", "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080",
            "-c:v", "libx264", "-preset", "fast", "-crf", "16", "-pix_fmt", "yuv420p", "-g", "15", dst
        ], check=True)
        print(f"VID_OUT {dst_name}: {probe_video(dst)}")


def make_mesh_bg(path, w, h, lobes, grain_std=1.1):
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    nx = xx / max(1, w - 1)
    ny = yy / max(1, h - 1)
    num = np.zeros((h, w, 3), dtype=np.float32)
    den = np.zeros((h, w), dtype=np.float32) + 1e-6
    for cx, cy, sigma, col in lobes:
        g = np.exp(-((nx - cx) ** 2 + (ny - cy) ** 2) / sigma)
        num += g[..., None] * np.array(col, dtype=np.float32)
        den += g
    rgb = num / den[..., None]
    rng = np.random.default_rng(7)
    rgb = np.clip(rgb + rng.normal(0.0, grain_std, rgb.shape), 0, 255).astype(np.uint8)
    Image.fromarray(rgb).save(path)


def make_brand_plates():
    # 1. Luminous airy warm-white SaaS background (Google Vids canvas tinted subtly with Kishore #FF2E00 warmth)
    make_mesh_bg(os.path.join(OUT, "bg_saas_light.png"), 1920, 1080, [
        (0.18, 0.22, 0.45, (255, 255, 255)),
        (0.84, 0.18, 0.35, (255, 241, 236)),
        (0.82, 0.85, 0.40, (245, 247, 252)),
        (0.15, 0.85, 0.42, (255, 247, 243)),
        (0.50, 0.50, 0.65, (252, 252, 253)),
    ], grain_std=0.85)

    # 2. Vivid vermilion-to-coral SaaS aurora plate (for Prompt Bar border, Creating pill, Waveform, Buttons!)
    make_mesh_bg(os.path.join(OUT, "bg_vermilion_aurora.png"), 1920, 1080, [
        (0.12, 0.82, 0.28, (220, 38, 12)),
        (0.38, 0.30, 0.32, (255, 46, 0)),
        (0.72, 0.52, 0.30, (255, 92, 0)),
        (0.90, 0.18, 0.26, (255, 142, 74)),
        (0.55, 0.92, 0.30, (238, 60, 28)),
    ], grain_std=1.2)

    # 3. Soft pastel aurora mist (Google Vids style translucent prompt pill aura, Kishore warm palette!)
    make_mesh_bg(os.path.join(OUT, "bg_soft_pastel_aura.png"), 1920, 1080, [
        (0.15, 0.50, 0.30, (255, 214, 199)),
        (0.45, 0.20, 0.32, (255, 242, 235)),
        (0.78, 0.45, 0.28, (255, 200, 182)),
        (0.60, 0.85, 0.35, (235, 238, 252)),
        (0.30, 0.82, 0.30, (255, 230, 214)),
    ], grain_std=0.75)

    # 4. Subtle light dot grid overlay (airy editorial polish)
    w, h, step = 1920, 1080, 40
    img = Image.new("RGB", (w, h), (252, 252, 253))
    d = ImageDraw.Draw(img)
    for y in range(20, h, step):
        for x in range(20, w, step):
            dx = (x - w * 0.5) / (w * 0.6)
            dy = (y - h * 0.5) / (h * 0.6)
            dist = min(1.0, math.sqrt(dx * dx + dy * dy))
            a = 0.22 + 0.30 * dist
            c = int(round(252 - 36 * a))
            d.ellipse([x - 1.3, y - 1.3, x + 1.3, y + 1.3], fill=(c, c, min(255, c + 4)))
    img.save(os.path.join(OUT, "bg_dotgrid_light.png"))
    print("PLATES OK")


def make_audio(path, duration=48.0, sr=48000):
    """
    48.0s upbeat Google-Vids-caliber SaaS storytelling soundtrack + frame-accurate SFX!
    118 BPM (beat = 0.5085s), F Major / D minor uplifting modern electronic acoustic groove.
    """
    n = int(duration * sr)
    t = np.arange(n, dtype=np.float64) / sr
    L = np.zeros(n, dtype=np.float64)
    R = np.zeros(n, dtype=np.float64)
    rng = np.random.default_rng(2026)

    def add(sl, sr_, start_s):
        idx = int(round(start_s * sr))
        end = min(n, idx + len(sl))
        if 0 <= idx < n and end > idx:
            L[idx:end] += sl[: end - idx]
            R[idx:end] += sr_[: end - idx]

    def biquad_bp(x, fc_arr, q=2.0):
        out = np.zeros_like(x)
        hop, win_len = 512, 2048
        win = np.hanning(win_len)
        freqs = np.fft.rfftfreq(win_len, 1.0 / sr)
        for pos in range(0, len(x), hop):
            seg = x[pos : pos + win_len]
            if len(seg) < win_len:
                seg = np.pad(seg, (0, win_len - len(seg)))
            fc = float(fc_arr[min(pos + hop // 2, len(fc_arr) - 1)])
            fc = max(70.0, min(sr * 0.44, fc))
            bw = fc / q
            resp = np.exp(-0.5 * ((np.log2(np.maximum(freqs, 1.0) / fc)) / (bw / fc * 0.85)) ** 2)
            resp[0] = 0.0
            yf = np.fft.irfft(np.fft.rfft(seg * win) * resp, n=win_len)
            end = min(len(x), pos + win_len)
            out[pos:end] += yf[: end - pos]
        return out * 0.55

    def whoosh(dur, f0, f1, amp=0.22, p0=-0.4, p1=0.4, q=1.8):
        m = int(dur * sr)
        u = np.linspace(0, 1, m)
        env = np.sin(np.pi * np.power(u, 0.78)) ** 1.6
        fc = f0 * (f1 / f0) ** u
        filt = biquad_bp(rng.normal(0, 1, m), fc, q=q)
        body = np.sin(2 * np.pi * np.cumsum(np.linspace(115, 58, m)) / sr) * env * 0.10
        sig = (filt * env + body) * amp
        pan = p0 + (p1 - p0) * u
        return sig * np.sqrt(0.5 * (1 - pan)), sig * np.sqrt(0.5 * (1 + pan))

    def click(f1=1850, f2=3700, amp=0.28, dur=0.036):
        m = int(dur * sr)
        tt = np.arange(m) / sr
        sig = (np.sin(2 * np.pi * f1 * tt) * np.exp(-tt / 0.004) * 0.65 +
               np.sin(2 * np.pi * f2 * tt) * np.exp(-tt / 0.0019) * 0.35) * amp
        k = int(0.0012 * sr)
        sig[:k] += rng.normal(0, 0.22, k) * amp
        return sig, sig * 0.96

    def pluck(freq, dur=0.38, amp=0.09, pan=0.0):
        m = int(dur * sr)
        tt = np.arange(m) / sr
        env = (1.0 - np.exp(-tt / 0.004)) * np.exp(-tt / (dur * 0.34))
        sig = (np.sin(2 * np.pi * freq * tt) +
               0.35 * np.sin(2 * np.pi * freq * 2.0 * tt) * np.exp(-tt / 0.08) +
               0.12 * np.sin(2 * np.pi * freq * 3.0 * tt) * np.exp(-tt / 0.04)) * env * amp
        return sig * math.sqrt(0.5 * (1 - pan)), sig * math.sqrt(0.5 * (1 + pan))

    def kick(amp=0.24, dur=0.22):
        m = int(dur * sr)
        tt = np.arange(m) / sr
        f = 50.0 + 95.0 * np.exp(-tt / 0.022)
        env = (1.0 - np.exp(-tt / 0.003)) * np.exp(-tt / 0.095)
        sig = np.sin(2 * np.pi * np.cumsum(f) / sr) * env * amp
        return sig, sig

    def hat(amp=0.045, dur=0.045):
        m = int(dur * sr)
        tt = np.arange(m) / sr
        env = np.exp(-tt / 0.011)
        sig = rng.normal(0, 1, m) * env * amp
        # crude highpass diff
        sig = np.diff(sig, prepend=0) * 0.6
        return sig, sig * 0.95

    def clap(amp=0.075):
        m = int(0.11 * sr)
        tt = np.arange(m) / sr
        env = np.exp(-tt / 0.026) * (1.0 + 0.5 * np.exp(-((tt - 0.010) / 0.004) ** 2))
        sig = biquad_bp(rng.normal(0, 1, m), np.full(m, 1950.0), q=1.2) * env * amp
        return sig, sig

    def chime_chord(freqs, dur=1.4, amp=0.055):
        for i, f in enumerate(freqs):
            pan = -0.35 + 0.70 * (i / max(1, len(freqs) - 1))
            pl, pr = pluck(f, dur=dur, amp=amp, pan=pan)
            yield pl, pr

    # 1. Warm evolving SaaS chord pad bed across all 48s (Fmaj7 -> Dm7 -> Bbmaj7 -> C6)
    chords = [
        (174.61, 220.00, 261.63, 329.63),  # Fmaj7
        (146.83, 174.61, 220.00, 261.63),  # Dm7
        (116.54, 174.61, 233.08, 293.66),  # Bbmaj7
        (130.81, 196.00, 220.00, 261.63),  # C6
    ]
    beat = 60.0 / 118.0
    bar = beat * 4.0  # ~2.034s

    # Gentle stereo pad
    pad_env = np.clip(t / 0.45, 0, 1) * np.clip((duration - t) / 0.9, 0, 1)
    # Build smooth crossfaded chord pad
    for bi in range(int(duration / bar) + 1):
        t0 = bi * bar
        t1 = min(duration, t0 + bar)
        if t0 >= duration: break
        i0, i1 = int(t0 * sr), int(t1 * sr)
        tt = t[i0:i1] - t0
        seg_env = np.clip(tt / 0.14, 0, 1) * np.clip((t1 - t0 - tt) / 0.18, 0, 1)
        ch = chords[bi % 4]
        energy_mult = 0.75 if t0 < 5.8 else (1.05 if t0 < 44.5 else 0.70)
        for fi, freq in enumerate(ch):
            det = 0.14 * (fi - 1.5)
            a = (0.022 if fi == 0 else 0.011) * energy_mult
            L[i0:i1] += np.sin(2 * np.pi * (freq * 0.5 if fi == 0 else freq - det) * t[i0:i1]) * seg_env * pad_env[i0:i1] * a
            R[i0:i1] += np.sin(2 * np.pi * (freq * 0.5 if fi == 0 else freq + det) * t[i0:i1]) * seg_env * pad_env[i0:i1] * a

    # 2. Optimistic rhythmic groove (118 BPM marimba/pluck arp + soft kick/hat/clap!)
    arp_patterns = [
        [261.63, 329.63, 392.00, 440.00, 392.00, 329.63, 523.25, 440.00],  # Fmaj
        [261.63, 293.66, 349.23, 440.00, 349.23, 293.66, 523.25, 349.23],  # Dm
        [233.08, 293.66, 349.23, 466.16, 349.23, 293.66, 440.00, 349.23],  # Bb
        [261.63, 329.63, 392.00, 523.25, 392.00, 329.63, 440.00, 392.00],  # C
    ]
    total_beats = int(duration / beat)
    for b in range(total_beats):
        tb = b * beat
        if tb > 45.4: break
        bar_idx = (b // 4) % 4
        step_in_bar = b % 4
        # Soft intro: light plucks only 0.4s..5.8s
        if 0.4 <= tb < 5.8:
            if step_in_bar % 2 == 0:
                pl, pr = pluck(arp_patterns[bar_idx][step_in_bar * 2], dur=0.34, amp=0.042, pan=-0.22 if step_in_bar == 0 else 0.22)
                add(pl, pr, tb)
        # Full uplifting SaaS groove 6.0s -> 44.5s!
        elif 6.0 <= tb < 44.6:
            # Wave section boost (41.0 -> 44.2)!
            boost = 1.25 if (40.8 <= tb < 44.2) else 1.0
            kl, kr = kick(amp=0.19 * boost)
            add(kl, kr, tb)
            if step_in_bar in (1, 3):
                cl, cr = clap(amp=0.068 * boost)
                add(cl, cr, tb)
            # Crisp 8th-note hats
            hl, hr = hat(amp=0.036 * boost)
            add(hl, hr, tb + beat * 0.5)
            # Melodic plucks
            for sub in (0, 1):
                note = arp_patterns[bar_idx][step_in_bar * 2 + sub]
                pan = -0.34 if (sub == 0) else 0.34
                pl, pr = pluck(note, dur=0.28, amp=(0.048 if sub == 0 else 0.032) * boost, pan=pan)
                add(pl, pr, tb + sub * beat * 0.5)

    # 3. Frame-accurate Storytelling SFX synced to exact AE timeline!
    # Slot-cycling pops in Act 01 (0.55, 1.15, 1.75, 2.35)
    for st, sf in [(0.55, 523.25), (1.15, 587.33), (1.75, 659.25), (2.35, 783.99)]:
        pl, pr = pluck(sf, dur=0.18, amp=0.065, pan=0.12)
        add(pl, pr, st)

    # Cursor clicks
    for ct in [3.95, 5.45, 11.75, 44.85]:
        cl, cr = click(1750, 3800, amp=0.34, dur=0.040)
        add(cl, cr, ct)

    # Typewriter micro-ticks during prompt typing (6.45 -> 8.60)
    for k in range(18):
        tt = 6.50 + k * 0.095 + rng.uniform(-0.008, 0.008)
        cl, cr = click(2600 + rng.uniform(-180, 220), 4800, amp=0.09, dur=0.015)
        add(cl, cr, tt)

    # Signature scene transition whooshes
    whooshes = [
        (3.15, 0.42, 420, 1650, 0.14, -0.3, 0.3),   # zoom onto [+ Start] pill
        (5.78, 0.58, 260, 2400, 0.25, -0.6, 0.6),   # Vermilion chevron wipe!
        (9.35, 0.45, 1600, 320, 0.18, 0.3, -0.3),   # orbiting icons arrive
        (12.05, 0.50, 350, 2200, 0.20, -0.4, 0.4),  # sparkle Creating pill!
        (14.32, 0.52, 240, 2100, 0.23, -0.5, 0.5),  # Act 04 GroomupApp stencil
        (21.78, 0.52, 1900, 300, 0.22, 0.5, -0.5),  # Act 05 MenuAR
        (28.25, 0.56, 300, 1950, 0.22, -0.4, 0.4),  # Act 06 Hershey orbs
        (34.25, 0.54, 2100, 280, 0.23, 0.4, -0.4),  # Act 07 Journey sedan
        (40.78, 0.52, 280, 2600, 0.26, -0.5, 0.5),  # Act 08 Vermilion Waveform drop!
        (42.22, 0.46, 1750, 320, 0.20, 0.4, -0.4),  # Bento collage wall
        (44.05, 0.44, 340, 1600, 0.18, -0.3, 0.3),  # Play pill reveal
        (45.32, 0.55, 220, 1200, 0.17, 0.0, 0.0),   # End-card settle
    ]
    for ws, wd, f0, f1, amp, p0, p1 in whooshes:
        wl, wr = whoosh(wd, f0, f1, amp=amp, p0=p0, p1=p1)
        add(wl, wr, ws)

    # Sparkle crystalline shimmer at Creating... (12.25s) & End-card resolve (45.45s)!
    for i, bf in enumerate([587.33, 698.46, 880.00, 1046.50, 1174.66, 1396.91]):
        pl, pr = pluck(bf, dur=0.50, amp=0.042, pan=-0.5 + 1.0 * i / 5.0)
        add(pl, pr, 12.25 + i * 0.055)

    for pl, pr in chime_chord([174.61, 261.63, 329.63, 440.00, 523.25, 659.25], dur=2.3, amp=0.068):
        add(pl, pr, 45.45)

    # Clean master normalization & soft tape saturation (-1.2 dBFS peak)
    stereo = np.stack([L, R], axis=1)
    stereo = np.tanh(stereo * 1.18)
    peak = float(np.max(np.abs(stereo))) + 1e-9
    stereo = stereo * (0.86 / peak)
    pcm = (np.clip(stereo, -1.0, 1.0) * 32767.0).astype(np.int16)

    with wave.open(path, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())
    print(f"AUDIO OK: {path} ({duration}s, {sr}Hz stereo, peak={float(np.max(np.abs(stereo))):.3f})")


if __name__ == "__main__":
    copy_assets()
    make_brand_plates()
    make_audio(os.path.join(OUT, "showreel-48s-stereo.wav"))
    print("ALL FULL SHOWREEL ASSETS READY")
