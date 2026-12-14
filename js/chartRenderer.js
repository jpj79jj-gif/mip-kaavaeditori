/**
 * js/chartRenderer.js
 * ---------------------------------------------------------------------------
 * Draws a knitting stitch grid onto an HTML <canvas> with:
 *   - True knit stitch proportions (or square grid mode)
 *   - Standard knitting chart numbering (bottom-to-top rows, right-to-left sts)
 *   - Heavier guide lines every 5 stitches & 5 rows
 *   - Cell hit-testing for click/drag stitch touch-ups
 *   - High-resolution PNG pattern sheet export
 */
(function (global) {
  'use strict';

  /**
   * Computes pixel dimensions and margins for drawing a chart on a canvas.
   */
  function computeLayout(chart, options) {
    const showGrid = options.showGrid !== false;
    const trueGauge = options.trueGauge !== false;
    const targetWidth = options.targetGridWidth || 720;

    const rawCellW = targetWidth / chart.cols;
    const cellW = Math.max(8, Math.min(26, Math.floor(rawCellW)));
    const ratio = trueGauge ? chart.stitchAspectRatio : 1;
    const cellH = Math.max(6, Math.round(cellW * ratio));

    const marginTop = showGrid ? 20 : 12;
    const marginLeft = showGrid ? 38 : 12;
    const marginRight = showGrid ? 42 : 12;
    const marginBottom = showGrid ? 34 : 12;

    const gridW = chart.cols * cellW;
    const gridH = chart.rows * cellH;

    return {
      cellW,
      cellH,
      gridX: marginLeft,
      gridY: marginTop,
      gridW,
      gridH,
      canvasW: marginLeft + gridW + marginRight,
      canvasH: marginTop + gridH + marginBottom,
      showGrid
    };
  }

  /**
   * Core drawing routine: draws the stitch grid, optional symbols, grid lines,
   * and knitting chart axis numbers into an existing 2D canvas context.
   */
  function drawGridIntoContext(ctx, chart, layout, offsetX, offsetY) {
    const ox = offsetX || 0;
    const oy = offsetY || 0;
    const gx = ox + layout.gridX;
    const gy = oy + layout.gridY;
    const { cellW, cellH, gridW, gridH, showGrid } = layout;
    const { grid, cols, rows, palette, colorCount } = chart;

    // 1. Fill stitch cells
    for (let y = 0; y < rows; y++) {
      const py = gy + y * cellH;
      const rowArr = grid[y];
      for (let x = 0; x < cols; x++) {
        const swatch = palette[rowArr[x]] || palette[0];
        const px = gx + x * cellW;
        ctx.fillStyle = swatch.hex;
        ctx.fillRect(px, py, cellW, cellH);

        // For 3+ colors, draw subtle chart symbols so printed greyscale stays readable
        if (colorCount > 2 && swatch.symbol && cellW >= 10 && cellH >= 8) {
          ctx.fillStyle = swatch.textHex;
          ctx.font = `${Math.max(8, Math.floor(Math.min(cellW, cellH) * 0.58))}px system-ui, sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(swatch.symbol, px + cellW / 2, py + cellH / 2 + 0.5);
        }
      }
    }

    if (!showGrid) {
      // Draw a subtle outer border even when internal gridlines are hidden
      ctx.strokeStyle = 'rgba(38, 35, 32, 0.45)';
      ctx.lineWidth = 1;
      ctx.strokeRect(gx + 0.5, gy + 0.5, gridW - 1, gridH - 1);
      return;
    }

    // 2. Thin cell grid lines
    ctx.strokeStyle = 'rgba(38, 35, 32, 0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= cols; x++) {
      const px = gx + x * cellW + 0.5;
      ctx.moveTo(px, gy);
      ctx.lineTo(px, gy + gridH);
    }
    for (let y = 0; y <= rows; y++) {
      const py = gy + y * cellH + 0.5;
      ctx.moveTo(gx, py);
      ctx.lineTo(gx + gridW, py);
    }
    ctx.stroke();

    // 3. Thicker guide lines every 5 stitches (counted from right) & every 5 rows (from bottom)
    ctx.strokeStyle = 'rgba(38, 35, 32, 0.65)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();

    for (let knitSt = 5; knitSt < cols; knitSt += 5) {
      const xFromLeft = cols - knitSt;
      const px = gx + xFromLeft * cellW + 0.5;
      ctx.moveTo(px, gy);
      ctx.lineTo(px, gy + gridH);
    }
    for (let knitRow = 5; knitRow < rows; knitRow += 5) {
      const yFromTop = rows - knitRow;
      const py = gy + yFromTop * cellH + 0.5;
      ctx.moveTo(gx, py);
      ctx.lineTo(gx + gridW, py);
    }
    ctx.stroke();

    // Outer frame
    ctx.strokeStyle = '#262320';
    ctx.lineWidth = 1.8;
    ctx.strokeRect(gx + 0.5, gy + 0.5, gridW, gridH);

    // 4. Axis numbers (knitting standard: rows 1..rows bottom-to-top, sts 1..cols right-to-left)
    ctx.fillStyle = '#4a443d';
    ctx.font = '600 11px system-ui, -apple-system, sans-serif';

    const rowLabelStep = cellH >= 14 ? 1 : cellH >= 9 ? 2 : 5;
    ctx.textBaseline = 'middle';

    for (let knitRow = 1; knitRow <= rows; knitRow++) {
      const shouldLabel =
        knitRow === 1 ||
        knitRow === rows ||
        knitRow % 5 === 0 ||
        knitRow % rowLabelStep === 0;
      if (!shouldLabel) continue;

      const yFromTop = rows - knitRow;
      const centerY = gy + yFromTop * cellH + cellH / 2;

      // Right-hand row number (primary in knitting charts)
      ctx.textAlign = 'left';
      ctx.fillText(String(knitRow), gx + gridW + 7, centerY);

      // Left-hand row number on every 5th row (and row 1 / top) for easy scanning
      if (knitRow === 1 || knitRow === rows || knitRow % 5 === 0) {
        ctx.textAlign = 'right';
        ctx.fillText(String(knitRow), gx - 7, centerY);
      }
    }

    const colLabelStep = cellW >= 20 ? 1 : cellW >= 12 ? 5 : 10;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';

    for (let knitSt = 1; knitSt <= cols; knitSt++) {
      const shouldLabel =
        knitSt === 1 ||
        knitSt === cols ||
        knitSt % colLabelStep === 0;
      if (!shouldLabel) continue;

      // Avoid colliding `cols` label with a nearby multiple of 5/10
      if (knitSt === cols && cols > 2 && cols % colLabelStep === 1 && cellW < 18) {
        continue;
      }

      const xFromLeft = cols - knitSt;
      const centerX = gx + xFromLeft * cellW + cellW / 2;
      ctx.fillText(String(knitSt), centerX, gy + gridH + 7);
    }
  }

  /**
   * Renders the interactive knitting chart onto `canvas` and returns its layout
   * object (used by pointer hit-testing for stitch editing).
   */
  function renderChart(canvas, chart, options) {
    const layout = computeLayout(chart, options || {});
    // Render at least 2x internal resolution so both screen & print snapshot stay razor-sharp
    const dpr = Math.max(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(layout.canvasW * dpr);
    canvas.height = Math.round(layout.canvasH * dpr);
    canvas.style.width = `${layout.canvasW}px`;
    canvas.style.height = `${layout.canvasH}px`;

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Clean paper background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, layout.canvasW, layout.canvasH);

    drawGridIntoContext(ctx, chart, layout, 0, 0);

    // Optional on-screen knitting progress highlight (never drawn into print/PNG exports)
    const activeKnitRow = Number(options && options.activeKnitRow) || 0;
    if (activeKnitRow >= 1 && activeKnitRow <= chart.rows) {
      const { gridX, gridY, gridW, gridH, cellH } = layout;
      const activeYFromTop = chart.rows - activeKnitRow;
      const activePy = gridY + activeYFromTop * cellH;

      // Gently dim already-knitted rows below the active row
      const belowY = activePy + cellH;
      const belowH = gridY + gridH - belowY;
      if (belowH > 0) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
        ctx.fillRect(gridX, belowY, gridW, belowH);
      }

      // Highlight the current knitting row with a crisp warm-orange guide box
      ctx.fillStyle = 'rgba(200, 100, 40, 0.14)';
      ctx.fillRect(gridX, activePy, gridW, cellH);
      ctx.strokeStyle = '#c86428';
      ctx.lineWidth = 2.4;
      ctx.strokeRect(gridX - 1, activePy - 0.5, gridW + 2, cellH + 1);
    }

    return layout;
  }

  /**
   * Renders a clean, highlight-free PNG data URL of just the chart grid
   * (used for reliable browser printing so active-row highlight never prints).
   */
  function createCleanChartDataUrl(chart, options) {
    const layout = computeLayout(chart, options || {});
    const dpr = 2;
    const offscreen = document.createElement('canvas');
    offscreen.width = Math.round(layout.canvasW * dpr);
    offscreen.height = Math.round(layout.canvasH * dpr);

    const ctx = offscreen.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, layout.canvasW, layout.canvasH);
    drawGridIntoContext(ctx, chart, layout, 0, 0);
    return offscreen.toDataURL('image/png');
  }

  /**
   * Converts a pointer event's client coordinates into `{ row, col }` on the grid,
   * or `null` if the pointer is outside the stitch cells.
   */
  function clientPointToCell(canvas, clientX, clientY, layout, chart) {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;

    const scaleX = layout.canvasW / rect.width;
    const scaleY = layout.canvasH / rect.height;

    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    const col = Math.floor((x - layout.gridX) / layout.cellW);
    const row = Math.floor((y - layout.gridY) / layout.cellH);

    if (col < 0 || col >= chart.cols || row < 0 || row >= chart.rows) {
      return null;
    }
    return { row, col };
  }

  /**
   * Builds a printable, self-contained PNG data URL with MIP badge, localized
   * header metadata, yarn color legend, high-resolution chart, and copyright.
   */
  function createExportPngDataUrl(chart, meta, options) {
    const layout = computeLayout(chart, {
      ...(options || {}),
      targetGridWidth: Math.max(900, chart.cols * 14)
    });

    const headerHeight = 100;
    const footerHeight = 48;
    const totalW = Math.max(layout.canvasW + 32, 660);
    const totalH = headerHeight + layout.canvasH + footerHeight;

    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = totalW;
    exportCanvas.height = totalH;

    const ctx = exportCanvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, totalW, totalH);

    // Draw real MiP logo image in top-left when loaded over http(s);
    // fall back cleanly to vector badge on file:// so canvas export never taints.
    const canDrawLogoImg =
      meta.logoImg &&
      meta.logoImg.complete &&
      meta.logoImg.naturalWidth > 0 &&
      typeof window !== 'undefined' &&
      window.location.protocol !== 'file:';

    if (canDrawLogoImg) {
      const targetH = 44;
      const ratio = meta.logoImg.naturalWidth / meta.logoImg.naturalHeight;
      const targetW = Math.round(targetH * ratio);
      ctx.drawImage(meta.logoImg, 24, 14, targetW, targetH);
    } else {
      ctx.fillStyle = '#3d5a58';
      ctx.fillRect(24, 16, 46, 36);
      ctx.fillStyle = '#f6f3ee';
      ctx.font = '800 15px system-ui, -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('MiP', 47, 35);
    }

    // Header title & garment info
    ctx.fillStyle = '#262320';
    ctx.font = '700 20px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(`MiP - kaavaeditori — ${meta.title}`, 82, 16);

    ctx.fillStyle = '#5c554d';
    ctx.font = '400 13px system-ui, -apple-system, sans-serif';
    ctx.fillText(meta.subtitle, 82, 42);

    // Yarn legend row
    const totalStitches = chart.cols * chart.rows;
    const paletteNames = meta.paletteNames || [];
    const stsUnit = meta.stsUnit || 'sts';
    let lx = 24;
    const ly = 76;
    ctx.font = '500 12px system-ui, -apple-system, sans-serif';
    ctx.textBaseline = 'middle';

    chart.palette.forEach((swatch, idx) => {
      const count = chart.counts[idx] || 0;
      const pct = totalStitches ? Math.round((count / totalStitches) * 100) : 0;
      const swatchName = paletteNames[idx] || swatch.name;
      const label = `${swatchName}: ${count} ${stsUnit} (${pct}%)`;

      ctx.fillStyle = swatch.hex;
      ctx.fillRect(lx, ly - 7, 14, 14);
      ctx.strokeStyle = 'rgba(0,0,0,0.35)';
      ctx.lineWidth = 1;
      ctx.strokeRect(lx + 0.5, ly - 6.5, 13, 13);

      ctx.fillStyle = '#262320';
      ctx.fillText(label, lx + 20, ly);
      lx += ctx.measureText(label).width + 38;
    });

    // Centered chart grid
    const chartOffsetX = Math.floor((totalW - layout.canvasW) / 2);
    drawGridIntoContext(ctx, chart, layout, chartOffsetX, headerHeight);

    // Footer reading instructions + copyright
    ctx.fillStyle = '#675f56';
    ctx.font = '400 12px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      meta.footerText ||
        'Read knitting chart from bottom to top and right to left (working in the round).',
      totalW / 2,
      totalH - 30
    );
    ctx.fillStyle = '#4a443d';
    ctx.font = '600 11px system-ui, -apple-system, sans-serif';
    ctx.fillText(
      meta.copyrightText || '© 2026 MIP — MiP - kaavaeditori',
      totalW / 2,
      totalH - 13
    );

    return exportCanvas.toDataURL('image/png');
  }

  const api = {
    computeLayout,
    renderChart,
    createCleanChartDataUrl,
    clientPointToCell,
    createExportPngDataUrl
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  global.ChartRenderer = api;
})(typeof window !== 'undefined' ? window : globalThis);
