/**
 * js/imageProcessor.js
 * ---------------------------------------------------------------------------
 * Converts a browser Image / Canvas into a simplified 2D knitting stitch grid.
 *
 * Supports two color modes (2, 3, or 4 yarn colors):
 *   - 'photo' (default): extracts the 2–4 most representative colors from the
 *     photo using deterministic farthest-first K-Means clustering in perceptual
 *     RGB space.
 *   - 'greyscale': maps the photo onto classic wool-inspired greyscale shades.
 *
 * Processing pipeline:
 *   1. Resolve free crop rectangle (or zoom/pan) so the subject fills the chart
 *   2. Compute single-motif & optional repeating-chain dimensions using gauge
 *   3. Downsample cropped photo onto an offscreen <canvas>
 *   4. Enhance luminance details (auto-levels, 3×3 sharpen, local detail,
 *      contrast, and light/dark balance) while preserving hue in color mode
 *   5. Quantize to 2–4 yarn colors (with optional Floyd–Steinberg dithering)
 *   6. Optional despeckle pass & horizontal chain tiling
 */
(function (global) {
  'use strict';

  const GREYSCALE_PALETTES = {
    2: [
      { id: 0, name: 'Dark yarn (CC)', hex: '#262422', rgb: [38, 36, 34], symbol: '●', textHex: '#f5f1e8' },
      { id: 1, name: 'Light yarn (MC)', hex: '#f5f1e8', rgb: [245, 241, 232], symbol: '', textHex: '#262422' }
    ],
    3: [
      { id: 0, name: 'Dark yarn', hex: '#262422', rgb: [38, 36, 34], symbol: '●', textHex: '#f5f1e8' },
      { id: 1, name: 'Mid grey yarn', hex: '#948f87', rgb: [148, 143, 135], symbol: '/', textHex: '#1f1d1b' },
      { id: 2, name: 'Light yarn', hex: '#f5f1e8', rgb: [245, 241, 232], symbol: '', textHex: '#262422' }
    ],
    4: [
      { id: 0, name: 'Darkest yarn', hex: '#23211f', rgb: [35, 33, 31], symbol: '●', textHex: '#f5f1e8' },
      { id: 1, name: 'Dark grey yarn', hex: '#6c6862', rgb: [108, 104, 98], symbol: '✕', textHex: '#f5f1e8' },
      { id: 2, name: 'Light grey yarn', hex: '#bab4aa', rgb: [186, 180, 170], symbol: '·', textHex: '#23211f' },
      { id: 3, name: 'Lightest yarn', hex: '#f5f1e8', rgb: [245, 241, 232], symbol: '', textHex: '#23211f' }
    ]
  };

  const SYMBOLS_BY_COUNT = {
    2: ['●', ''],
    3: ['●', '/', ''],
    4: ['●', '✕', '·', '']
  };

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function rgbToHex(r, g, b) {
    const toHex = (v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0');
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  }

  function hexToRgb(hex) {
    const clean = String(hex || '').replace('#', '').trim();
    if (clean.length !== 6) return [38, 36, 34];
    return [
      parseInt(clean.slice(0, 2), 16) || 0,
      parseInt(clean.slice(2, 4), 16) || 0,
      parseInt(clean.slice(4, 6), 16) || 0
    ];
  }

  function luminance(r, g, b) {
    return 0.299 * r + 0.587 * g + 0.114 * b;
  }

  function contrastTextHex(r, g, b) {
    return luminance(r, g, b) < 138 ? '#f5f1e8' : '#23211f';
  }

  /**
   * Weighted squared RGB distance approximating human eye sensitivity
   * (more sensitive to green than red, and least to blue).
   */
  function perceptualDistSq(r1, g1, b1, r2, g2, b2) {
    const dr = r1 - r2;
    const dg = g1 - g2;
    const db = b1 - b2;
    return 2 * dr * dr + 4 * dg * dg + 3 * db * db;
  }

  function getPalette(colorCount) {
    const count = clamp(Number(colorCount) || 2, 2, 4);
    return (GREYSCALE_PALETTES[count] || GREYSCALE_PALETTES[2]).map((s) => ({ ...s }));
  }

  /**
   * Computes the source crop rectangle `{ sx, sy, sw, sh }` inside an image
   * given legacy `zoom` (1.0 .. 3.5) and pan offsets `cropX` / `cropY` (-50 .. +50).
   */
  function computeCropRect(imgWidth, imgHeight, zoom, cropX, cropY) {
    const safeW = Math.max(1, Number(imgWidth) || 1);
    const safeH = Math.max(1, Number(imgHeight) || 1);
    const z = clamp(Number(zoom) || 1, 1, 4);

    const sw = safeW / z;
    const sh = safeH / z;
    const maxShiftX = (safeW - sw) / 2;
    const maxShiftY = (safeH - sh) / 2;

    const normX = clamp(Number(cropX) || 0, -50, 50) / 50;
    const normY = clamp(Number(cropY) || 0, -50, 50) / 50;

    const sx = clamp(maxShiftX + normX * maxShiftX, 0, safeW - sw);
    const sy = clamp(maxShiftY + normY * maxShiftY, 0, safeH - sh);

    return { sx, sy, sw, sh };
  }

  /**
   * Resolves either a free normalized crop rectangle `{ x, y, w, h }` (0..1)
   * or legacy zoom/pan options into source pixel coordinates `{ sx, sy, sw, sh }`.
   */
  function resolveCropRect(imgWidth, imgHeight, options) {
    const safeW = Math.max(1, Number(imgWidth) || 1);
    const safeH = Math.max(1, Number(imgHeight) || 1);

    if (options && options.cropRect) {
      const x = clamp(Number(options.cropRect.x) || 0, 0, 0.95);
      const y = clamp(Number(options.cropRect.y) || 0, 0, 0.95);
      const w = clamp(Number(options.cropRect.w) || 1, 0.05, 1 - x);
      const h = clamp(Number(options.cropRect.h) || 1, 0.05, 1 - y);
      return {
        sx: x * safeW,
        sy: y * safeH,
        sw: Math.max(1, w * safeW),
        sh: Math.max(1, h * safeH)
      };
    }

    return computeCropRect(
      safeW,
      safeH,
      options ? options.cropZoom ?? 1 : 1,
      options ? options.cropX ?? 0 : 0,
      options ? options.cropY ?? 0 : 0
    );
  }

  /**
   * Calculates how many stitch columns and rows are needed so the knitted
   * motif keeps the photo's real-world proportions under your yarn gauge.
   */
  function computeGridDimensions(
    imgWidth,
    imgHeight,
    targetCols,
    stitchesPer10cm,
    rowsPer10cm
  ) {
    const safeW = Math.max(1, Number(imgWidth) || 1);
    const safeH = Math.max(1, Number(imgHeight) || 1);
    const cols = clamp(Math.round(Number(targetCols) || 40), 5, 240);
    const stsGauge = Math.max(3, Number(stitchesPer10cm) || 18);
    const rowsGauge = Math.max(3, Number(rowsPer10cm) || 26);

    const rowToStitchRatio = rowsGauge / stsGauge;
    const rawRows = (safeH / safeW) * cols * rowToStitchRatio;
    const rows = clamp(Math.round(rawRows), 5, 320);

    return {
      cols,
      rows,
      widthCm: (cols / stsGauge) * 10,
      heightCm: (rows / rowsGauge) * 10,
      stitchAspectRatio: stsGauge / rowsGauge // cellHeight / cellWidth
    };
  }

  /**
   * Computes single-motif width and spacing when repeating a photo horizontally
   * into a wrap-around knitting chain of `totalCols` stitches.
   */
  function computeChainLayout(totalCols, requestedRepeats, requestedGap) {
    const safeTotal = clamp(Math.round(Number(totalCols) || 40), 6, 240);
    const maxRepeats = Math.max(1, Math.min(12, Math.floor(safeTotal / 5)));
    const repeatCount = clamp(Math.round(Number(requestedRepeats) || 1), 1, maxRepeats);

    if (repeatCount === 1) {
      return {
        totalCols: safeTotal,
        repeatCount: 1,
        motifCols: safeTotal,
        gap: 0,
        remainder: 0
      };
    }

    const baseUnit = Math.floor(safeTotal / repeatCount);
    const remainder = safeTotal - baseUnit * repeatCount;
    const gap = clamp(Math.round(Number(requestedGap) || 0), 0, Math.max(0, baseUnit - 5));
    const motifCols = Math.max(5, baseUnit - gap);

    return {
      totalCols: safeTotal,
      repeatCount,
      motifCols,
      gap,
      remainder
    };
  }

  /**
   * Tiles a single processed motif grid horizontally `repeatCount` times across
   * `totalCols`, inserting background gap stitches evenly between motifs.
   */
  function tileGridIntoChain(motifGrid, chainLayout, fillColorIndex) {
    const rows = motifGrid.length;
    const { totalCols, repeatCount, motifCols, gap, remainder } = chainLayout;
    const tiled = new Array(rows);

    for (let y = 0; y < rows; y++) {
      const fullRow = new Array(totalCols).fill(fillColorIndex);
      const srcRow = motifGrid[y];
      let cursor = 0;

      for (let rep = 0; rep < repeatCount; rep++) {
        for (let mx = 0; mx < motifCols && cursor < totalCols; mx++) {
          fullRow[cursor++] = srcRow[mx];
        }
        const extra = rep < remainder ? 1 : 0;
        cursor += gap + extra;
      }

      tiled[y] = fullRow;
    }

    return tiled;
  }

  /**
   * Counts how many stitches use each yarn color index in a 2D grid.
   */
  function countColors(grid, colorCount) {
    const counts = new Array(colorCount).fill(0);
    for (let y = 0; y < grid.length; y++) {
      const row = grid[y];
      for (let x = 0; x < row.length; x++) {
        const idx = row[x];
        if (idx >= 0 && idx < colorCount) {
          counts[idx]++;
        }
      }
    }
    return counts;
  }

  /**
   * Stretches the tonal range of `lum` using the 2nd and 98th percentiles
   * so flat, low-contrast photos use the full 0..255 dynamic range.
   */
  function applyAutoLevels(lum) {
    const hist = new Uint32Array(256);
    const total = lum.length;
    for (let i = 0; i < total; i++) {
      hist[clamp(Math.round(lum[i]), 0, 255)]++;
    }

    const lowTarget = total * 0.02;
    const highTarget = total * 0.98;

    let acc = 0;
    let lowBin = 0;
    let highBin = 255;

    for (let b = 0; b < 256; b++) {
      acc += hist[b];
      if (acc >= lowTarget) {
        lowBin = b;
        break;
      }
    }

    acc = 0;
    for (let b = 0; b < 256; b++) {
      acc += hist[b];
      if (acc >= highTarget) {
        highBin = b;
        break;
      }
    }

    const span = highBin - lowBin;
    if (span < 8) return lum;

    const out = new Float32Array(total);
    for (let i = 0; i < total; i++) {
      out[i] = clamp(((lum[i] - lowBin) / span) * 255, 0, 255);
    }
    return out;
  }

  /**
   * 3×3 unsharp mask to crisp up eyes, edges, and fine features before
   * quantizing to a small number of yarn colors.
   */
  function applySharpen(lum, cols, rows, sharpenPercent) {
    const pct = clamp(Number(sharpenPercent) || 0, 0, 100);
    if (pct <= 0) return lum;

    const amount = (pct / 100) * 1.8;
    const out = new Float32Array(lum.length);

    for (let y = 0; y < rows; y++) {
      const yUp = Math.max(0, y - 1);
      const yDown = Math.min(rows - 1, y + 1);
      for (let x = 0; x < cols; x++) {
        const xLeft = Math.max(0, x - 1);
        const xRight = Math.min(cols - 1, x + 1);

        const c = lum[y * cols + x];
        const blur =
          (lum[yUp * cols + xLeft] +
            2 * lum[yUp * cols + x] +
            lum[yUp * cols + xRight] +
            2 * lum[y * cols + xLeft] +
            4 * c +
            2 * lum[y * cols + xRight] +
            lum[yDown * cols + xLeft] +
            2 * lum[yDown * cols + x] +
            lum[yDown * cols + xRight]) /
          16;

        out[y * cols + x] = clamp(c + amount * (c - blur), 0, 255);
      }
    }
    return out;
  }

  /**
   * Separable box blur helper used for fast local-mean estimation.
   */
  function computeLocalMean(lum, cols, rows, radius) {
    const temp = new Float32Array(lum.length);
    const out = new Float32Array(lum.length);

    for (let y = 0; y < rows; y++) {
      const rowOffset = y * cols;
      for (let x = 0; x < cols; x++) {
        const x0 = Math.max(0, x - radius);
        const x1 = Math.min(cols - 1, x + radius);
        let sum = 0;
        for (let k = x0; k <= x1; k++) {
          sum += lum[rowOffset + k];
        }
        temp[rowOffset + x] = sum / (x1 - x0 + 1);
      }
    }

    for (let x = 0; x < cols; x++) {
      for (let y = 0; y < rows; y++) {
        const y0 = Math.max(0, y - radius);
        const y1 = Math.min(rows - 1, y + radius);
        let sum = 0;
        for (let k = y0; k <= y1; k++) {
          sum += temp[k * cols + x];
        }
        out[y * cols + x] = sum / (y1 - y0 + 1);
      }
    }

    return out;
  }

  /**
   * Blends global luminance with local neighborhood contrast (adaptive detail)
   * so details remain crisp in both shadowed and brightly lit regions.
   */
  function applyLocalDetail(lum, cols, rows, localDetailPercent) {
    const pct = clamp(Number(localDetailPercent) || 0, 0, 100);
    if (pct <= 0) return lum;

    const radius = clamp(Math.round(Math.min(cols, rows) * 0.14), 2, 7);
    const localMean = computeLocalMean(lum, cols, rows, radius);
    const mix = pct / 100;
    const out = new Float32Array(lum.length);

    for (let i = 0; i < lum.length; i++) {
      const adaptive = clamp(128 + (lum[i] - localMean[i]) * 2.2, 0, 255);
      out[i] = clamp((1 - mix) * lum[i] + mix * adaptive, 0, 255);
    }
    return out;
  }

  /**
   * Extracts `colorCount` (2..4) representative colors from a flat RGB buffer
   * using deterministic farthest-first seeding + K-Means refinement in
   * perceptual RGB space, sorted from darkest to lightest.
   */
  function extractPhotoPalette(rgbBuf, pixelCount, colorCount) {
    const k = clamp(Number(colorCount) || 2, 2, 4);
    const symbols = SYMBOLS_BY_COUNT[k] || SYMBOLS_BY_COUNT[2];

    if (pixelCount <= 0) return getPalette(k);

    // Sample up to ~2000 evenly spaced pixels for fast deterministic clustering
    const step = Math.max(1, Math.floor(pixelCount / 2000));
    const samples = [];
    for (let i = 0; i < pixelCount; i += step) {
      const p = i * 3;
      samples.push([rgbBuf[p], rgbBuf[p + 1], rgbBuf[p + 2]]);
    }

    // Seed 0: darkest sample (gives stable dark anchor)
    let darkestIdx = 0;
    let darkestLum = Infinity;
    for (let i = 0; i < samples.length; i++) {
      const l = luminance(samples[i][0], samples[i][1], samples[i][2]);
      if (l < darkestLum) {
        darkestLum = l;
        darkestIdx = i;
      }
    }

    const centroids = [[...samples[darkestIdx]]];

    // Remaining seeds: deterministic farthest-first traversal
    while (centroids.length < k) {
      let bestIdx = 0;
      let bestDist = -1;
      for (let i = 0; i < samples.length; i++) {
        const s = samples[i];
        let minDist = Infinity;
        for (let c = 0; c < centroids.length; c++) {
          const d = perceptualDistSq(s[0], s[1], s[2], centroids[c][0], centroids[c][1], centroids[c][2]);
          if (d < minDist) minDist = d;
        }
        if (minDist > bestDist) {
          bestDist = minDist;
          bestIdx = i;
        }
      }
      centroids.push([...samples[bestIdx]]);
    }

    // 10 iterations of K-Means refinement
    const sums = Array.from({ length: k }, () => [0, 0, 0]);
    const counts = new Int32Array(k);

    for (let iter = 0; iter < 10; iter++) {
      for (let c = 0; c < k; c++) {
        sums[c][0] = 0;
        sums[c][1] = 0;
        sums[c][2] = 0;
        counts[c] = 0;
      }

      for (let i = 0; i < samples.length; i++) {
        const s = samples[i];
        let bestC = 0;
        let bestD = Infinity;
        for (let c = 0; c < k; c++) {
          const d = perceptualDistSq(s[0], s[1], s[2], centroids[c][0], centroids[c][1], centroids[c][2]);
          if (d < bestD) {
            bestD = d;
            bestC = c;
          }
        }
        sums[bestC][0] += s[0];
        sums[bestC][1] += s[1];
        sums[bestC][2] += s[2];
        counts[bestC]++;
      }

      let moved = false;
      for (let c = 0; c < k; c++) {
        if (counts[c] > 0) {
          const nr = sums[c][0] / counts[c];
          const ng = sums[c][1] / counts[c];
          const nb = sums[c][2] / counts[c];
          if (
            Math.abs(nr - centroids[c][0]) > 0.5 ||
            Math.abs(ng - centroids[c][1]) > 0.5 ||
            Math.abs(nb - centroids[c][2]) > 0.5
          ) {
            moved = true;
          }
          centroids[c][0] = nr;
          centroids[c][1] = ng;
          centroids[c][2] = nb;
        }
      }
      if (!moved) break;
    }

    // Sort extracted colors darkest -> lightest for consistent yarn ordering
    centroids.sort((a, b) => luminance(a[0], a[1], a[2]) - luminance(b[0], b[1], b[2]));

    return centroids.map((rgb, idx) => {
      const r = clamp(Math.round(rgb[0]), 0, 255);
      const g = clamp(Math.round(rgb[1]), 0, 255);
      const b = clamp(Math.round(rgb[2]), 0, 255);
      const hex = rgbToHex(r, g, b);
      return {
        id: idx,
        name: `Color ${idx + 1}`,
        hex,
        rgb: [r, g, b],
        symbol: symbols[idx] || '',
        textHex: contrastTextHex(r, g, b)
      };
    });
  }

  /**
   * Builds a palette array from user-supplied hex overrides while keeping
   * symbols and readable contrast text colors intact.
   */
  function applyPaletteOverrides(basePalette, customHexColors) {
    if (!Array.isArray(customHexColors) || customHexColors.length !== basePalette.length) {
      return basePalette;
    }
    return basePalette.map((swatch, idx) => {
      const hex = customHexColors[idx] || swatch.hex;
      const rgb = hexToRgb(hex);
      return {
        ...swatch,
        hex,
        rgb,
        textHex: contrastTextHex(rgb[0], rgb[1], rgb[2])
      };
    });
  }

  /**
   * Removes isolated 1-stitch noise dots (stitches with zero matching
   * 8-connected neighbors) while preserving diagonal outlines and small shapes.
   */
  function despeckleGrid(grid, cols, rows, colorCount) {
    const cleaned = grid.map((row) => row.slice());
    const neighborCounts = new Uint8Array(colorCount);

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const val = grid[y][x];
        let sameCount = 0;
        neighborCounts.fill(0);

        for (let dy = -1; dy <= 1; dy++) {
          const ny = y + dy;
          if (ny < 0 || ny >= rows) continue;
          for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) continue;
            const nx = x + dx;
            if (nx < 0 || nx >= cols) continue;
            const nVal = grid[ny][nx];
            if (nVal === val) {
              sameCount++;
            } else {
              neighborCounts[nVal]++;
            }
          }
        }

        if (sameCount === 0) {
          let bestColor = val;
          let bestFreq = 0;
          for (let c = 0; c < colorCount; c++) {
            if (neighborCounts[c] > bestFreq) {
              bestFreq = neighborCounts[c];
              bestColor = c;
            }
          }
          cleaned[y][x] = bestColor;
        }
      }
    }

    return cleaned;
  }

  /**
   * Pure pixel-processing function (works both in browsers and in Node tests).
   * Takes flat RGBA bytes of length `cols * rows * 4` and returns a 2D grid
   * of yarn color indices (`0` = darkest, `colorCount - 1` = lightest) plus
   * the palette (either extracted from the photo or classic greyscale).
   */
  function rgbaToChartGrid(rgbaData, cols, rows, options) {
    const colorCount = clamp(Number(options.colorCount) || 2, 2, 4);
    const colorMode = options.colorMode === 'greyscale' ? 'greyscale' : 'photo';
    const threshold = clamp(Number(options.threshold ?? 128), 0, 255);
    const contrastPercent = clamp(Number(options.contrast ?? 0), -100, 100);
    const autoLevels = Boolean(options.autoLevels);
    const sharpen = clamp(Number(options.sharpen ?? 0), 0, 100);
    const localDetail = clamp(Number(options.localDetail ?? 0), 0, 100);
    const dither = Boolean(options.dither);
    const invert = Boolean(options.invert);
    const despeckle = Boolean(options.despeckle);

    const pixelCount = cols * rows;
    const origRgb = new Float32Array(pixelCount * 3);
    const origLum = new Float32Array(pixelCount);

    // Step 1: Blend alpha over light background & compute original luminance
    for (let i = 0; i < pixelCount; i++) {
      const offset = i * 4;
      const alpha = rgbaData[offset + 3] / 255;

      const r = rgbaData[offset] * alpha + 255 * (1 - alpha);
      const g = rgbaData[offset + 1] * alpha + 255 * (1 - alpha);
      const b = rgbaData[offset + 2] * alpha + 255 * (1 - alpha);

      origRgb[i * 3] = r;
      origRgb[i * 3 + 1] = g;
      origRgb[i * 3 + 2] = b;
      origLum[i] = luminance(r, g, b);
    }

    // Step 2: Luminance detail enhancement pipeline
    let lum = new Float32Array(origLum);
    if (autoLevels) {
      lum = applyAutoLevels(lum);
    }
    if (sharpen > 0) {
      lum = applySharpen(lum, cols, rows, sharpen);
    }
    if (localDetail > 0) {
      lum = applyLocalDetail(lum, cols, rows, localDetail);
    }

    // Step 3: Global contrast & light/dark balance shift
    const c = (contrastPercent / 100) * 128;
    const contrastFactor = (259 * (c + 255)) / (255 * (259 - c));
    const brightnessShift = 128 - threshold;

    for (let i = 0; i < pixelCount; i++) {
      const contrasted = contrastFactor * (lum[i] - 128) + 128;
      lum[i] = clamp(contrasted + brightnessShift, 0, 255);
    }

    const levels = colorCount - 1;
    let grid = new Array(rows);
    let palette;

    if (colorMode === 'greyscale') {
      // Classic greyscale luminance quantization
      palette = applyPaletteOverrides(getPalette(colorCount), options.customHexColors);

      for (let y = 0; y < rows; y++) {
        const rowArr = new Array(cols);
        for (let x = 0; x < cols; x++) {
          const idx = y * cols + x;
          const oldVal = clamp(lum[idx], 0, 255);

          let colorIndex = Math.round((oldVal / 255) * levels);
          colorIndex = clamp(colorIndex, 0, levels);

          if (dither) {
            const quantizedVal = (colorIndex / levels) * 255;
            const error = oldVal - quantizedVal;

            if (x + 1 < cols) lum[idx + 1] += error * (7 / 16);
            if (y + 1 < rows) {
              if (x > 0) lum[idx + cols - 1] += error * (3 / 16);
              lum[idx + cols] += error * (5 / 16);
              if (x + 1 < cols) lum[idx + cols + 1] += error * (1 / 16);
            }
          }

          if (invert) {
            colorIndex = levels - colorIndex;
          }

          rowArr[x] = colorIndex;
        }
        grid[y] = rowArr;
      }
    } else {
      // Photo colors mode: apply luminance enhancements to RGB while preserving hue
      const enhancedRgb = new Float32Array(pixelCount * 3);
      for (let i = 0; i < pixelCount; i++) {
        const delta = lum[i] - origLum[i];
        const p = i * 3;
        enhancedRgb[p] = clamp(origRgb[p] + delta, 0, 255);
        enhancedRgb[p + 1] = clamp(origRgb[p + 1] + delta, 0, 255);
        enhancedRgb[p + 2] = clamp(origRgb[p + 2] + delta, 0, 255);
      }

      // Extract representative photo colors (and optionally apply user color tweaks)
      const extractedPalette = extractPhotoPalette(enhancedRgb, pixelCount, colorCount);
      palette = applyPaletteOverrides(extractedPalette, options.customHexColors);

      // Quantize pixels to the nearest extracted photo color (keeping color mapping stable
      // when user only tweaks display yarn colors via customHexColors)
      const matchPalette = extractedPalette;

      for (let y = 0; y < rows; y++) {
        const rowArr = new Array(cols);
        for (let x = 0; x < cols; x++) {
          const idx = y * cols + x;
          const p = idx * 3;
          const r = clamp(enhancedRgb[p], 0, 255);
          const g = clamp(enhancedRgb[p + 1], 0, 255);
          const b = clamp(enhancedRgb[p + 2], 0, 255);

          let bestIdx = 0;
          let bestDist = Infinity;
          for (let ci = 0; ci < colorCount; ci++) {
            const crgb = matchPalette[ci].rgb;
            const d = perceptualDistSq(r, g, b, crgb[0], crgb[1], crgb[2]);
            if (d < bestDist) {
              bestDist = d;
              bestIdx = ci;
            }
          }

          if (dither) {
            const qrgb = matchPalette[bestIdx].rgb;
            const errR = r - qrgb[0];
            const errG = g - qrgb[1];
            const errB = b - qrgb[2];

            const diffuse = (targetIdx, weight) => {
              const tp = targetIdx * 3;
              enhancedRgb[tp] += errR * weight;
              enhancedRgb[tp + 1] += errG * weight;
              enhancedRgb[tp + 2] += errB * weight;
            };

            if (x + 1 < cols) diffuse(idx + 1, 7 / 16);
            if (y + 1 < rows) {
              if (x > 0) diffuse(idx + cols - 1, 3 / 16);
              diffuse(idx + cols, 5 / 16);
              if (x + 1 < cols) diffuse(idx + cols + 1, 1 / 16);
            }
          }

          let finalIndex = bestIdx;
          if (invert) {
            finalIndex = levels - finalIndex;
          }
          rowArr[x] = finalIndex;
        }
        grid[y] = rowArr;
      }
    }

    // Step 5: Optional stray-stitch cleanup
    if (despeckle) {
      grid = despeckleGrid(grid, cols, rows, colorCount);
    }

    const counts = countColors(grid, colorCount);

    return {
      grid,
      cols,
      rows,
      colorCount,
      colorMode,
      palette,
      counts
    };
  }

  /**
   * Browser entry point: crops & downsamples an HTMLImageElement or
   * HTMLCanvasElement onto an offscreen canvas, converts it into a stitch grid,
   * and optionally repeats it horizontally into a wrap-around chain.
   */
  function imageToChart(sourceImage, options) {
    const imgW = sourceImage.naturalWidth || sourceImage.width;
    const imgH = sourceImage.naturalHeight || sourceImage.height;
    const stsGauge = Math.max(3, Number(options.stitchesPer10cm) || 18);
    const rowsGauge = Math.max(3, Number(options.rowsPer10cm) || 26);

    const crop = resolveCropRect(imgW, imgH, options);

    const chainLayout = computeChainLayout(
      options.chartWidthStitches,
      options.repeatCount ?? 1,
      options.repeatGap ?? 0
    );

    const motifDims = computeGridDimensions(
      crop.sw,
      crop.sh,
      chainLayout.motifCols,
      stsGauge,
      rowsGauge
    );

    const offscreen = document.createElement('canvas');
    offscreen.width = motifDims.cols;
    offscreen.height = motifDims.rows;

    const ctx = offscreen.getContext('2d', { willReadFrequently: true });
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, motifDims.cols, motifDims.rows);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    if (options.mirrorX) {
      // Crop coordinates are defined in the visually mirrored preview space,
      // so map sx back into source space and flip horizontally when drawing.
      const srcSx = clamp(imgW - crop.sx - crop.sw, 0, Math.max(0, imgW - crop.sw));
      ctx.save();
      ctx.translate(motifDims.cols, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(
        sourceImage,
        srcSx,
        crop.sy,
        crop.sw,
        crop.sh,
        0,
        0,
        motifDims.cols,
        motifDims.rows
      );
      ctx.restore();
    } else {
      ctx.drawImage(
        sourceImage,
        crop.sx,
        crop.sy,
        crop.sw,
        crop.sh,
        0,
        0,
        motifDims.cols,
        motifDims.rows
      );
    }

    const imageData = ctx.getImageData(0, 0, motifDims.cols, motifDims.rows);
    const motifChart = rgbaToChartGrid(imageData.data, motifDims.cols, motifDims.rows, options);

    if (chainLayout.repeatCount === 1) {
      return {
        ...motifChart,
        widthCm: motifDims.widthCm,
        heightCm: motifDims.heightCm,
        stitchAspectRatio: motifDims.stitchAspectRatio,
        crop,
        chain: chainLayout
      };
    }

    const fillColorIndex = options.invert ? 0 : motifChart.colorCount - 1;
    const tiledGrid = tileGridIntoChain(motifChart.grid, chainLayout, fillColorIndex);
    const counts = countColors(tiledGrid, motifChart.colorCount);

    return {
      grid: tiledGrid,
      cols: chainLayout.totalCols,
      rows: motifDims.rows,
      colorCount: motifChart.colorCount,
      colorMode: motifChart.colorMode,
      palette: motifChart.palette,
      counts,
      widthCm: (chainLayout.totalCols / stsGauge) * 10,
      heightCm: motifDims.heightCm,
      stitchAspectRatio: motifDims.stitchAspectRatio,
      crop,
      chain: chainLayout
    };
  }

  /**
   * Generates row-by-row stranded knitting instructions for knitting in the round.
   */
  function generateRowInstructions(chart) {
    const { grid, cols, rows } = chart;
    const instructions = [];

    for (let knitRow = 1; knitRow <= rows; knitRow++) {
      const y = rows - knitRow;
      const rowArr = grid[y];
      const runs = [];
      const usedSet = new Set();

      let currentColor = rowArr[cols - 1];
      let runCount = 1;
      usedSet.add(currentColor);

      for (let x = cols - 2; x >= 0; x--) {
        const c = rowArr[x];
        usedSet.add(c);
        if (c === currentColor) {
          runCount++;
        } else {
          runs.push({ colorIndex: currentColor, count: runCount });
          currentColor = c;
          runCount = 1;
        }
      }
      runs.push({ colorIndex: currentColor, count: runCount });

      const usedColors = Array.from(usedSet).sort((a, b) => a - b);
      instructions.push({ knitRow, usedColors, runs });
    }

    return instructions;
  }

  const api = {
    PALETTES: GREYSCALE_PALETTES,
    getPalette,
    rgbToHex,
    hexToRgb,
    computeCropRect,
    resolveCropRect,
    computeGridDimensions,
    computeChainLayout,
    tileGridIntoChain,
    countColors,
    applyAutoLevels,
    applySharpen,
    applyLocalDetail,
    extractPhotoPalette,
    despeckleGrid,
    rgbaToChartGrid,
    imageToChart,
    generateRowInstructions
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  global.ImageProcessor = api;
})(typeof window !== 'undefined' ? window : globalThis);
