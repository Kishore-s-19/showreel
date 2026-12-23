# Jitter Template Breakdown & Debug Guide — `Animated Web Gallery`

- **Source File:** [Animated Web Gallery](https://jitter.video/file/?id=FiI5go2KGHVGCRQIGAoQwJ92)
- **Inspection Method:** Read-only live dump of `window.app.conf.tree` (66 nodes, 0 modifications) + UI Inspector verification + 12 scrubbed preview frames (`0.00s → 4.00s`).
- **Tutorial Video:** `07-FINAL-EXPORT/JITTER-TUTORIAL-FROM-SCRATCH.mp4` (`1920 × 1080`, `30 fps`, `72s`, 9 chapters).

---

## 1. Global Canvas Settings
| Property | Exact Value |
|---|---|
| Scene Name | `Scene` (`1` artboard) |
| Canvas Size | **`1800 × 1200 px`** (`3:2`) |
| Background Fill | **`#F2ECFD`** (soft lavender) |
| Duration | **`4.00s`** (`0.00s → 3.50s` animated + `0.50s` end hold) |
| Text Layers / Fonts | **`0`** (pure visual motion template) |
| FPS | Chosen at export (`Export → Video → 1080p / 60fps`) |

---

## 2. Exact Grid & Card Geometry (The Math Behind the Layout)
- **Card Dimensions (`Holder 1` & `Image`):** **`732.24 × 472.06 px`**
- **Corner Radius / Mask:** `Holder 1` has **`Corner: 20`** and **`Clip content: ON`**
- **Hidden Border Layer (`Frame`):** Inside every `Device *` sits a **hidden** rectangle (`733 × 473`, `Corner: 20`, `12px` centered stroke `#17082C`). Un-hide it anytime you want crisp dark device bezels!
- **Grid Size (`Grid`):** `2440 × 1676 px`, centered over the canvas (`artboard X: -320, Y: -238`)
- **Column Pitch:** **`853.88 px`** → horizontal gap = **`121.63 px`**
- **Row Pitch:** **`601.97 px`** → vertical gap = **`129.91 px`**

### The Secret Structure (`Device Main` Above `Grid`)
- `Left column` (`X: 0`) & `Right column` (`X: 1707.76`): **4 cards each** (`Y: -602.06, 0, 601.97, 1203.94`)
- `Middle column` (`X: 853.88`): **3 cards only** (`Y: 0, 1203.94, 1805.91`) — **NO center slot (`Y: 601.97`)!**
- **`Device Main`** sits **one level ABOVE `Grid`** directly inside `Group`, placed at that exact missing center slot (`artboard X: 533.88, Y: 363.97`).
  - **Why?** So at `0.00s`, `Device Main` can scale down from **`260%` (`1904 × 1227 px`)** completely *over* the fading-in `Grid` with zero overlap glitches!

---

## 3. Complete Animation Timeline (ALL 8 Operations Verbatim)

### Easing Curves
- **`Natural` (`cubic-bezier(0.8, 0, 0.2, 1)`):** Slow dramatic start → snappy mid-acceleration → buttery soft landing. Used on **all movement & hero zooms**!
- **`None` (`linear`):** Constant speed. Used only on `Grid · Opacity` and the ambient `100% → 125%` background drift.

### Exact Timeline Table
| # | Folder | Target Layer | Type | Start → End | Duration | Values | Easing |
|---|---|---|---|---|---|---|---|
| 1 | `In` | `Device Main` | Scale | `0.00s → 1.50s` | `1.50s` | `260% → 100%` (origin center) | **`Natural`** |
| 2 | `In` | `Grid` | Opacity | `0.00s → 0.60s` | `0.60s` | `0% → 100%` | `None` |
| 3 | `Slide` | `Device Main` | Move | `1.00s → 2.50s` | `1.50s` | `X: 0, Y: -601.97` *(UP 1 row)* | **`Natural`** |
| 4 | `Slide` | `Middle column` | Move | `1.00s → 2.50s` | `1.50s` | `X: 0, Y: -601.97` *(UP 1 row)* | **`Natural`** |
| 5 | `Slide` | `Left column` | Move | `1.00s → 2.50s` | `1.50s` | `X: 0, Y: +601.97` *(DOWN 1 row)* | **`Natural`** |
| 6 | `Slide` | `Right column` | Move | `1.00s → 2.50s` | `1.50s` | `X: 0, Y: +601.97` *(DOWN 1 row)* | **`Natural`** |
| 7 | *(root)* | `Group` | Scale | `2.00s → 3.50s` | `1.50s` | Initial OFF → **`To: 200%`** | **`Natural`** |
| 8 | *(root)* | `Group` | Scale | `0.00s → 3.50s` | `3.50s` | `100% → 125%` (ambient drift) | `None` |

---

## 4. Three Hidden Craft Tricks (Why This Template Feels So Smooth)
1. **0.5-Second Overlapping Phases:**
   - `Slide` begins at `1.00s` — **`0.5s` BEFORE `In` ends (`1.50s`)**.
   - Finale `Group · Scale` begins at `2.00s` — **`0.5s` BEFORE `Slide` ends (`2.50s`)**.
   - Zero dead pauses; the eye stays in continuous fluid motion!
2. **Exact Row-Pitch Move (`±601.97 px`):**
   - Moving by **exactly 1 row pitch** lands `Middle column → Device 3` (Journey Car Rentals) on the exact pixel center vacated by `Device Main`, while `Device 4` fills from off-canvas so **no empty holes** ever appear.
3. **Debug Note on the Two `Group · Scale` Bars:**
   - The bottom bar (`0.00 → 3.50s`, `100% → 125%`, linear) gives a subtle continuous camera drift.
   - The upper bar (`2.00 → 3.50s`, Initial value **OFF**, `To: 200%`, `Natural`) overrides cleanly to land at **`200%` final scale** (`732.24 × 2 = 1464.48 px`, ~`81%` of canvas width with even `#F2ECFD` margins on all 4 sides) — NOT `250%`.

---

## 5. How to Customize for Your Projects (Step-by-Step Swap)
1. Select `Device Main → Holder 1 → Image` → replace with your **opening hero shot** (`Groomup` homepage).
2. Select `Middle column → Device 3 → Holder 1 → Image` → replace with your **finale hero shot** (`Journey Car Rentals` fleet/booking).
3. Replace the remaining `10` card images (`Left`, `Right`, `Middle Device 2 & 4`) with your screenshots (`Hershey` splash, `MenuAR`, `Groomup` shirts/collection/PDP, `Journey` tariffs) or clean soft-accent filler tiles (`#FFFFFF` / `#EFE9FC`).
4. Optional: Un-hide `Frame` inside each `Device *` for sleek `12px` dark borders.
5. Export via **`Export → Video → 1080p` (`60fps`)** — or change `Scene` Fill from `#F2ECFD` to `#000000` for an instant dark-mode showreel variant!
