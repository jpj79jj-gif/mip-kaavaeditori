# Learning Guide — How MiP - kaavaeditori Works

This guide explains the structure, JavaScript concepts, and knitting math inside **MiP - kaavaeditori** so you can read the code comfortably and modify it as you learn.

---

## 1. Why Pure HTML + CSS + JavaScript?

Many web tutorials start with big toolchains (`npm`, bundlers, frameworks). Here we intentionally skipped all of that:

- **HTML (`index.html`)** defines the controls and the `<canvas>` where the chart is drawn.
- **CSS (`styles.css`)** handles layout, colors, responsiveness, and print styling.
- **JavaScript (`js/*.js`)** handles all calculations and drawing right inside your browser.

We also used classic `<script defer src="...">` tags instead of ES modules (`type="module"`). Why? Because browsers block ES module loading over `file://` for security reasons. Classic scripts let you simply double-click `index.html` and run the app offline with zero setup.

---

## 2. How the 5 JavaScript Files Fit Together

Each file has **one clear responsibility** (this is called *separation of concerns*):

```text
index.html (MIP logo, language menu, controls, <canvas>, copyright footer)
     │
     ▼
js/app.js  (listens to user input, holds current state)
     ├──▶ js/i18n.js            (Finnish & English text dictionary)
     ├──▶ js/garments.js        (cm + gauge → cast-on sts & pattern zone)
     ├──▶ js/imageProcessor.js  (photo pixels → 2D grid of color numbers 0..3)
     └──▶ js/chartRenderer.js   (2D grid → numbered canvas + downloadable PNG)
```

Notice how `garments.js` and `imageProcessor.js` don't touch the DOM (page buttons or inputs) at all — they are mostly **pure functions** (inputs in, results out). That makes them easy to read, debug, and test.

---

## 3. Core Concepts Explained

### A. Turning a Photo into a Stitch Grid (`js/imageProcessor.js`)

When you load a photo, it might be `3000 × 2000` pixels — way too big for a knitting chart!

1. **Downsampling with an offscreen `<canvas>`**
   In `imageToChart()`, we create a tiny invisible canvas whose width and height equal our stitch grid (for example, `44 × 64` pixels) and call `ctx.drawImage(sourceImage, 0, 0, cols, rows)`. The browser automatically averages pixels cleanly for us!
2. **Reading raw pixels (`ImageData`)**
   Calling `ctx.getImageData(0, 0, cols, rows).data` returns a flat `Uint8ClampedArray` of numbers between `0` and `255`. Every pixel takes **4 slots**: `[R, G, B, Alpha]`.
3. **Converting RGB to Greyscale (Luminance)**
   Human eyes are more sensitive to green than blue, so instead of averaging `(R + G + B) / 3`, we use the standard Rec. 601 luminance formula:
   ```js
   const grey = 0.299 * r + 0.587 * g + 0.114 * b;
   ```
4. **Detail enhancement before quantization (`js/imageProcessor.js`)**
   Real photos often lose fine features when shrunk to 30–60 stitches. Before mapping to yarn colors, the luminance buffer passes through four lightweight filters:
   - **Crop & Zoom (`computeCropRect`)**: Crops the source photo before downsampling so the main subject gets as many stitches as possible.
   - **Auto-levels (`applyAutoLevels`)**: Builds a 256-bin luminance histogram and stretches the 2nd–98th percentile range to `0..255` so flat photos gain rich contrast automatically.
   - **Sharpening (`applySharpen`)**: Applies a 3×3 unsharp mask (`original + amount × (original - blur)`) so eyes, ears, and outlines stay crisp.
   - **Local detail (`applyLocalDetail`)**: Computes a fast separable neighborhood mean (`computeLocalMean`) and blends global luminance with local contrast, keeping features visible in both shadows and bright areas.
5. **Color Quantization: Photo Colors (K-Means) vs. Greyscale (2–4 colors)**
   - **Photo colors mode (default)**: `extractPhotoPalette()` finds the `2`, `3`, or `4` most representative colors directly from the photo using deterministic farthest-first seeding and K-Means clustering in perceptual RGB space (`2·ΔR² + 4·ΔG² + 3·ΔB²`), sorted darkest to lightest.
   - **Greyscale mode**: Clicking *Muuta harmaasävyiksi* (*Switch to greyscale*) maps luminance onto classic wool greyscale levels (`Math.round((oldVal / 255) * (colorCount - 1))`).
   - Users can also fine-tune any yarn swatch via `<input type="color">` chips without losing manual stitch edits.
6. **Optional Dithering (Floyd–Steinberg) & Despeckle (`despeckleGrid`)**
   - When you turn on *Smooth shading (dithering)*, leftover rounding error is diffused to neighboring pixels (`7/16` right, `3/16` down-left, `5/16` down, `1/16` down-right) to suggest mid-tones even with 2 yarns.
   - When you turn on *Clean up stray single stitches*, `despeckleGrid()` checks each stitch's 8 surrounding neighbors: if zero neighbors match its color (an isolated 1-stitch dot), it is replaced by the dominant surrounding yarn while preserving diagonal lines and real features.

---

### B. Knitting Gauge Math (`js/garments.js` & `js/imageProcessor.js`)

A common mistake in photo-to-knitting tools is treating stitches as squares. Real knitted stockinette stitches are **wider than they are tall**.

Example with worsted wool (`18 stitches × 26 rows per 10 cm`):
- Width of 1 stitch = `10 / 18 ≈ 0.56 cm`
- Height of 1 row = `10 / 26 ≈ 0.38 cm`

If you knit a square photo `20` stitches wide (`11.1 cm` wide), knitting only `20` rows would only be `7.7 cm` tall — squashing the picture vertically!

So in `computeGridDimensions()` we compute:
```js
const rowToStitchRatio = rowsGauge / stsGauge; // 26 / 18 ≈ 1.44
const rows = Math.round((imgHeight / imgWidth) * cols * rowToStitchRatio);
```
And when drawing on screen in `chartRenderer.js`, each cell's height is scaled by `stitchesPer10cm / rowsPer10cm` (`18 / 26 ≈ 0.69`) when **Show true knit stitch proportions** is checked, so your screen preview matches real knitted fabric.

---

### C. Garment Sizing Formulas (`js/garments.js`)

Every garment starts from the same core formula:
```text
castOnStitches = roundToMultiple(circumferenceCm × easeFactor × (stitchesPer10cm / 10), 4)
```

Why round to a **multiple of 4**?
- **2×2 ribbing** (`k2, p2`) needs a multiple of 4 stitches.
- **Mittens & socks** divide evenly across 4 double-pointed needles.
- **Beanie crowns** typically decrease in 4 even sections.

Why does `easeFactor` differ by garment?
- **Beanie (`0.92`)**: Slight *negative ease* (~8% smaller than your head) so the hat stretches gently and stays on.
- **Mittens (`1.02`)**: Slight *positive ease* because stranded colorwork yarn floats across the back don't stretch as much as plain knitting.
- **Wool Socks (`0.94`)**: Gentle *negative ease* for a snug, comfortable colorwork sock leg (divisible by 4 double-pointed needles).
- **Woolen shirt (`1.00`)**: The preset chest measurements already represent *finished garment chest* (with ~6–8 cm of comfortable ease built in).

---

### D. Interactive Stitch Editing (`js/chartRenderer.js` & `js/app.js`)

Because the processed pattern is stored as a simple 2D array `state.chart.grid[row][col]`, editing stitches is surprisingly straightforward:
1. When you click or drag on `<canvas>`, `clientPointToCell()` converts mouse `(clientX, clientY)` into canvas coordinates, subtracts the grid margin, and divides by `(cellW, cellH)` to find `{ row, col }`.
2. We overwrite `state.chart.grid[row][col] = state.activeBrushColor`.
3. We recount stitches per yarn with `countColors()` and call `redrawChartCanvas()`.

### E. Internationalization (`js/i18n.js`) and Inline SVG Logo

- **Language switcher (`Suomi` / `Svenska` / `English`)**: Static text elements in `index.html` carry a `data-i18n="key"` attribute. When you pick a language in any header dropdown, `applyLanguage()` loops over every `[data-i18n]` element, swaps in the matching Finnish, Swedish, or English string from `js/i18n.js`, re-renders dynamic garment stats, guide cards, and chart labels, and remembers your choice in `window.localStorage`.
- **Single-Page View & 3-Step Switching**: The start screen (`#startScreen`), built-in User Guide (`#guideView`), and the 3-step designer (`#appView` with `1. Kuva`, `2. Kaavio`, `3. Värit`) all live in `index.html`. Switching tabs swaps only the left step panel (`#stepPanel1..3`) while keeping the right-hand live chart preview (`#chartCard`) visible on every step.
- **Row-by-Row Instructions via Run-Length Encoding (`generateRowInstructions`)**: In `js/imageProcessor.js`, each round is scanned from right to left (`cols - 1` down to `0`) and bottom to top (`rows - 1` up to `0`). Consecutive stitches of the same color are grouped into `{ colorIndex, count }` pairs — a classic compression technique called *Run-Length Encoding (RLE)* that turns 48 individual pixels into compact knitting shorthand like `14 PV, 5 KV, 10 PV, 5 KV, 14 PV`.

---

## 4. Mini-Exercises to Practice Coding

Once you've played with the app, try making small edits to learn how everything responds:

1. **Customize the yarn colors (Easy)**
   Open `js/imageProcessor.js` and edit the `hex` values in `PALETTES` — for example, change `#262422` (charcoal) to `#243b55` (Nordic navy blue) or `#7c2d2d` (lingonberry red). Refresh the browser to see your new palette!
2. **Add a 5th garment: Scarf or Baby Blanket (Medium)**
   In `js/garments.js`, add a new flat-knit entry inside `GARMENT_CATALOG` (hint: `easeFactor: 1.0`, custom width & length in cm) and add matching Finnish & English labels in `js/i18n.js` and `index.html`.
3. **Add a stitch-float warning (Challenge)**
   Write a small helper function in `js/imageProcessor.js` that scans each row of `grid` and reports the longest consecutive run of one color — warning the knitter when a float is longer than 6 stitches!
4. **Save your work in `localStorage` (Challenge)**
   Store `state.chart` as JSON in `window.localStorage` whenever you paint a stitch, and reload it in `init()` so your edits survive a page refresh.
