import math
import os
import wave
import numpy as np

OUT = r"c:\Users\Kishore\Desktop\showreel\05-AFTER-EFFECTS-PROJECT\assets\v4"
os.makedirs(OUT, exist_ok=True)


def typing_times(text, t0, t1):
    """EXACT same linear char timing formula used in AE Source Text expressions."""
    n = len(text)
    dt = (t1 - t0) / max(1, n)
    events = []
    for k, ch in enumerate(text):
        if ch != " ":
            events.append(round(t0 + k * dt, 4))
    return events


def make_audio_20s(path, duration=20.0, sr=48000):
    n = int(duration * sr)
    t = np.arange(n, dtype=np.float64) / sr
    L = np.zeros(n, dtype=np.float64)
    R = np.zeros(n, dtype=np.float64)
    rng = np.random.default_rng(2026)

    def add(sl, sr_, s0):
        idx = int(round(s0 * sr))
        end = min(n, idx + len(sl))
        if 0 <= idx < n and end > idx:
            L[idx:end] += sl[: end - idx]
            R[idx:end] += sr_[: end - idx]

    def bp(x, fc_arr, q=2.0):
        out = np.zeros_like(x)
        hop, wl = 512, 2048
        win = np.hanning(wl)
        freqs = np.fft.rfftfreq(wl, 1.0 / sr)
        for pos in range(0, len(x), hop):
            seg = x[pos : pos + wl]
            if len(seg) < wl:
                seg = np.pad(seg, (0, wl - len(seg)))
            fc = max(70.0, min(sr * 0.44, float(fc_arr[min(pos + hop // 2, len(fc_arr) - 1)])))
            bw = fc / q
            resp = np.exp(-0.5 * ((np.log2(np.maximum(freqs, 1.0) / fc)) / (bw / fc * 0.85)) ** 2)
            resp[0] = 0.0
            yf = np.fft.irfft(np.fft.rfft(seg * win) * resp, n=wl)
            end = min(len(x), pos + wl)
            out[pos:end] += yf[: end - pos]
        return out * 0.55

    def whoosh(dur, f0, f1, amp=0.22, p0=-0.4, p1=0.4):
        m = int(dur * sr)
        u = np.linspace(0, 1, m)
        env = np.sin(np.pi * np.power(u, 0.78)) ** 1.65
        filt = bp(rng.normal(0, 1, m), f0 * (f1 / f0) ** u, q=1.8)
        body = np.sin(2 * np.pi * np.cumsum(np.linspace(118, 56, m)) / sr) * env * 0.11
        sig = (filt * env + body) * amp
        pan = p0 + (p1 - p0) * u
        return sig * np.sqrt(0.5 * (1 - pan)), sig * np.sqrt(0.5 * (1 + pan))

    def click(f1=1850, f2=3900, amp=0.32, dur=0.032):
        m = int(dur * sr)
        tt = np.arange(m) / sr
        sig = (
            np.sin(2 * np.pi * f1 * tt) * np.exp(-tt / 0.0036) * 0.65
            + np.sin(2 * np.pi * f2 * tt) * np.exp(-tt / 0.0017) * 0.35
        ) * amp
        k = int(0.0011 * sr)
        sig[:k] += rng.normal(0, 0.24, k) * amp
        return sig, sig * 0.96

    def keytap(amp=0.14):
        """Crisp tactile mechanical laptop keycap tick (short, clean, zero smear!)."""
        m = int(0.022 * sr)
        tt = np.arange(m) / sr
        pitch = 2300.0 + rng.uniform(-220, 260)
        body = np.sin(2 * np.pi * pitch * tt) * np.exp(-tt / 0.0022) * 0.45
        thock = np.sin(2 * np.pi * 420.0 * tt) * np.exp(-tt / 0.0040) * 0.35
        snap = rng.normal(0, 1, m) * np.exp(-tt / 0.0014) * 0.45
        sig = (body + thock + snap) * amp
        pan = rng.uniform(-0.14, 0.14)
        return sig * math.sqrt(0.5 * (1 - pan)), sig * math.sqrt(0.5 * (1 + pan))

    def pluck(freq, dur=0.28, amp=0.08, pan=0.0):
        m = int(dur * sr)
        tt = np.arange(m) / sr
        env = (1.0 - np.exp(-tt / 0.004)) * np.exp(-tt / (dur * 0.34))
        sig = (
            np.sin(2 * np.pi * freq * tt)
            + 0.30 * np.sin(2 * np.pi * freq * 2.0 * tt) * np.exp(-tt / 0.07)
        ) * env * amp
        return sig * math.sqrt(0.5 * (1 - pan)), sig * math.sqrt(0.5 * (1 + pan))

    def kick(amp=0.22):
        m = int(0.19 * sr)
        tt = np.arange(m) / sr
        f = 50.0 + 100.0 * np.exp(-tt / 0.020)
        sig = np.sin(2 * np.pi * np.cumsum(f) / sr) * (1 - np.exp(-tt / 0.003)) * np.exp(-tt / 0.085) * amp
        return sig, sig

    def clap(amp=0.068):
        m = int(0.095 * sr)
        tt = np.arange(m) / sr
        sig = bp(rng.normal(0, 1, m), np.full(m, 2000.0), q=1.2) * np.exp(-tt / 0.024) * amp
        return sig, sig

    def hat(amp=0.032):
        m = int(0.04 * sr)
        tt = np.arange(m) / sr
        sig = np.diff(rng.normal(0, 1, m) * np.exp(-tt / 0.010) * amp, prepend=0) * 0.6
        return sig, sig * 0.95

    # Energetic 132 BPM upbeat SaaS groove (bar = 1.818s)
    beat = 60.0 / 132.0
    bar = beat * 4.0
    chords = [
        (174.61, 220.00, 261.63, 329.63),  # Fmaj7
        (146.83, 174.61, 220.00, 261.63),  # Dm7
        (116.54, 174.61, 233.08, 293.66),  # Bbmaj7
        (130.81, 196.00, 220.00, 261.63),  # C6
    ]
    pad_env = np.clip(t / 0.28, 0, 1) * np.clip((duration - t) / 0.7, 0, 1)
    for bi in range(int(duration / bar) + 1):
        t0, t1 = bi * bar, min(duration, (bi + 1) * bar)
        if t0 >= duration:
            break
        i0, i1 = int(t0 * sr), int(t1 * sr)
        tt = t[i0:i1] - t0
        se = np.clip(tt / 0.10, 0, 1) * np.clip((t1 - t0 - tt) / 0.14, 0, 1)
        mult = 0.68 if t0 < 2.8 else (1.0 if t0 < 17.7 else 0.72)
        for fi, freq in enumerate(chords[bi % 4]):
            det = 0.14 * (fi - 1.5)
            a = (0.020 if fi == 0 else 0.010) * mult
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
        if tb > 17.75:
            break
        bi, step = (b // 4) % 4, b % 4
        if tb >= 2.85:
            # Slightly softer music bed during typing segments so keystrokes stay crystal-clear!
            duck = 0.55 if (3.20 <= tb <= 5.05 or 5.85 <= tb <= 6.42 or 8.22 <= tb <= 9.20) else 1.0
            kl, kr = kick(0.18 * duck)
            add(kl, kr, tb)
            if step in (1, 3):
                cl, cr = clap(0.062 * duck)
                add(cl, cr, tb)
            hl, hr = hat(0.032 * duck)
            add(hl, hr, tb + beat * 0.5)
            for sub in (0, 1):
                pl, pr = pluck(arps[bi][step * 2 + sub], dur=0.22, amp=(0.044 if sub == 0 else 0.028) * duck, pan=-0.32 if sub == 0 else 0.32)
                add(pl, pr, tb + sub * beat * 0.5)

    # 1. Role slot pops in ACT 01 (exact AE times: 0.16, 0.56, 0.96, 1.36)
    for st, sf in [(0.16, 523.25), (0.56, 587.33), (0.96, 659.25), (1.36, 783.99)]:
        pl, pr = pluck(sf, dur=0.14, amp=0.06, pan=0.14)
        add(pl, pr, st)

    # 2. EXACT 1:1 CHARACTER-BY-CHARACTER KEYSTROKE TICKS (matches build_story_20s.jsx EXACTLY!)
    typing_segments = [
        ("Help me create a ",      3.30, 4.02),
        ("Groomup website",        4.06, 4.96),
        ("style",                  5.96, 6.32),
        ("groomup-app.vercel.app", 8.32, 9.16),
    ]
    all_ticks = []
    for text, t0, t1 in typing_segments:
        for tk in typing_times(text, t0, t1):
            kl, kr = keytap(amp=0.16)
            add(kl, kr, tk)
            all_ticks.append((text.strip(), tk))
    print(f"EXACT_TYPING_TICKS={len(all_ticks)}")

    # 3. Exact Cursor Clicks (matches AE clickBounce timestamps to the millisecond!)
    for ct in [2.38, 2.78, 7.55, 9.26, 10.35]:
        cl, cr = click(1750, 3900, amp=0.36)
        add(cl, cr, ct)

    # 4. Crisp Sparkle shimmer on "Creating..." (5.08s) — NO ripple sound!
    for i, bf in enumerate([659.25, 783.99, 1046.50, 1318.51]):
        pl, pr = pluck(bf, dur=0.32, amp=0.042, pan=-0.45 + 0.3 * i)
        add(pl, pr, 5.08 + i * 0.045)

    # 5. Transition whooshes (clean, tight, synced to new non-number card wipes!)
    for ws, wd, f0, f1, amp, p0, p1 in [
        (1.82, 0.28, 420, 1600, 0.14, -0.2, 0.2),   # zoom into [+ New]
        (2.85, 0.36, 280, 2400, 0.24, -0.6, 0.6),   # chevron wipe
        (5.02, 0.30, 380, 1950, 0.18, -0.3, 0.3),   # Creating pill
        (6.40, 0.34, 300, 1900, 0.19, -0.4, 0.4),   # 4-theme modal
        (8.12, 0.32, 1700, 340, 0.19, 0.4, -0.4),   # Browser search
        (9.45, 0.55, 360, 1650, 0.16, -0.2, 0.2),   # Browser zoom-in pan!
        (10.45, 0.36, 280, 2300, 0.24, -0.5, 0.5),  # Open live Groomup!
        (12.48, 0.34, 1950, 320, 0.22, 0.55, -0.55),# Horizontal whip -> MenuAR!
        (14.18, 0.34, 320, 2000, 0.22, -0.45, 0.45),# Vertical push -> Hershey!
        (15.88, 0.34, 2100, 320, 0.22, 0.45, -0.45),# Diagonal swap -> Journey!
        (17.62, 0.42, 260, 1300, 0.18, 0.0, 0.0),   # Clean fade -> Outro!
    ]:
        wl, wr = whoosh(wd, f0, f1, amp, p0, p1)
        add(wl, wr, ws)

    # 6. Warm uplifting Outro chord (17.85s -> 20.0s)
    for i, f in enumerate([174.61, 261.63, 329.63, 440.00, 523.25, 659.25]):
        pl, pr = pluck(f, dur=2.0, amp=0.070, pan=-0.35 + 0.7 * i / 5.0)
        add(pl, pr, 17.85)

    stereo = np.tanh(np.stack([L, R], axis=1) * 1.18)
    stereo *= 0.86 / (float(np.max(np.abs(stereo))) + 1e-9)
    pcm = (np.clip(stereo, -1, 1) * 32767.0).astype(np.int16)
    with wave.open(path, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())
    print(f"AUDIO_20S_OK: {path} ({duration}s, {sr}Hz stereo)")


if __name__ == "__main__":
    make_audio_20s(os.path.join(OUT, "showreel-20s-stereo.wav"))
