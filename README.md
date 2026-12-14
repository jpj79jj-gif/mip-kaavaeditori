# MiP - kaavaeditori

A lightweight, offline browser app that converts any photo into a 2–4 color knitting chart (matching the photo’s own colors by default, with a one-click greyscale toggle) and includes built-in garment sizing for **beanies (pipo)**, **mittens (lapaset)**, **wool socks (villasukat)**, and **woolen shirts / sweaters (villapaita)**.

Built with pure **HTML, CSS, and vanilla JavaScript** — zero frameworks, zero build steps, and no server required.

---

## Quick Start

1. Open `index.html` directly in any modern web browser (Firefox, Chrome, Edge, Safari).
2. On the welcome start page, choose your language (`Suomi` / `Svenska` / `English`) if desired and click **Aloita kaavan suunnittelu** (*Börja skapa mönster* / *Start pattern design*).
3. **1. Kuva (Photo)**: Drop your own photo (or click **Lataa esimerkkikuva**), drag directly on the photo to freely select the area to enlarge, and click **⇄ Peilaa kuva** if you want a mirrored motif (handy for left/right mittens & socks!) — the live knitting chart preview updates right beside it.
4. **2. Kaavio (Chart)**: Choose your **Garment type**, **Size**, **Pattern area**, **Yarn gauge**, chart width, and optional **Repeat chain** copies while watching the live sizing summary and chart preview.
5. **3. Värit (Colors)**: Choose 2–4 colors (photo colors by default or click **Muuta harmaasävyiksi**), customize yarn swatches, fine-tune contrast/sharpening/local detail, touch up individual stitches, and review the **Row-by-Row Yarn Guide**.
6. Click **Download Chart PNG**, **Download Text Guide (.txt)**, or **Print Pattern** to save your complete pattern sheet.

> Optional: If you prefer running via a local web server from this folder:
> ```bash
> python3 -m http.server 8000
> ```
> Then visit `http://localhost:8000`.

---

## Features

- **Built-in User Guide (Käyttöopas) with Yarn Weight Reference (0–7)**
  Dedicated trilingual guide page inside the app explaining photo framing, gauge sizing, detail enhancement, chart reading, printing, and a full **0 – Lace through 7 – Jumbo** yarn weight guide with recommended needle sizes (mm), gauges, meterages, and popular Nordic yarn examples.
- **Trilingual interface (Suomi / Svenska / English)**
  Switch between Finnish, Swedish, and English anytime from the top language menu. Your selection is remembered automatically in the browser.
- **3-step guided pages with persistent live chart preview**
  Cleanly separated into **1. Photo** (upload, free drag-to-crop, horizontal mirror), **2. Chart** (garment sizing, gauge, width, repeating chain), and **3. Colors** (2–4 colors, greyscale toggle, detail sliders, row-by-row yarn guide) — with the live knitting chart preview visible on every page.
- **Photo detail enhancement**
  Stretch flat tones with **Auto-levels**, sharpen fine edges/eyes (**Sharpening**), preserve detail across shadows and highlights (**Local detail**), and remove stray 1-stitch noise dots (**Clean up stray single stitches**).
- **Photo colors by default + one-click Greyscale mode (2–4 colors)**
  Automatically extracts 2, 3, or 4 representative colors from your photo (with editable yarn color swatches), and lets you switch to classic wool greyscale anytime with a single button.
- **Real knitting gauge proportions**
  Knit stitches are wider than they are tall (for example, `18 stitches × 26 rows per 10 cm` for worsted wool / 7 Veljestä). The app automatically computes the right number of rows so your photo won't look squashed when knitted.
- **Garment sizing helper**
  Presets and custom centimeter inputs for:
  - **Beanie (Pipo)** — cast-on stitches (with ~8% negative ease), ribbing rows, pattern zone, and 4-point crown decrease notes.
  - **Mittens (Lapaset)** — cast-on stitches divisible by 4 needles, cuff ribbing, thumb opening placement, and tip decrease notes.
  - **Wool Socks (Villasukat — leg motif)** — cast-on stitches divisible by 4 DPNs (e.g. 48 sts for Adult M at 7 Veljestä gauge), cuff ribbing, leg pattern zone, and heel flap notes.
  - **Woolen Shirt / Sweater (Villapaita)** — body cast-on, hem ribbing, body rows to underarm, and centered chest motif or full front panel sizing.
- **Repeating motif chain (Ketju / Toisto)**
  Scale any photo down proportionally and tile it `2–12` times horizontally with configurable stitch gaps to create wrap-around colorwork borders for sock legs, beanie bands, or sweaters.
- **Interactive stitch touch-up**
  Select a yarn color in the toolbar and click or drag over individual stitches to tidy up noisy pixels from a photo.
- **Row-by-row yarn guide (in the round)**
  Automatically lists every round bottom-to-top, right-to-left using short color codes (`KV`/`PV` in Finnish or `CC`/`MC` in English for 2 colors; `V1–V4` / `C1–C4` for 3–4 colors), showing which yarns are used on each round. Includes pen-ready checkboxes on printouts and a one-click `.txt` download.
- **Row progress tracker & save/resume (tablet & phone friendly)**
  Track your active knitting round directly on the chart with an orange highlight band and `+ Next rnd` button, auto-save progress to your browser (`localStorage`) so you can click **Continue from round X →** on the start page later, or export/import a `.json` project file to move your work between devices.
- **Export & print**
  Download a self-contained PNG pattern sheet (title, sizing info, yarn stitch counts, legend, and numbered grid) or print cleanly straight from your browser.

---

## How to Read the Knitting Chart

Knitting charts follow standard stranded-knitting conventions:

- **Rows are numbered bottom-to-top** (`1` at the bottom, increasing upward) because you knit from the bottom hem/cuff up.
- **Stitches are numbered right-to-left** (`1` on the right edge) because when knitting in the round you work from right to left across the front of your work.
- **Thick guide lines appear every 5 stitches and every 5 rows** to make counting quick and mistake-free.

> **Knitting tip for floats:** If a single color stretches wider than ~5–6 stitches across a row, catch/trap the unused yarn on the back so long loops don't snag your fingers.

---

## Project Structure

```text
Kirjoneule automaatti/
├── index.html              # Page layout, MiP logo, language menu & copyright footer
├── styles.css              # Responsive layout and @media print rules
├── assets/
│   └── MIP_logo.jpg        # MiP header logo
├── js/
│   ├── i18n.js             # Finnish (fi) and English (en) translations
│   ├── garments.js         # Garment presets & stitch/row sizing formulas
│   ├── imageProcessor.js   # Greyscale, contrast, 2–4 color quantization & dithering
│   ├── chartRenderer.js    # Canvas grid rendering, hit-testing & PNG export
│   └── app.js              # UI state, event handlers & built-in sample image
├── README.md               # This overview & usage guide
└── docs/
    └── LEARNING_GUIDE.md   # Code walkthrough, math explanations & exercises
```

Want to understand how the code works line by line (and customize it yourself)? Open **`docs/LEARNING_GUIDE.md`** next!
