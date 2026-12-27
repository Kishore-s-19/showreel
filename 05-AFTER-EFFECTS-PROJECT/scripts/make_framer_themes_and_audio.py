import math
import os
import wave
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

OUT = r"c:\Users\Kishore\Desktop\showreel\05-AFTER-EFFECTS-PROJECT\assets\v3"
V2 = r"c:\Users\Kishore\Desktop\showreel\05-AFTER-EFFECTS-PROJECT\assets\v2"
os.makedirs(OUT, exist_ok=True)


def get_font(size, bold=False):
    candidates = (
        ["C:/Windows/Fonts/segoeuib.ttf", "C:/Windows/Fonts/arialbd.ttf"]
        if bold else
        ["C:/Windows/Fonts/segoeui.ttf", "C:/Windows/Fonts/arial.ttf"]
    )
    for c in candidates:
        if os.path.exists(c):
            return ImageFont.truetype(c, size)
    return ImageFont.load_default()


def make_theme_editorial(path, w=1200, h=760):
    """Modern Framer Template 1: Swiss Editorial Minimal"""
    im = Image.new("RGB", (w, h), (247, 244, 238))
    d = ImageDraw.Draw(im)
    # Minimal nav bar
    d.line([(0, 68), (w, 68)], fill=(224, 219, 210), width=2)
    d.text((48, 22), "ATELIER.", fill=(18, 19, 22), font=get_font(22, bold=True))
    for i, lbl in enumerate(["Work", "About", "Journal", "Contact"]):
        d.text((w - 420 + i * 96, 25), lbl, fill=(90, 90, 96), font=get_font(17))
    # Editorial headline
    d.text((48, 128), "MINIMALIST DESIGN SYSTEM  /  2026", fill=(130, 124, 114), font=get_font(15, bold=True))
    d.text((48, 168), "Quiet confidence", fill=(17, 18, 21), font=get_font(78, bold=True))
    d.text((48, 254), "for modern brands.", fill=(17, 18, 21), font=get_font(78, bold=True))
    d.text((52, 366), "Editorial typography, generous whitespace, and crisp responsive grids.", fill=(95, 92, 86), font=get_font(21))
    d.rounded_rectangle([50, 422, 238, 474], radius=26, fill=(17, 18, 21))
    d.text((88, 437), "Explore work", fill=(255, 255, 255), font=get_font(18, bold=True))
    # Architectural showcase blocks
    d.rounded_rectangle([48, 520, 408, 720], radius=16, fill=(228, 222, 212))
    d.rounded_rectangle([432, 520, 792, 720], radius=16, fill=(32, 33, 38))
    d.text((470, 560), "01", fill=(235, 230, 222), font=get_font(62, bold=True))
    d.text((472, 636), "Brand Architecture", fill=(180, 178, 172), font=get_font(20))
    d.rounded_rectangle([816, 520, 1152, 720], radius=16, fill=(255, 92, 0))
    d.text((854, 560), "02", fill=(255, 255, 255), font=get_font(62, bold=True))
    d.text((856, 636), "Interactive Web", fill=(255, 236, 224), font=get_font(20))
    # Right floating preview pill
    d.rounded_rectangle([818, 128, 1152, 474], radius=20, fill=(255, 255, 255), outline=(224, 219, 210), width=2)
    d.ellipse([858, 168, 928, 238], fill=(228, 222, 212))
    d.rounded_rectangle([858, 272, 1106, 294], radius=6, fill=(18, 19, 22))
    d.rounded_rectangle([858, 312, 1054, 328], radius=5, fill=(195, 190, 180))
    d.rounded_rectangle([858, 342, 1012, 358], radius=5, fill=(215, 210, 200))
    d.rounded_rectangle([858, 396, 1016, 438], radius=21, fill=(255, 46, 0))
    d.text((888, 407), "Case study →", fill=(255, 255, 255), font=get_font(16, bold=True))
    im.save(path)


def make_theme_dark_saas(path, w=1200, h=760):
    """Modern Framer Template 2: Obsidian Dark Glass SaaS"""
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    nx, ny = xx / w, yy / h
    base = np.zeros((h, w, 3), dtype=np.float32)
    base[..., 0] = 11; base[..., 1] = 12; base[..., 2] = 18
    g1 = np.exp(-((nx - 0.78) ** 2 + (ny - 0.28) ** 2) / 0.14)
    g2 = np.exp(-((nx - 0.22) ** 2 + (ny - 0.80) ** 2) / 0.18)
    base[..., 0] += g1 * 120 + g2 * 28
    base[..., 1] += g1 * 48 + g2 * 80
    base[..., 2] += g1 * 210 + g2 * 220
    im = Image.fromarray(np.clip(base, 0, 255).astype(np.uint8))
    d = ImageDraw.Draw(im)
    # Nav
    d.rounded_rectangle([46, 26, 78, 58], radius=8, fill=(255, 46, 0))
    d.text((92, 27), "NEXUS UI", fill=(255, 255, 255), font=get_font(20, bold=True))
    d.rounded_rectangle([w - 190, 22, w - 46, 62], radius=20, fill=(255, 255, 255))
    d.text((w - 156, 31), "Launch app", fill=(12, 14, 20), font=get_font(16, bold=True))
    # Badge & headline
    d.rounded_rectangle([54, 128, 300, 162], radius=17, fill=(28, 32, 48), outline=(72, 82, 118), width=2)
    d.text((76, 136), "•  NEXT-GEN SAAS TEMPLATE", fill=(165, 180, 252), font=get_font(13, bold=True))
    d.text((54, 188), "Ship products", fill=(255, 255, 255), font=get_font(74, bold=True))
    d.text((54, 270), "at warp speed.", fill=(165, 180, 252), font=get_font(74, bold=True))
    d.text((56, 376), "Glassmorphic dashboards, live analytics, and crisp dark UI.", fill=(160, 168, 188), font=get_font(20))
    d.rounded_rectangle([54, 428, 232, 478], radius=12, fill=(99, 102, 241))
    d.text((92, 443), "Get started", fill=(255, 255, 255), font=get_font(18, bold=True))
    # Right Dashboard Mockup card
    d.rounded_rectangle([668, 126, 1146, 486], radius=22, fill=(20, 23, 34), outline=(58, 66, 92), width=2)
    d.text((702, 160), "Conversion Rate", fill=(150, 160, 185), font=get_font(16))
    d.text((702, 190), "+48.6%", fill=(52, 211, 153), font=get_font(48, bold=True))
    # Sparkline bars
    bar_vals = [52, 74, 62, 95, 84, 122, 108, 148, 138, 178, 162, 198]
    for i, bv in enumerate(bar_vals):
        bx = 702 + i * 35
        col = (99, 102, 241) if i < 9 else (255, 92, 0)
        d.rounded_rectangle([bx, 446 - bv, bx + 22, 446], radius=5, fill=col)
    # Bottom 3 metric tiles
    stats = [("99.9%", "Uptime SLA"), ("12ms", "Avg. latency"), ("4.9 / 5", "User rating")]
    for i, (big, lbl) in enumerate(stats):
        x0 = 54 + i * 372
        d.rounded_rectangle([x0, 536, x0 + 344, 698], radius=20, fill=(20, 23, 34), outline=(50, 56, 78), width=2)
        d.text((x0 + 32, 572), big, fill=(255, 255, 255), font=get_font(48, bold=True))
        d.text((x0 + 34, 636), lbl, fill=(148, 158, 180), font=get_font(19))
    im.save(path)


def make_theme_bold_studio(path, w=1200, h=760):
    """Modern Framer Template 3: Bold Geometric Creative Studio (Google Vids yellow/coral energy!)"""
    im = Image.new("RGB", (w, h), (255, 224, 71))
    d = ImageDraw.Draw(im)
    # Bold playful Framer geometric shapes
    d.rounded_rectangle([54, 52, 690, 490], radius=28, fill=(255, 224, 71), outline=(17, 17, 17), width=4)
    d.text((92, 92), "BOLD STUDIO  ·  FRAMER", fill=(17, 17, 17), font=get_font(17, bold=True))
    d.text((92, 138), "Make", fill=(17, 17, 17), font=get_font(92, bold=True))
    d.text((92, 236), "it pop.", fill=(255, 46, 0), font=get_font(92, bold=True))
    d.text((96, 362), "Playful color blocks, kinetic motion,", fill=(32, 32, 32), font=get_font(22))
    d.text((96, 392), "and unforgettable brand presence.", fill=(32, 32, 32), font=get_font(22))
    # Right geometric bento tiles
    d.ellipse([726, 52, 938, 264], fill=(255, 92, 0), outline=(17, 17, 17), width=4)
    d.rounded_rectangle([960, 52, 1146, 490], radius=92, fill=(17, 17, 17))
    d.text((1008, 178), "GO", fill=(255, 224, 71), font=get_font(54, bold=True))
    d.text((1004, 240), "LIVE", fill=(255, 255, 255), font=get_font(54, bold=True))
    d.rounded_rectangle([726, 286, 938, 490], radius=28, fill=(255, 255, 255), outline=(17, 17, 17), width=4)
    d.text((768, 362), "№ 24", fill=(17, 17, 17), font=get_font(44, bold=True))
    # Bottom pill + cards
    d.rounded_rectangle([54, 520, 480, 704], radius=92, fill=(255, 255, 255), outline=(17, 17, 17), width=4)
    d.text((112, 586), "View showcase →", fill=(17, 17, 17), font=get_font(32, bold=True))
    d.rounded_rectangle([508, 520, 1146, 704], radius=28, fill=(255, 168, 184), outline=(17, 17, 17), width=4)
    d.text((552, 566), "CRAFTED FOR MODERN CREATORS", fill=(17, 17, 17), font=get_font(18, bold=True))
    d.text((552, 608), "High-contrast storytelling layouts.", fill=(52, 22, 30), font=get_font(28, bold=True))
    im.save(path)


def make_gradient_text_bg(path, w=900, h=200):
    """Vivid vermilion -> coral -> rose gradient for 'Groomup website' text fill!"""
    xx = np.linspace(0, 1, w, dtype=np.float32)[None, :]
    c0 = np.array([255, 46, 0], dtype=np.float32)     # #FF2E00
    c1 = np.array([255, 92, 0], dtype=np.float32)     # #FF5C00
    c2 = np.array([225, 29, 72], dtype=np.float32)    # #E11D48
    rgb = np.zeros((h, w, 3), dtype=np.float32)
    m = xx < 0.5
    u = np.where(m, xx * 2.0, (xx - 0.5) * 2.0)[..., None]
    row = np.where(m[..., None], c0 * (1 - u) + c1 * u, c1 * (1 - u) + c2 * u)
    rgb = np.repeat(row, h, axis=0)
    Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8)).save(path)


def make_audio(path, duration=52.0, sr=48000):
    """52.0s upbeat Google-Vids-style SaaS music + frame-accurate SFX matching new storyboard!"""
    n = int(duration * sr)
    t = np.arange(n, dtype=np.float64) / sr
    L = np.zeros(n, dtype=np.float64)
    R = np.zeros(n, dtype=np.float64)
    rng = np.random.default_rng(77)

    def add(sl, sr_, s0):
        idx = int(round(s0 * sr))
        end = min(n, idx + len(sl))
        if 0 <= idx < n and end > idx:
            L[idx:end] += sl[:end - idx]
            R[idx:end] += sr_[:end - idx]

    def bp(x, fc_arr, q=2.0):
        out = np.zeros_like(x)
        hop, wl = 512, 2048
        win = np.hanning(wl)
        freqs = np.fft.rfftfreq(wl, 1.0 / sr)
        for pos in range(0, len(x), hop):
            seg = x[pos:pos + wl]
            if len(seg) < wl: seg = np.pad(seg, (0, wl - len(seg)))
            fc = max(70.0, min(sr * 0.44, float(fc_arr[min(pos + hop // 2, len(fc_arr) - 1)])))
            bw = fc / q
            resp = np.exp(-0.5 * ((np.log2(np.maximum(freqs, 1.0) / fc)) / (bw / fc * 0.85)) ** 2)
            resp[0] = 0.0
            yf = np.fft.irfft(np.fft.rfft(seg * win) * resp, n=wl)
            end = min(len(x), pos + wl)
            out[pos:end] += yf[:end - pos]
        return out * 0.55

    def whoosh(dur, f0, f1, amp=0.22, p0=-0.4, p1=0.4):
        m = int(dur * sr)
        u = np.linspace(0, 1, m)
        env = np.sin(np.pi * np.power(u, 0.78)) ** 1.6
        filt = bp(rng.normal(0, 1, m), f0 * (f1 / f0) ** u, q=1.8)
        body = np.sin(2 * np.pi * np.cumsum(np.linspace(115, 58, m)) / sr) * env * 0.10
        sig = (filt * env + body) * amp
        pan = p0 + (p1 - p0) * u
        return sig * np.sqrt(0.5 * (1 - pan)), sig * np.sqrt(0.5 * (1 + pan))

    def click(f1=1800, f2=3700, amp=0.30, dur=0.036):
        m = int(dur * sr)
        tt = np.arange(m) / sr
        sig = (np.sin(2 * np.pi * f1 * tt) * np.exp(-tt / 0.004) * 0.65 +
               np.sin(2 * np.pi * f2 * tt) * np.exp(-tt / 0.0019) * 0.35) * amp
        k = int(0.0012 * sr)
        sig[:k] += rng.normal(0, 0.22, k) * amp
        return sig, sig * 0.96

    def pluck(freq, dur=0.34, amp=0.08, pan=0.0):
        m = int(dur * sr)
        tt = np.arange(m) / sr
        env = (1.0 - np.exp(-tt / 0.004)) * np.exp(-tt / (dur * 0.34))
        sig = (np.sin(2 * np.pi * freq * tt) +
               0.32 * np.sin(2 * np.pi * freq * 2.0 * tt) * np.exp(-tt / 0.08)) * env * amp
        return sig * math.sqrt(0.5 * (1 - pan)), sig * math.sqrt(0.5 * (1 + pan))

    def kick(amp=0.22):
        m = int(0.22 * sr)
        tt = np.arange(m) / sr
        f = 50.0 + 95.0 * np.exp(-tt / 0.022)
        sig = np.sin(2 * np.pi * np.cumsum(f) / sr) * (1 - np.exp(-tt / 0.003)) * np.exp(-tt / 0.095) * amp
        return sig, sig

    def clap(amp=0.07):
        m = int(0.11 * sr)
        tt = np.arange(m) / sr
        env = np.exp(-tt / 0.026)
        sig = bp(rng.normal(0, 1, m), np.full(m, 1950.0), q=1.2) * env * amp
        return sig, sig

    def hat(amp=0.036):
        m = int(0.045 * sr)
        tt = np.arange(m) / sr
        sig = np.diff(rng.normal(0, 1, m) * np.exp(-tt / 0.011) * amp, prepend=0) * 0.6
        return sig, sig * 0.95

    chords = [
        (174.61, 220.00, 261.63, 329.63),
        (146.83, 174.61, 220.00, 261.63),
        (116.54, 174.61, 233.08, 293.66),
        (130.81, 196.00, 220.00, 261.63),
    ]
    beat = 60.0 / 118.0
    bar = beat * 4.0
    pad_env = np.clip(t / 0.45, 0, 1) * np.clip((duration - t) / 1.0, 0, 1)
    for bi in range(int(duration / bar) + 1):
        t0, t1 = bi * bar, min(duration, (bi + 1) * bar)
        if t0 >= duration: break
        i0, i1 = int(t0 * sr), int(t1 * sr)
        tt = t[i0:i1] - t0
        se = np.clip(tt / 0.14, 0, 1) * np.clip((t1 - t0 - tt) / 0.18, 0, 1)
        mult = 0.72 if t0 < 5.3 else (1.05 if t0 < 48.8 else 0.70)
        for fi, freq in enumerate(chords[bi % 4]):
            det = 0.14 * (fi - 1.5)
            a = (0.022 if fi == 0 else 0.011) * mult
            L[i0:i1] += np.sin(2 * np.pi * (freq * 0.5 if fi == 0 else freq - det) * t[i0:i1]) * se * pad_env[i0:i1] * a
            R[i0:i1] += np.sin(2 * np.pi * (freq * 0.5 if fi == 0 else freq + det) * t[i0:i1]) * se * pad_env[i0:i1] * a

    arps = [
        [261.63, 329.63, 392.00, 440.00, 392.00, 329.63, 523.25, 440.00],
        [261.63, 293.66, 349.23, 440.00, 349.23, 293.66, 523.25, 349.23],
        [233.08, 293.66, 349.23, 466.16, 349.23, 293.66, 440.00, 349.23],
        [261.63, 329.63, 392.00, 523.25, 392.00, 329.63, 440.00, 392.00],
    ]
    for b in range(int(duration / beat)):
        tb = b * beat
        if tb > 49.0: break
        bi, step = (b // 4) % 4, b % 4
        if 0.35 <= tb < 5.2 and step % 2 == 0:
            pl, pr = pluck(arps[bi][step * 2], dur=0.30, amp=0.042, pan=-0.2 if step == 0 else 0.2)
            add(pl, pr, tb)
        elif 5.3 <= tb < 48.2:
            boost = 1.25 if (44.4 <= tb < 46.2) else 1.0
            kl, kr = kick(0.18 * boost); add(kl, kr, tb)
            if step in (1, 3): cl, cr = clap(0.064 * boost); add(cl, cr, tb)
            hl, hr = hat(0.035 * boost); add(hl, hr, tb + beat * 0.5)
            for sub in (0, 1):
                pl, pr = pluck(arps[bi][step * 2 + sub], dur=0.26, amp=(0.046 if sub == 0 else 0.03) * boost, pan=-0.34 if sub == 0 else 0.34)
                add(pl, pr, tb + sub * beat * 0.5)

    # Slot-cycling role pops (0.45, 1.05, 1.65, 2.25)
    for st, sf in [(0.45, 523.25), (1.05, 587.33), (1.65, 659.25), (2.25, 783.99)]:
        pl, pr = pluck(sf, dur=0.18, amp=0.06, pan=0.14); add(pl, pr, st)

    # Exact Cursor Clicks: [+New] 4.10s, Dropdown 4.95s, "style" 12.55s, Groomup theme 15.45s, Search link 22.55s, Final CTA 48.70s!
    for ct in [4.10, 4.95, 12.55, 15.45, 20.45, 22.55, 48.70]:
        cl, cr = click(1750, 3800, amp=0.33); add(cl, cr, ct)

    # Typing ticks: "Help me create a Groomup website" (5.9 -> 7.9s), "Let's choose a style" (11.3 -> 12.2s), Browser search (18.4 -> 19.9s)
    for t0, cnt, dt in [(5.90, 20, 0.092), (11.32, 9, 0.088), (18.42, 16, 0.086)]:
        for k in range(cnt):
            cl, cr = click(2600 + rng.uniform(-160, 200), 4800, amp=0.085, dur=0.015)
            add(cl, cr, t0 + k * dt)

    # Sparkle shimmer at "Creating..." (8.95s) & Theme Selected (15.55s)
    for i, bf in enumerate([587.33, 698.46, 880.00, 1046.50, 1174.66, 1396.91]):
        pl, pr = pluck(bf, dur=0.45, amp=0.042, pan=-0.5 + i / 5.0); add(pl, pr, 8.95 + i * 0.05)
        pl, pr = pluck(bf * 1.0, dur=0.30, amp=0.030, pan=-0.4 + i / 5.0); add(pl, pr, 15.50 + i * 0.04)

    # Whooshes synced to transitions
    for ws, wd, f0, f1, amp, p0, p1 in [
        (3.15, 0.42, 420, 1650, 0.14, -0.3, 0.3),
        (5.12, 0.56, 260, 2400, 0.25, -0.6, 0.6),   # Chevron wipe!
        (8.72, 0.46, 360, 2100, 0.20, -0.3, 0.3),   # Creating pill!
        (11.05, 0.42, 1500, 320, 0.16, 0.3, -0.3),  # Choose a style!
        (12.65, 0.48, 300, 1950, 0.20, -0.4, 0.4),  # 4-theme modal!
        (18.02, 0.48, 1750, 320, 0.19, 0.4, -0.4),  # Browser search!
        (21.05, 0.65, 340, 1600, 0.17, -0.2, 0.2),  # Zoom-in pan on browser result!
        (22.65, 0.50, 260, 2300, 0.24, -0.5, 0.5),  # Open Groomup live!
        (27.32, 0.52, 1950, 280, 0.22, 0.5, -0.5),  # Fade -> MenuAR!
        (33.02, 0.54, 300, 2000, 0.21, -0.4, 0.4),  # Fade -> Hershey!
        (38.42, 0.54, 2100, 280, 0.22, 0.4, -0.4),  # Fade -> Journey!
        (44.32, 0.52, 280, 2500, 0.26, -0.5, 0.5),  # Waveform drop!
        (45.95, 0.44, 1750, 320, 0.20, 0.3, -0.3),  # Collage!
        (49.15, 0.55, 240, 1200, 0.18, 0.0, 0.0),   # Outro!
    ]:
        wl, wr = whoosh(wd, f0, f1, amp, p0, p1); add(wl, wr, ws)

    # Warm final resolve chord (49.30s -> 52.0s)
    for i, f in enumerate([174.61, 261.63, 329.63, 440.00, 523.25, 659.25]):
        pl, pr = pluck(f, dur=2.5, amp=0.068, pan=-0.35 + 0.7 * i / 5.0); add(pl, pr, 49.30)

    stereo = np.tanh(np.stack([L, R], axis=1) * 1.18)
    stereo *= (0.86 / (float(np.max(np.abs(stereo))) + 1e-9))
    pcm = (np.clip(stereo, -1, 1) * 32767.0).astype(np.int16)
    with wave.open(path, "wb") as wf:
        wf.setnchannels(2); wf.setsampwidth(2); wf.setframerate(sr); wf.writeframes(pcm.tobytes())
    print("AUDIO_V3_OK:", path, duration, "s")


if __name__ == "__main__":
    make_theme_editorial(os.path.join(OUT, "framer_theme_editorial.png"))
    make_theme_dark_saas(os.path.join(OUT, "framer_theme_dark_saas.png"))
    make_theme_bold_studio(os.path.join(OUT, "framer_theme_bold_studio.png"))
    make_gradient_text_bg(os.path.join(OUT, "grad_groomup_text.png"))
    make_audio(os.path.join(OUT, "showreel-52s-stereo.wav"))
    print("ALL V3 ASSETS READY")
