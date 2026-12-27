import math
import os
import wave
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

BASE = r"c:\Users\Kishore\Desktop\showreel\05-AFTER-EFFECTS-PROJECT\assets"
os.makedirs(BASE, exist_ok=True)


def make_dotgrid(path, w=1920, h=1080, step=36, r=1.5):
    """Crisp gallery off-white canvas with ultra-subtle architectural dot grid + vignette."""
    img = Image.new("RGB", (w, h), (250, 250, 252))
    draw = ImageDraw.Draw(img)
    for y in range(step // 2, h, step):
        for x in range(step // 2, w, step):
            # Subtle radial falloff so center is luminous and edges softly frame
            dx = (x - w * 0.5) / (w * 0.55)
            dy = (y - h * 0.5) / (h * 0.55)
            d = min(1.0, math.sqrt(dx * dx + dy * dy))
            alpha = 0.28 + 0.35 * d
            c = int(round(250 - (250 - 208) * alpha))
            cb = int(round(252 - (252 - 216) * alpha))
            draw.ellipse([x - r, y - r, x + r, y + r], fill=(c, c + 1, cb))

    arr = np.array(img, dtype=np.float32)
    yy, xx = np.mgrid[0:h, 0:w]
    dist = np.sqrt(((xx - w * 0.5) / (w * 0.68)) ** 2 + ((yy - h * 0.45) / (h * 0.72)) ** 2)
    vig = np.clip(1.0 - 0.032 * np.power(dist, 2.2), 0.92, 1.0)
    arr = np.clip(arr * vig[..., None], 0, 255).astype(np.uint8)
    Image.fromarray(arr).save(path)


def make_hero_aurora(path, w=960, h=720):
    """Rich Apple/Stripe-caliber electric-blue -> violet -> coral luminous card gradient."""
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    nx = xx / (w - 1)
    ny = yy / (h - 1)

    # Smooth multi-lobe mesh gradient matching ref2 card palette (#2563EB, #5B21B6, #9333EA, #F97316 edge accent)
    c1 = np.array([29, 78, 216], dtype=np.float32)    # Electric royal blue
    c2 = np.array([109, 40, 217], dtype=np.float32)   # Deep violet
    c3 = np.array([236, 72, 153], dtype=np.float32)   # Vivid magenta bloom
    c4 = np.array([251, 146, 60], dtype=np.float32)   # Warm peach-amber highlight
    c5 = np.array([15, 23, 66], dtype=np.float32)     # Deep indigo corner anchor

    g1 = np.exp(-((nx - 0.18) ** 2 + (ny - 0.85) ** 2) / 0.24)
    g2 = np.exp(-((nx - 0.62) ** 2 + (ny - 0.55) ** 2) / 0.28)
    g3 = np.exp(-((nx - 0.82) ** 2 + (ny - 0.18) ** 2) / 0.18)
    g4 = np.exp(-((nx - 0.28) ** 2 + (ny - 0.12) ** 2) / 0.22)
    g5 = np.exp(-((nx - 0.90) ** 2 + (ny - 0.90) ** 2) / 0.30)

    w_sum = g1 + g2 + g3 + g4 + g5 + 1e-6
    rgb = (
        g1[..., None] * c1
        + g2[..., None] * c2
        + g3[..., None] * c3
        + g4[..., None] * c4
        + g5[..., None] * c5
    ) / w_sum[..., None]

    # Subtle satin luminance micro-grain (eliminates banding!)
    rng = np.random.default_rng(42)
    grain = rng.normal(0.0, 1.35, rgb.shape)
    rgb = np.clip(rgb + grain, 0, 255).astype(np.uint8)
    Image.fromarray(rgb).save(path)


def make_audio(path, duration=5.0, sr=48000):
    """Minimalist Apple/agency-grade stereo sound design synced to exact animation beats."""
    n = int(duration * sr)
    t = np.arange(n, dtype=np.float64) / sr
    L = np.zeros(n, dtype=np.float64)
    R = np.zeros(n, dtype=np.float64)
    rng = np.random.default_rng(19)

    def add_stereo(sig_l, sig_r, start_s):
        idx = int(round(start_s * sr))
        end = min(n, idx + len(sig_l))
        if idx < n and end > idx:
            L[idx:end] += sig_l[: end - idx]
            R[idx:end] += sig_r[: end - idx]

    def biquad_bp(x, fc_arr, q=2.2):
        # Lightweight time-varying bandpass via FFT block crossfade for smooth sweeps
        out = np.zeros_like(x)
        hop = 512
        win_len = 2048
        win = np.hanning(win_len)
        freqs = np.fft.rfftfreq(win_len, 1.0 / sr)
        for pos in range(0, len(x), hop):
            seg = x[pos : pos + win_len]
            if len(seg) < win_len:
                seg = np.pad(seg, (0, win_len - len(seg)))
            fc = float(fc_arr[min(pos + hop // 2, len(fc_arr) - 1)])
            fc = max(60.0, min(sr * 0.45, fc))
            bw = fc / q
            resp = np.exp(-0.5 * ((np.log2(np.maximum(freqs, 1.0) / fc)) / (bw / fc * 0.85)) ** 2)
            resp[0] = 0.0
            yf = np.fft.irfft(np.fft.rfft(seg * win) * resp, n=win_len)
            end = min(len(x), pos + win_len)
            out[pos:end] += yf[: end - pos]
        return out * 0.55

    def whoosh(dur, f_start, f_end, amp=0.22, pan_start=-0.45, pan_end=0.45, q=2.0):
        m = int(dur * sr)
        tt = np.arange(m) / sr
        u = tt / max(dur, 1e-6)
        env = np.sin(np.pi * np.power(u, 0.78)) ** 1.65
        noise = rng.normal(0.0, 1.0, m)
        fc = f_start * (f_end / f_start) ** u
        filt = biquad_bp(noise, fc, q=q)
        # Subtle sub air body
        body = np.sin(2 * np.pi * np.cumsum(np.linspace(120, 62, m)) / sr) * env * 0.14
        sig = (filt * env + body) * amp
        pan = pan_start + (pan_end - pan_start) * u
        gl = np.sqrt(0.5 * (1.0 - np.clip(pan, -1, 1)))
        gr = np.sqrt(0.5 * (1.0 + np.clip(pan, -1, 1)))
        return sig * gl, sig * gr

    def click(freq1=1950, freq2=3900, amp=0.28, dur=0.032):
        m = int(dur * sr)
        tt = np.arange(m) / sr
        env = np.exp(-tt / 0.0038)
        env2 = np.exp(-tt / 0.0018)
        sig = (np.sin(2 * np.pi * freq1 * tt) * env * 0.65 + np.sin(2 * np.pi * freq2 * tt) * env2 * 0.35) * amp
        # Soft micro-transient
        sig[: int(0.0012 * sr)] += rng.normal(0, 0.25, int(0.0012 * sr)) * amp
        return sig, sig * 0.96

    def chime(freq, dur=0.65, amp=0.06, pan=0.0):
        m = int(dur * sr)
        tt = np.arange(m) / sr
        env = (1.0 - np.exp(-tt / 0.006)) * np.exp(-tt / (dur * 0.34))
        sig = (np.sin(2 * np.pi * freq * tt) + 0.28 * np.sin(2 * np.pi * freq * 2.0 * tt) * np.exp(-tt / 0.14)) * env * amp
        gl = math.sqrt(0.5 * (1.0 - pan))
        gr = math.sqrt(0.5 * (1.0 + pan))
        return sig * gl, sig * gr

    def sub_pulse(freq=55.0, dur=0.38, amp=0.18):
        m = int(dur * sr)
        tt = np.arange(m) / sr
        f = freq * (1.0 + 0.65 * np.exp(-tt / 0.025))
        env = (1.0 - np.exp(-tt / 0.005)) * np.exp(-tt / 0.16)
        sig = np.sin(2 * np.pi * np.cumsum(f) / sr) * env * amp
        return sig, sig

    # 1. Warm minimalist gallery pad bed (Fmaj9 subtle stereo width, fades cleanly)
    bed_env = np.clip(t / 0.35, 0, 1) * np.clip((duration - t) / 0.28, 0, 1)
    for freq, a, det in [(87.31, 0.026, 0.12), (174.61, 0.014, -0.18), (220.00, 0.012, 0.22), (261.63, 0.009, -0.15), (329.63, 0.006, 0.28)]:
        L += np.sin(2 * np.pi * (freq - det) * t) * bed_env * a
        R += np.sin(2 * np.pi * (freq + det) * t) * bed_env * a

    # 2. Vector K snap ticks & Figma bounding-box lock (0.08s, 0.43s, 0.98s)
    c1l, c1r = chime(523.25, dur=0.35, amp=0.045, pan=-0.12)
    add_stereo(c1l, c1r, 0.06)
    cl, cr = click(2100, 4400, amp=0.16, dur=0.028)
    add_stereo(cl, cr, 0.43)
    wl, wr = whoosh(0.36, 520, 1800, amp=0.08, pan_start=-0.35, pan_end=0.35, q=2.6)
    add_stereo(wl, wr, 0.46)
    rl, rr = chime(659.25, dur=0.45, amp=0.042, pan=0.10)
    add_stereo(rl, rr, 0.96)

    # 3. Whip pullback into Editorial Hero UI (1.28s -> 1.66s)
    wl, wr = whoosh(0.42, 260, 2100, amp=0.22, pan_start=0.40, pan_end=-0.35, q=1.7)
    add_stereo(wl, wr, 1.27)
    sl, sr_ = sub_pulse(58.27, dur=0.42, amp=0.17)
    add_stereo(sl, sr_, 1.44)

    # 4. Subtle restrained electronic pulse groove during Hero hold (1.95s, 2.45s)
    for bt, fr, ap in [(1.96, 58.27, 0.11), (2.48, 65.41, 0.10)]:
        sl, sr_ = sub_pulse(fr, dur=0.30, amp=ap)
        add_stereo(sl, sr_, bt)
    hl, hr = chime(392.0, dur=0.30, amp=0.025, pan=0.35)
    add_stereo(hl, hr, 2.02)

    # 5. Fast vertical whip-scroll down to Selected Work Accordion (2.78s -> 3.22s)
    wl, wr = whoosh(0.44, 1800, 280, amp=0.24, pan_start=-0.2, pan_end=0.2, q=1.6)
    add_stereo(wl, wr, 2.76)

    # 6. Camera zoom-in toward blue '+' + air riser (3.18s -> 3.60s)
    wl, wr = whoosh(0.42, 340, 2600, amp=0.13, pan_start=-0.3, pan_end=0.45, q=2.5)
    add_stereo(wl, wr, 3.16)

    # 7. SIGNATURE TACTILE CLICK + Radial Halftone Dot Burst shimmer (3.62s!)
    cl, cr = click(1680, 3650, amp=0.34, dur=0.042)
    add_stereo(cl, cr, 3.62)
    sl, sr_ = sub_pulse(73.42, dur=0.28, amp=0.15)
    add_stereo(sl, sr_, 3.62)
    burst_notes = [587.33, 659.25, 783.99, 880.00, 1046.50, 1174.66]
    for i, bf in enumerate(burst_notes):
        pan = -0.55 + 1.10 * (i / (len(burst_notes) - 1))
        bl, br = chime(bf, dur=0.38, amp=0.028 * (1.0 - i * 0.08), pan=pan)
        add_stereo(bl, br, 3.64 + i * 0.048)

    # 8. Smooth pull-back whoosh to settled Groomup row (4.28s -> 4.74s)
    wl, wr = whoosh(0.46, 1500, 240, amp=0.21, pan_start=0.45, pan_end=0.0, q=1.8)
    add_stereo(wl, wr, 4.28)
    # Clean settled chord resolve at 4.72s (ready to hand off to Scene 02!)
    for cf, cp in [(261.63, -0.25), (329.63, 0.25), (523.25, 0.0)]:
        fl, fr = chime(cf, dur=0.55, amp=0.032, pan=cp)
        add_stereo(fl, fr, 4.70)
    sl, sr_ = sub_pulse(55.0, dur=0.35, amp=0.14)
    add_stereo(sl, sr_, 4.70)

    # Soft limiter / peak normalization to -1.5 dBFS
    stereo = np.stack([L, R], axis=1)
    peak = float(np.max(np.abs(stereo))) + 1e-9
    stereo = np.tanh(stereo * 1.15) * (0.84 / max(peak, 0.84))
    pcm = (np.clip(stereo, -1.0, 1.0) * 32767.0).astype(np.int16)

    with wave.open(path, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())
    print(f"Wrote audio: {path} ({duration}s, {sr}Hz stereo, peak={float(np.max(np.abs(stereo))):.3f})")


if __name__ == "__main__":
    make_dotgrid(os.path.join(BASE, "bg-dotgrid-1920x1080.png"))
    make_hero_aurora(os.path.join(BASE, "hero-aurora-card.png"))
    make_audio(os.path.join(BASE, "intro-sfx-stereo.wav"))
    print("ALL INTRO SUPPORT ASSETS READY")
