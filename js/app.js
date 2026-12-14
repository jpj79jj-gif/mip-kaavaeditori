/**
 * js/app.js
 * ---------------------------------------------------------------------------
 * Application controller for MiP - kaavaeditori.
 * Connects the HTML controls to I18n, Garments, ImageProcessor, and ChartRenderer.
 */
(function () {
  'use strict';

  const { getStrings, SUPPORTED_LANGUAGES } = window.I18n;
  const {
    YARN_PRESETS,
    GARMENT_CATALOG,
    getRecommendedNeedleMm,
    calculateGarmentPlan
  } = window.Garments;
  const {
    resolveCropRect,
    getPalette,
    hexToRgb,
    imageToChart,
    countColors,
    generateRowInstructions
  } = window.ImageProcessor;
  const {
    renderChart,
    createCleanChartDataUrl,
    clientPointToCell,
    createExportPngDataUrl
  } = window.ChartRenderer;

  const LANG_STORAGE_KEY = 'kirjoneule_automaatti_lang';
  const PROJECT_STORAGE_KEY = 'mip_kaavaeditori_saved_project_v1';

  // -------------------------------------------------------------------------
  // Application State
  // -------------------------------------------------------------------------
  const state = {
    lang: 'fi',
    activeView: 'start',
    previousView: 'start',
    activeStep: 1,
    colorMode: 'photo',
    customHexColors: null,
    selectedYarnSlot: 0,
    mirrorX: false,
    sourceImage: null,
    sourceName: '',
    isSampleImage: false,
    cropRect: { x: 0, y: 0, w: 1, h: 1 },
    previewBox: null,
    cropDrag: null,
    pendingCropFrame: false,
    garmentPlan: null,
    chart: null,
    layout: null,
    activeBrushColor: 0,
    hasManualEdits: false,
    isPainting: false,
    activeKnitRow: 1,
    highlightActiveRow: true,
    completedRows: new Set()
  };

  // -------------------------------------------------------------------------
  // DOM References
  // -------------------------------------------------------------------------
  const dom = {
    startScreen: document.getElementById('startScreen'),
    startLangSelect: document.getElementById('startLangSelect'),
    startDesignBtn: document.getElementById('startDesignBtn'),
    startGuideBtn: document.getElementById('startGuideBtn'),
    resumeSavedBox: document.getElementById('resumeSavedBox'),
    resumeSavedMeta: document.getElementById('resumeSavedMeta'),
    resumeSavedBtn: document.getElementById('resumeSavedBtn'),
    clearSavedBtn: document.getElementById('clearSavedBtn'),
    loadProjectStartBtn: document.getElementById('loadProjectStartBtn'),
    projectFileInput: document.getElementById('projectFileInput'),
    startCopyrightNotice: document.getElementById('startCopyrightNotice'),

    guideView: document.getElementById('guideView'),
    guideLogoHomeBtn: document.getElementById('guideLogoHomeBtn'),
    guideLangSelect: document.getElementById('guideLangSelect'),
    guideBackBtn: document.getElementById('guideBackBtn'),
    guideToEditorBtn: document.getElementById('guideToEditorBtn'),
    guideSectionsContainer: document.getElementById('guideSectionsContainer'),
    guideCopyrightNotice: document.getElementById('guideCopyrightNotice'),

    appView: document.getElementById('appView'),
    backToStartBtn: document.getElementById('backToStartBtn'),
    headerGuideBtn: document.getElementById('headerGuideBtn'),

    stepTabs: [
      document.getElementById('stepTab1'),
      document.getElementById('stepTab2'),
      document.getElementById('stepTab3')
    ],
    stepPanels: [
      document.getElementById('stepPanel1'),
      document.getElementById('stepPanel2'),
      document.getElementById('stepPanel3')
    ],
    toStep2Btn: document.getElementById('toStep2Btn'),
    backToStep1Btn: document.getElementById('backToStep1Btn'),
    toStep3Btn: document.getElementById('toStep3Btn'),
    backToStep2Btn: document.getElementById('backToStep2Btn'),
    garmentSummaryCard: document.getElementById('garmentSummaryCard'),

    langSelect: document.getElementById('langSelect'),
    mipLogoImg: document.getElementById('mipLogoImg'),

    photoInput: document.getElementById('photoInput'),
    dropzone: document.getElementById('dropzone'),
    loadSampleBtn: document.getElementById('loadSampleBtn'),
    photoMeta: document.getElementById('photoMeta'),
    cropWorkspace: document.getElementById('cropWorkspace'),
    sourcePreviewCanvas: document.getElementById('sourcePreviewCanvas'),
    cropAreaInfo: document.getElementById('cropAreaInfo'),
    sourceDimensions: document.getElementById('sourceDimensions'),
    mirrorPhotoBtn: document.getElementById('mirrorPhotoBtn'),
    resetCropBtn: document.getElementById('resetCropBtn'),

    garmentSelect: document.getElementById('garmentSelect'),
    sizeSelect: document.getElementById('sizeSelect'),
    placementSelect: document.getElementById('placementSelect'),
    circumferenceLabel: document.getElementById('circumferenceLabel'),
    heightLabel: document.getElementById('heightLabel'),
    circumferenceInput: document.getElementById('circumferenceInput'),
    heightInput: document.getElementById('heightInput'),
    yarnPresetSelect: document.getElementById('yarnPresetSelect'),
    needleSizeValue: document.getElementById('needleSizeValue'),
    yarnQuickInfo: document.getElementById('yarnQuickInfo'),
    gaugeStitchesInput: document.getElementById('gaugeStitchesInput'),
    gaugeRowsInput: document.getElementById('gaugeRowsInput'),
    syncWidthCheckbox: document.getElementById('syncWidthCheckbox'),

    colorCountSelect: document.getElementById('colorCountSelect'),
    chartWidthInput: document.getElementById('chartWidthInput'),
    repeatCountInput: document.getElementById('repeatCountInput'),
    repeatGapInput: document.getElementById('repeatGapInput'),
    colorModeStatus: document.getElementById('colorModeStatus'),
    toggleGreyscaleBtn: document.getElementById('toggleGreyscaleBtn'),
    customYarnsSection: document.getElementById('customYarnsSection'),
    resetYarnColorsBtn: document.getElementById('resetYarnColorsBtn'),
    yarnColorPickers: document.getElementById('yarnColorPickers'),
    woolPresetsLabel: document.getElementById('woolPresetsLabel'),
    woolPresetsGrid: document.getElementById('woolPresetsGrid'),
    thresholdSlider: document.getElementById('thresholdSlider'),
    thresholdValue: document.getElementById('thresholdValue'),
    contrastSlider: document.getElementById('contrastSlider'),
    contrastValue: document.getElementById('contrastValue'),
    sharpenSlider: document.getElementById('sharpenSlider'),
    sharpenValue: document.getElementById('sharpenValue'),
    localDetailSlider: document.getElementById('localDetailSlider'),
    localDetailValue: document.getElementById('localDetailValue'),
    autoLevelsCheckbox: document.getElementById('autoLevelsCheckbox'),
    despeckleCheckbox: document.getElementById('despeckleCheckbox'),
    invertCheckbox: document.getElementById('invertCheckbox'),
    ditherCheckbox: document.getElementById('ditherCheckbox'),
    trueGaugeCheckbox: document.getElementById('trueGaugeCheckbox'),
    gridLinesCheckbox: document.getElementById('gridLinesCheckbox'),
    showRowGuideCheckbox: document.getElementById('showRowGuideCheckbox'),

    summaryTitle: document.getElementById('summaryTitle'),
    summarySubtitle: document.getElementById('summarySubtitle'),
    gaugeBadge: document.getElementById('gaugeBadge'),
    garmentStatsGrid: document.getElementById('garmentStatsGrid'),
    garmentNotesList: document.getElementById('garmentNotesList'),

    chartMeta: document.getElementById('chartMeta'),
    paintPalette: document.getElementById('paintPalette'),
    paletteButtons: document.getElementById('paletteButtons'),
    resetEditsBtn: document.getElementById('resetEditsBtn'),
    yarnLegend: document.getElementById('yarnLegend'),
    rowTrackerBar: document.getElementById('rowTrackerBar'),
    prevRowBtn: document.getElementById('prevRowBtn'),
    currentRowInput: document.getElementById('currentRowInput'),
    trackerTotalSpan: document.getElementById('trackerTotalSpan'),
    nextRowBtn: document.getElementById('nextRowBtn'),
    toggleRowHighlightBtn: document.getElementById('toggleRowHighlightBtn'),
    saveStatusText: document.getElementById('saveStatusText'),
    saveProgressBtn: document.getElementById('saveProgressBtn'),
    exportProjectBtn: document.getElementById('exportProjectBtn'),
    activeRowReadout: document.getElementById('activeRowReadout'),
    emptyState: document.getElementById('emptyState'),
    chartCanvas: document.getElementById('chartCanvas'),
    printChartImg: document.getElementById('printChartImg'),
    chartTip: document.getElementById('chartTip'),

    rowGuideCard: document.getElementById('rowGuideCard'),
    rowGuideLegend: document.getElementById('rowGuideLegend'),
    rowGuideList: document.getElementById('rowGuideList'),
    downloadTxtBtn: document.getElementById('downloadTxtBtn'),

    footerInfo: document.getElementById('footerInfo'),
    copyrightNotice: document.getElementById('copyrightNotice'),

    exportPngBtn: document.getElementById('exportPngBtn'),
    printBtn: document.getElementById('printBtn')
  };

  function t() {
    return getStrings(state.lang);
  }

  function loadSavedLanguage() {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (SUPPORTED_LANGUAGES.includes(saved)) return saved;
    } catch (_) {
      // Ignore storage restrictions on some file:// contexts
    }
    return 'fi';
  }

  function saveLanguage(lang) {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage restrictions
    }
  }

  // Crisp inline SVG flags (guaranteed to render cleanly on Windows, Linux, macOS & iOS)
  const FLAG_SVGS = {
    fi:
      '<svg viewBox="0 0 18 12" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="18" height="12" fill="#ffffff"/>' +
      '<rect x="5" width="3" height="12" fill="#003580"/>' +
      '<rect y="4.5" width="18" height="3" fill="#003580"/>' +
      '</svg>',
    sv:
      '<svg viewBox="0 0 16 10" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="16" height="10" fill="#006aa7"/>' +
      '<rect x="5" width="2" height="10" fill="#fecc00"/>' +
      '<rect y="4" width="16" height="2" fill="#fecc00"/>' +
      '</svg>',
    en:
      '<svg viewBox="0 0 60 36" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="60" height="36" fill="#012169"/>' +
      '<path d="M0 0 L60 36 M60 0 L0 36" stroke="#ffffff" stroke-width="6"/>' +
      '<path d="M0 0 L60 36 M60 0 L0 36" stroke="#c8102e" stroke-width="2.4"/>' +
      '<path d="M30 0 V36 M0 18 H60" stroke="#ffffff" stroke-width="10"/>' +
      '<path d="M30 0 V36 M0 18 H60" stroke="#c8102e" stroke-width="6"/>' +
      '</svg>'
  };

  function updateLanguageFlags(lang) {
    const svg = FLAG_SVGS[lang] || FLAG_SVGS.fi;
    document.querySelectorAll('[data-lang-flag]').forEach((el) => {
      el.innerHTML = svg;
    });
  }

  // -------------------------------------------------------------------------
  // Localization Application
  // -------------------------------------------------------------------------
  function applyLanguage(lang, preserveMeasurements) {
    state.lang = SUPPORTED_LANGUAGES.includes(lang) ? lang : 'fi';
    saveLanguage(state.lang);

    const strings = t();
    document.documentElement.lang = state.lang;
    document.title = strings.pageTitle;
    dom.langSelect.value = state.lang;
    dom.startLangSelect.value = state.lang;
    dom.guideLangSelect.value = state.lang;
    updateLanguageFlags(state.lang);

    // Update all elements tagged with data-i18n
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (typeof strings[key] === 'string') {
        el.textContent = strings[key];
      }
    });

    // Update HTML snippets (footer, chart tip) & tooltips
    dom.chartTip.innerHTML = strings.chartTipHtml;
    dom.footerInfo.innerHTML = strings.footerInfoHtml;
    dom.copyrightNotice.textContent = strings.copyrightText;
    dom.startCopyrightNotice.textContent = strings.copyrightText;
    dom.guideCopyrightNotice.textContent = strings.copyrightText;
    dom.backToStartBtn.title = strings.backToStartTitle;
    dom.backToStartBtn.setAttribute('aria-label', strings.backToStartTitle);
    dom.guideLogoHomeBtn.title = strings.backToStartTitle;
    dom.guideLogoHomeBtn.setAttribute('aria-label', strings.backToStartTitle);

    renderGuideSections();
    updateColorModeUi();
    refreshResumeBanner();

    // Update garment select options while preserving active value
    const currentGarment = dom.garmentSelect.value || 'beanie';
    Array.from(dom.garmentSelect.options).forEach((opt) => {
      const gText = strings.garments[opt.value];
      if (gText) opt.textContent = gText.name;
    });
    dom.garmentSelect.value = currentGarment;

    // Re-populate size & placement dropdowns in the new language
    populateGarmentDropdowns(currentGarment, {
      keepSelection: Boolean(preserveMeasurements)
    });

    // Photo status label
    if (!state.sourceImage) {
      dom.photoMeta.textContent = strings.noImageLoaded;
    } else if (state.isSampleImage) {
      state.sourceName = strings.sampleName;
      dom.photoMeta.textContent = strings.sampleName;
    } else {
      dom.photoMeta.textContent = state.sourceName;
    }

    updateGarmentPlanAndSummary();

    if (state.sourceImage) {
      drawSourceThumbnail(state.sourceImage);
    }

    if (state.chart) {
      redrawChartCanvas();
    } else {
      dom.chartMeta.textContent = strings.chartMetaEmpty;
    }
  }

  // -------------------------------------------------------------------------
  // Built-in Sample Photo (Nordic cat with rich wool-friendly colors so both
  // photo-colors mode and greyscale mode look crisp out of the box)
  // -------------------------------------------------------------------------
  function createSampleNordicCatCanvas() {
    const canvas = document.createElement('canvas');
    canvas.width = 400;
    canvas.height = 400;
    const ctx = canvas.getContext('2d');

    // Crisp winter sky blue -> soft cream horizon
    const bgGrad = ctx.createLinearGradient(0, 0, 0, 400);
    bgGrad.addColorStop(0, '#c8dceb');
    bgGrad.addColorStop(0.65, '#e8eef2');
    bgGrad.addColorStop(1, '#f4efe6');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 400, 400);

    // Warm snowy hill at bottom
    ctx.fillStyle = '#f6f2e9';
    ctx.beginPath();
    ctx.ellipse(200, 398, 260, 96, 0, Math.PI, Math.PI * 2);
    ctx.fill();

    // Warm golden-ochre crescent moon in upper left
    ctx.fillStyle = '#d4822a';
    ctx.beginPath();
    ctx.arc(92, 84, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d2e2ee';
    ctx.beginPath();
    ctx.arc(106, 76, 28, 0, Math.PI * 2);
    ctx.fill();

    // Golden stars
    ctx.fillStyle = '#c97424';
    [
      [310, 74, 10],
      [345, 130, 7],
      [255, 52, 7]
    ].forEach(([sx, sy, r]) => {
      ctx.beginPath();
      ctx.moveTo(sx, sy - r);
      ctx.lineTo(sx + r * 0.35, sy - r * 0.35);
      ctx.lineTo(sx + r, sy);
      ctx.lineTo(sx + r * 0.35, sy + r * 0.35);
      ctx.lineTo(sx, sy + r);
      ctx.lineTo(sx - r * 0.35, sy + r * 0.35);
      ctx.lineTo(sx - r, sy);
      ctx.lineTo(sx - r * 0.35, sy - r * 0.35);
      ctx.closePath();
      ctx.fill();
    });

    // Sitting cat silhouette in deep Nordic midnight navy
    ctx.fillStyle = '#1e2c3a';

    // Body
    ctx.beginPath();
    ctx.ellipse(195, 278, 72, 92, 0, 0, Math.PI * 2);
    ctx.fill();

    // Head
    ctx.beginPath();
    ctx.arc(195, 152, 54, 0, Math.PI * 2);
    ctx.fill();

    // Left ear
    ctx.beginPath();
    ctx.moveTo(148, 126);
    ctx.lineTo(144, 68);
    ctx.lineTo(186, 108);
    ctx.closePath();
    ctx.fill();

    // Right ear
    ctx.beginPath();
    ctx.moveTo(242, 126);
    ctx.lineTo(246, 68);
    ctx.lineTo(204, 108);
    ctx.closePath();
    ctx.fill();

    // Curled tail
    ctx.strokeStyle = '#1e2c3a';
    ctx.lineWidth = 24;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(250, 336);
    ctx.bezierCurveTo(345, 345, 355, 235, 300, 222);
    ctx.stroke();

    // Warm terracotta knitted scarf around the cat's neck
    ctx.fillStyle = '#c85a28';
    ctx.beginPath();
    ctx.roundRect(142, 194, 106, 26, 12);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(212, 206, 26, 62, 10);
    ctx.fill();

    // Bright golden eyes
    ctx.fillStyle = '#f5d076';
    ctx.beginPath();
    ctx.ellipse(175, 148, 9, 11, 0, 0, Math.PI * 2);
    ctx.ellipse(215, 148, 9, 11, 0, 0, Math.PI * 2);
    ctx.fill();

    return canvas;
  }

  // -------------------------------------------------------------------------
  // Garment UI Synchronization
  // -------------------------------------------------------------------------
  function populateGarmentDropdowns(garmentId, opts) {
    const keepSelection = Boolean(opts && opts.keepSelection);
    const garment = GARMENT_CATALOG[garmentId] || GARMENT_CATALOG.beanie;
    const gStrings = t().garments[garment.id];

    const prevSize = dom.sizeSelect.value;
    const prevPlacement = dom.placementSelect.value;

    dom.circumferenceLabel.textContent = gStrings.circumferenceLabel;
    dom.heightLabel.textContent = gStrings.heightLabel;

    // Sizes
    dom.sizeSelect.innerHTML = '';
    const targetSize =
      keepSelection && garment.sizes[prevSize] ? prevSize : garment.defaultSize;
    Object.keys(garment.sizes).forEach((sizeId) => {
      const opt = document.createElement('option');
      opt.value = sizeId;
      opt.textContent = gStrings.sizes[sizeId] || garment.sizes[sizeId].label;
      if (sizeId === targetSize) opt.selected = true;
      dom.sizeSelect.appendChild(opt);
    });

    // Pattern placement options
    dom.placementSelect.innerHTML = '';
    const targetPlacement =
      keepSelection && garment.placements[prevPlacement]
        ? prevPlacement
        : garment.defaultPlacement;
    Object.keys(garment.placements).forEach((placeId) => {
      const opt = document.createElement('option');
      opt.value = placeId;
      opt.textContent = gStrings.placements[placeId] || garment.placements[placeId].label;
      if (placeId === targetPlacement) opt.selected = true;
      dom.placementSelect.appendChild(opt);
    });

    if (!keepSelection) {
      applySelectedSizeMeasurements();
    }
  }

  function applySelectedSizeMeasurements() {
    const garment = GARMENT_CATALOG[dom.garmentSelect.value];
    if (!garment) return;
    const size = garment.sizes[dom.sizeSelect.value];
    if (!size) return;

    dom.circumferenceInput.value = size.circumferenceCm;
    dom.heightInput.value = size.heightCm;
  }

  function updateGarmentPlanAndSummary() {
    const strings = t();
    const garmentId = dom.garmentSelect.value;
    const sizeId = dom.sizeSelect.value;
    const placementId = dom.placementSelect.value;
    const circumferenceCm = Number(dom.circumferenceInput.value);
    const heightCm = Number(dom.heightInput.value);
    const stitchesPer10cm = Number(dom.gaugeStitchesInput.value);
    const rowsPer10cm = Number(dom.gaugeRowsInput.value);

    const plan = calculateGarmentPlan({
      garmentId,
      placementId,
      circumferenceCm,
      heightCm,
      stitchesPer10cm,
      rowsPer10cm,
      lang: state.lang
    });
    state.garmentPlan = plan;

    if (dom.syncWidthCheckbox.checked) {
      dom.chartWidthInput.value = plan.targetChartStitches;
    }

    const gStrings = strings.garments[plan.garment.id];
    const sizeLabel = gStrings.sizes[sizeId] || sizeId;
    const placeLabel = gStrings.placements[plan.placementId] || plan.placement.label;
    const yarnKey = dom.yarnPresetSelect.value;
    const needleMm = getRecommendedNeedleMm(
      yarnKey,
      stitchesPer10cm,
      state.lang
    );

    dom.needleSizeValue.textContent = needleMm;

    // Show compact yarn reference info (gauge range, meterage & examples) under selector
    const yarnEntry = (strings.yarnCatalogGuide || []).find((item) => item.id === yarnKey);
    if (yarnEntry) {
      const parts = [
        `${yarnEntry.gauge} / 10 cm`,
        yarnEntry.meterage
      ];
      if (yarnEntry.examples) {
        parts.push(`${strings.yarnInfoLabels.examples}: ${yarnEntry.examples}`);
      }
      dom.yarnQuickInfo.textContent = parts.join(' · ');
      dom.yarnQuickInfo.hidden = false;
    } else {
      dom.yarnQuickInfo.textContent = '';
      dom.yarnQuickInfo.hidden = true;
    }

    dom.summaryTitle.textContent = `${gStrings.name} — ${sizeLabel}`;
    dom.summarySubtitle.textContent = `${strings.placementPrefix}: ${placeLabel}`;
    dom.gaugeBadge.textContent = strings.gaugeBadge({
      sts: stitchesPer10cm,
      rows: rowsPer10cm,
      needle: needleMm
    });

    // Render stat boxes safely via DOM APIs (no innerHTML)
    dom.garmentStatsGrid.innerHTML = '';
    plan.stats.forEach((stat) => {
      const box = document.createElement('div');
      box.className = 'stat-box';
      const lbl = document.createElement('span');
      lbl.className = 'stat-label';
      lbl.textContent = stat.label;
      const val = document.createElement('span');
      val.className = 'stat-value';
      val.textContent = stat.value;
      const sub = document.createElement('span');
      sub.className = 'stat-sub';
      sub.textContent = stat.sub;
      box.appendChild(lbl);
      box.appendChild(val);
      box.appendChild(sub);
      dom.garmentStatsGrid.appendChild(box);
    });

    // Render beginner knitting notes
    dom.garmentNotesList.innerHTML = '';
    plan.notes.forEach((note) => {
      const li = document.createElement('li');
      li.textContent = note;
      dom.garmentNotesList.appendChild(li);
    });
  }

  // -------------------------------------------------------------------------
  // Chart Generation & Rendering
  // -------------------------------------------------------------------------
  function isFullCrop(rect) {
    return (
      !rect ||
      (rect.x <= 0.005 && rect.y <= 0.005 && rect.w >= 0.99 && rect.h >= 0.99)
    );
  }

  function clamp01(v) {
    return Math.min(1, Math.max(0, v));
  }

  function drawSourceThumbnail(img) {
    if (!img) return;
    const canvas = dom.sourcePreviewCanvas;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssW = 340;
    const w = img.naturalWidth || img.width;
    const h = img.naturalHeight || img.height;
    const cssH = Math.max(180, Math.min(280, Math.round((h / w) * cssW)));

    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    canvas.style.aspectRatio = `${cssW} / ${cssH}`;

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);

    // Subtle matte backdrop for narrow portrait photos
    ctx.fillStyle = '#f0ece4';
    ctx.fillRect(0, 0, cssW, cssH);

    const scale = Math.min(cssW / w, cssH / h);
    const drawW = w * scale;
    const drawH = h * scale;
    const offsetX = (cssW - drawW) / 2;
    const offsetY = (cssH - drawH) / 2;

    state.previewBox = { offsetX, offsetY, drawW, drawH, canvasW: cssW, canvasH: cssH };

    if (state.mirrorX) {
      ctx.save();
      ctx.translate(offsetX + drawW, offsetY);
      ctx.scale(-1, 1);
      ctx.drawImage(img, 0, 0, drawW, drawH);
      ctx.restore();
    } else {
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    }

    const rect = state.cropRect;
    const hasCustomCrop = !isFullCrop(rect);

    if (hasCustomCrop) {
      const rx = offsetX + rect.x * drawW;
      const ry = offsetY + rect.y * drawH;
      const rw = rect.w * drawW;
      const rh = rect.h * drawH;

      // Dim outside region
      ctx.fillStyle = 'rgba(38, 35, 32, 0.46)';
      ctx.fillRect(offsetX, offsetY, drawW, ry - offsetY);
      ctx.fillRect(offsetX, ry + rh, drawW, offsetY + drawH - (ry + rh));
      ctx.fillRect(offsetX, ry, rx - offsetX, rh);
      ctx.fillRect(rx + rw, ry, offsetX + drawW - (rx + rw), rh);

      // Subtle inner rule-of-thirds guides
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(rx + rw / 3, ry);
      ctx.lineTo(rx + rw / 3, ry + rh);
      ctx.moveTo(rx + (2 * rw) / 3, ry);
      ctx.lineTo(rx + (2 * rw) / 3, ry + rh);
      ctx.moveTo(rx, ry + rh / 3);
      ctx.lineTo(rx + rw, ry + rh / 3);
      ctx.moveTo(rx, ry + (2 * rh) / 3);
      ctx.lineTo(rx + rw, ry + (2 * rh) / 3);
      ctx.stroke();

      // Warm-orange selection frame
      ctx.strokeStyle = '#c86428';
      ctx.lineWidth = 2;
      ctx.strokeRect(rx + 0.5, ry + 0.5, rw - 1, rh - 1);

      // 4 crisp corner handles for easy resizing
      const handleSize = 8;
      const corners = [
        [rx, ry],
        [rx + rw, ry],
        [rx, ry + rh],
        [rx + rw, ry + rh]
      ];
      corners.forEach(([cx, cy]) => {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(cx - handleSize / 2, cy - handleSize / 2, handleSize, handleSize);
        ctx.strokeStyle = '#c86428';
        ctx.lineWidth = 2;
        ctx.strokeRect(cx - handleSize / 2, cy - handleSize / 2, handleSize, handleSize);
      });
    }

    const cropPx = resolveCropRect(w, h, { cropRect: rect });
    const strings = t();
    const areaText = hasCustomCrop
      ? strings.cropInfoArea({
          w: Math.round(cropPx.sw),
          h: Math.round(cropPx.sh)
        })
      : strings.cropInfoFull;

    dom.sourceDimensions.textContent = `${w} × ${h} px`;
    dom.cropAreaInfo.textContent = areaText;
    dom.resetCropBtn.disabled = !hasCustomCrop;
    dom.mirrorPhotoBtn.setAttribute('aria-pressed', String(state.mirrorX));
    dom.cropWorkspace.hidden = false;
  }

  function resetCropSelection() {
    state.cropRect = { x: 0, y: 0, w: 1, h: 1 };
    state.cropDrag = null;
  }

  /**
   * Converts a pointer event on `#sourcePreviewCanvas` to normalized (0..1)
   * coordinates inside the drawn photo area.
   */
  function pointerToImageNorm(event) {
    const box = state.previewBox;
    if (!box) return null;
    const bounds = dom.sourcePreviewCanvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return null;

    const scaleX = box.canvasW / bounds.width;
    const scaleY = box.canvasH / bounds.height;
    const cx = (event.clientX - bounds.left) * scaleX;
    const cy = (event.clientY - bounds.top) * scaleY;

    return {
      x: clamp01((cx - box.offsetX) / box.drawW),
      y: clamp01((cy - box.offsetY) / box.drawH),
      insideImage:
        cx >= box.offsetX - 12 &&
        cx <= box.offsetX + box.drawW + 12 &&
        cy >= box.offsetY - 12 &&
        cy <= box.offsetY + box.drawH + 12
    };
  }

  /**
   * Determines whether pointer is over a corner handle, inside the active
   * selection box (move), or outside (draw a fresh selection rectangle).
   */
  function hitTestCrop(normX, normY) {
    const rect = state.cropRect;
    const box = state.previewBox;
    if (!box || isFullCrop(rect)) return 'draw';

    const tolX = 12 / box.drawW;
    const tolY = 12 / box.drawH;

    const nearLeft = Math.abs(normX - rect.x) <= tolX;
    const nearRight = Math.abs(normX - (rect.x + rect.w)) <= tolX;
    const nearTop = Math.abs(normY - rect.y) <= tolY;
    const nearBottom = Math.abs(normY - (rect.y + rect.h)) <= tolY;

    if (nearLeft && nearTop) return 'nw';
    if (nearRight && nearTop) return 'ne';
    if (nearLeft && nearBottom) return 'sw';
    if (nearRight && nearBottom) return 'se';

    if (
      normX >= rect.x &&
      normX <= rect.x + rect.w &&
      normY >= rect.y &&
      normY <= rect.y + rect.h
    ) {
      return 'move';
    }
    return 'draw';
  }

  function updateCropCursor(mode) {
    const cursorMap = {
      nw: 'nwse-resize',
      se: 'nwse-resize',
      ne: 'nesw-resize',
      sw: 'nesw-resize',
      move: 'move',
      draw: 'crosshair'
    };
    dom.sourcePreviewCanvas.style.cursor = cursorMap[mode] || 'crosshair';
  }

  function scheduleCropRebuild() {
    if (state.pendingCropFrame) return;
    state.pendingCropFrame = true;
    window.requestAnimationFrame(() => {
      state.pendingCropFrame = false;
      rebuildChartFromSource();
    });
  }

  function getLocalizedPaletteNames(colorCount) {
    const strings = t();
    if (state.colorMode === 'photo' && strings.photoPalette) {
      return strings.photoPalette[colorCount] || strings.photoPalette[2];
    }
    return strings.palette[colorCount] || strings.palette[2];
  }

  function updateColorModeUi() {
    const strings = t();
    const isGrey = state.colorMode === 'greyscale';
    dom.colorModeStatus.textContent = isGrey
      ? strings.colorModeGreyscale
      : strings.colorModePhoto;
    dom.toggleGreyscaleBtn.textContent = isGrey
      ? strings.switchToPhotoColorsBtn
      : strings.switchToGreyscaleBtn;
  }

  function applyCustomYarnColor(slotIndex, hex, opts) {
    if (!state.chart || slotIndex < 0 || slotIndex >= state.chart.palette.length) return;
    const rgb = hexToRgb(hex);
    const lum = 0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2];
    state.chart.palette[slotIndex] = {
      ...state.chart.palette[slotIndex],
      hex,
      rgb,
      textHex: lum < 138 ? '#f5f1e8' : '#23211f'
    };
    state.customHexColors = state.chart.palette.map((s) => s.hex);
    dom.resetYarnColorsBtn.disabled = false;
    redrawChartCanvas({ skipPickers: Boolean(opts && opts.skipPickers) });
    saveProjectToStorage(true);
  }

  function renderYarnColorPickers() {
    if (!state.chart) {
      dom.customYarnsSection.hidden = true;
      return;
    }

    const strings = t();
    const { palette, colorCount } = state.chart;
    const codes = getLocalizedPaletteCodes(colorCount);
    const names = getLocalizedPaletteNames(colorCount);

    if (state.selectedYarnSlot >= palette.length) {
      state.selectedYarnSlot = 0;
    }

    dom.yarnColorPickers.innerHTML = '';
    palette.forEach((swatch, idx) => {
      const row = document.createElement('div');
      row.className = `yarn-picker-chip${idx === state.selectedYarnSlot ? ' is-selected' : ''}`;
      row.addEventListener('click', () => {
        if (state.selectedYarnSlot !== idx) {
          state.selectedYarnSlot = idx;
          renderYarnColorPickers();
        }
      });

      const left = document.createElement('div');
      left.className = 'yarn-chip-left';

      const input = document.createElement('input');
      input.type = 'color';
      input.value = swatch.hex;
      input.title = `${codes[idx]} — ${names[idx] || swatch.name}`;
      input.setAttribute('aria-label', `${codes[idx]} ${names[idx] || ''}`);
      input.addEventListener('click', (e) => {
        e.stopPropagation();
        if (state.selectedYarnSlot !== idx) {
          state.selectedYarnSlot = idx;
        }
      });
      input.addEventListener('input', () => {
        state.selectedYarnSlot = idx;
        hexEl.textContent = input.value;
        applyCustomYarnColor(idx, input.value, { skipPickers: true });
      });

      const labelWrap = document.createElement('span');
      labelWrap.className = 'yarn-chip-label';
      const titleEl = document.createElement('strong');
      titleEl.textContent = `${codes[idx]} · ${names[idx] || swatch.name}`;
      const hexEl = document.createElement('span');
      hexEl.className = 'yarn-chip-hex';
      hexEl.textContent = swatch.hex;
      labelWrap.appendChild(titleEl);
      labelWrap.appendChild(hexEl);

      left.appendChild(input);
      left.appendChild(labelWrap);
      row.appendChild(left);
      dom.yarnColorPickers.appendChild(row);
    });

    // Quick Nordic wool yarn presets for the currently selected yarn slot
    const activeCode = codes[state.selectedYarnSlot] || codes[0];
    if (typeof strings.woolPresetsLabel === 'function') {
      dom.woolPresetsLabel.textContent = strings.woolPresetsLabel({ code: activeCode });
    }

    dom.woolPresetsGrid.innerHTML = '';
    (strings.woolPresets || []).forEach((preset) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'wool-preset-btn';
      btn.style.backgroundColor = preset.hex;
      btn.title = `${activeCode} → ${preset.name}`;
      btn.setAttribute('aria-label', `${activeCode} ${preset.name}`);
      btn.addEventListener('click', () => {
        applyCustomYarnColor(state.selectedYarnSlot, preset.hex);
      });
      dom.woolPresetsGrid.appendChild(btn);
    });

    dom.resetYarnColorsBtn.disabled = !state.customHexColors;
    dom.customYarnsSection.hidden = false;
  }

  function getLocalizedPaletteCodes(colorCount) {
    const strings = t();
    return strings.paletteCodes[colorCount] || strings.paletteCodes[2];
  }

  function renderRowByRowGuide() {
    const enabled = Boolean(state.chart && dom.showRowGuideCheckbox.checked);
    dom.rowGuideCard.classList.toggle('print-row-guide-enabled', enabled);

    if (!enabled) {
      dom.rowGuideCard.hidden = true;
      return;
    }

    const strings = t();
    const { palette, colorCount } = state.chart;
    const names = getLocalizedPaletteNames(colorCount);
    const codes = getLocalizedPaletteCodes(colorCount);
    const rowsData = generateRowInstructions(state.chart);

    // 1. Render abbreviation legend bar
    dom.rowGuideLegend.innerHTML = '';
    const prefix = document.createElement('strong');
    prefix.textContent = strings.yarnsLegendPrefix;
    dom.rowGuideLegend.appendChild(prefix);

    palette.forEach((swatch, idx) => {
      const chip = document.createElement('span');
      chip.className = 'code-chip';

      const swatchEl = document.createElement('span');
      swatchEl.className = 'legend-swatch';
      swatchEl.style.backgroundColor = isValidHexColor(swatch.hex) ? swatch.hex : '#262422';

      const codeEl = document.createElement('strong');
      codeEl.textContent = codes[idx];

      chip.appendChild(swatchEl);
      chip.appendChild(codeEl);
      chip.appendChild(document.createTextNode(` = ${names[idx]}`));
      dom.rowGuideLegend.appendChild(chip);
    });

    // 2. Render row-by-row list (Round 1 at bottom -> Round N at top, right-to-left)
    const frag = document.createDocumentFragment();
    rowsData.forEach((entry) => {
      const isCurrent = entry.knitRow === state.activeKnitRow;
      const isDone = state.completedRows.has(entry.knitRow);
      const li = document.createElement('li');
      li.className =
        'row-guide-item' +
        (entry.knitRow % 5 === 0 ? ' is-fifth-row' : '') +
        (isCurrent ? ' is-active-row' : '');

      const label = document.createElement('label');
      label.className = 'row-check-label';

      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.className = 'row-done-checkbox';
      cb.checked = isDone;
      cb.setAttribute('aria-label', `${strings.roundPrefix} ${entry.knitRow}`);
      cb.addEventListener('change', () => {
        if (cb.checked) {
          state.completedRows.add(entry.knitRow);
          if (entry.knitRow === state.activeKnitRow && state.activeKnitRow < state.chart.rows) {
            state.activeKnitRow = entry.knitRow + 1;
          }
        } else {
          state.completedRows.delete(entry.knitRow);
          if (entry.knitRow < state.activeKnitRow) {
            state.activeKnitRow = entry.knitRow;
          }
        }
        redrawChartCanvas({ skipPickers: true });
        saveProjectToStorage(true);
      });

      const printBox = document.createElement('span');
      printBox.className = 'print-checkbox';
      printBox.setAttribute('aria-hidden', 'true');
      printBox.textContent = '☐';

      const rowNum = document.createElement('span');
      rowNum.className = 'row-num';
      rowNum.textContent = `${strings.roundPrefix} ${entry.knitRow}`;

      const yarnsBadge = document.createElement('span');
      yarnsBadge.className = 'row-yarns';
      yarnsBadge.textContent = `[${entry.usedColors.map((c) => codes[c]).join(', ')}]`;

      const seq = document.createElement('span');
      seq.className = 'row-sequence';
      seq.textContent = entry.runs
        .map((run) => `${run.count} ${codes[run.colorIndex]}`)
        .join(', ');

      label.appendChild(cb);
      label.appendChild(printBox);
      label.appendChild(rowNum);
      label.appendChild(yarnsBadge);
      label.appendChild(seq);
      li.appendChild(label);
      frag.appendChild(li);
    });

    dom.rowGuideList.innerHTML = '';
    dom.rowGuideList.appendChild(frag);
    // Visible on screen on Step 3 (always included in @media print via .print-row-guide-enabled)
    dom.rowGuideCard.hidden = state.activeStep !== 3;
  }

  // -------------------------------------------------------------------------
  // Row Tracker & Project Persistence (localStorage + .json file)
  // -------------------------------------------------------------------------
  function renderRowTrackerBar() {
    if (!state.chart) {
      dom.rowTrackerBar.hidden = true;
      return;
    }

    const strings = t();
    const maxRow = state.chart.rows;
    state.activeKnitRow = Math.min(maxRow, Math.max(1, Number(state.activeKnitRow) || 1));

    dom.currentRowInput.max = String(maxRow);
    dom.currentRowInput.value = String(state.activeKnitRow);
    dom.trackerTotalSpan.textContent = `/ ${maxRow}`;
    dom.prevRowBtn.disabled = state.activeKnitRow <= 1;
    dom.nextRowBtn.disabled = state.activeKnitRow >= maxRow;
    dom.toggleRowHighlightBtn.setAttribute('aria-pressed', String(state.highlightActiveRow));

    // Show the active round's yarn sequence right inside the tracker bar
    const rowsData = generateRowInstructions(state.chart);
    const activeEntry = rowsData[state.activeKnitRow - 1];
    if (activeEntry) {
      const codes = getLocalizedPaletteCodes(state.chart.colorCount);
      const used = `[${activeEntry.usedColors.map((c) => codes[c]).join(', ')}]`;
      const seq = activeEntry.runs.map((r) => `${r.count} ${codes[r.colorIndex]}`).join(', ');
      dom.activeRowReadout.textContent = `${strings.roundPrefix} ${activeEntry.knitRow} ${used}: ${seq}`;
      dom.activeRowReadout.hidden = false;
    } else {
      dom.activeRowReadout.hidden = true;
    }

    dom.rowTrackerBar.hidden = false;
  }

  function buildProjectSnapshot() {
    if (!state.chart) return null;
    return {
      version: 1,
      savedAt: new Date().toISOString(),
      sourceName: state.sourceName,
      activeStep: state.activeStep,
      activeKnitRow: state.activeKnitRow,
      highlightActiveRow: state.highlightActiveRow,
      completedRows: Array.from(state.completedRows),
      colorMode: state.colorMode,
      customHexColors: state.customHexColors,
      garment: {
        garmentId: dom.garmentSelect.value,
        sizeId: dom.sizeSelect.value,
        placementId: dom.placementSelect.value,
        circumferenceCm: Number(dom.circumferenceInput.value),
        heightCm: Number(dom.heightInput.value),
        yarnPreset: dom.yarnPresetSelect.value,
        stitchesPer10cm: Number(dom.gaugeStitchesInput.value),
        rowsPer10cm: Number(dom.gaugeRowsInput.value),
        syncWidth: dom.syncWidthCheckbox.checked
      },
      chartOptions: {
        chartWidth: Number(dom.chartWidthInput.value),
        repeatCount: Number(dom.repeatCountInput.value),
        repeatGap: Number(dom.repeatGapInput.value),
        trueGauge: dom.trueGaugeCheckbox.checked,
        gridLines: dom.gridLinesCheckbox.checked,
        showRowGuide: dom.showRowGuideCheckbox.checked
      },
      chart: state.chart
    };
  }

  const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;
  const MAX_PROJECT_FILE_BYTES = 2 * 1024 * 1024; // 2 MB cap for imported .json files

  function isValidHexColor(value) {
    return typeof value === 'string' && HEX_COLOR_RE.test(value);
  }

  /**
   * Strictly validates and sanitizes a saved/imported project JSON payload
   * so crafted files cannot inject invalid styles, huge grids, or bad state.
   */
  function sanitizeProjectData(raw) {
    if (!raw || typeof raw !== 'object' || !raw.chart || typeof raw.chart !== 'object') {
      return null;
    }

    const rawChart = raw.chart;
    if (!Array.isArray(rawChart.grid) || rawChart.grid.length < 5 || rawChart.grid.length > 320) {
      return null;
    }

    const rows = rawChart.grid.length;
    const firstRow = rawChart.grid[0];
    if (!Array.isArray(firstRow) || firstRow.length < 5 || firstRow.length > 240) {
      return null;
    }
    const cols = firstRow.length;
    const colorCount = Math.min(4, Math.max(2, Math.round(Number(rawChart.colorCount) || 2)));

    // Rebuild a clean 2D integer grid
    const cleanGrid = new Array(rows);
    for (let y = 0; y < rows; y++) {
      const srcRow = rawChart.grid[y];
      if (!Array.isArray(srcRow) || srcRow.length !== cols) return null;
      const outRow = new Array(cols);
      for (let x = 0; x < cols; x++) {
        const val = Math.round(Number(srcRow[x]));
        outRow[x] = Number.isFinite(val) ? Math.min(colorCount - 1, Math.max(0, val)) : 0;
      }
      cleanGrid[y] = outRow;
    }

    // Rebuild safe palette entries using strict #RRGGBB hex validation
    const fallbackPalette = getPalette(colorCount);
    const rawPalette = Array.isArray(rawChart.palette) ? rawChart.palette : [];
    const cleanPalette = fallbackPalette.map((fb, idx) => {
      const candidate = rawPalette[idx];
      const safeHex = candidate && isValidHexColor(candidate.hex) ? candidate.hex : fb.hex;
      const rgb = hexToRgb(safeHex);
      const lum = 0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2];
      return {
        id: idx,
        name: fb.name,
        hex: safeHex,
        rgb,
        symbol: fb.symbol,
        textHex: lum < 138 ? '#f5f1e8' : '#23211f'
      };
    });

    const g = raw.garment && typeof raw.garment === 'object' ? raw.garment : {};
    const safeGarmentId = GARMENT_CATALOG[g.garmentId] ? g.garmentId : 'beanie';
    const safeYarnPreset =
      g.yarnPreset === 'custom' || YARN_PRESETS[g.yarnPreset] ? g.yarnPreset : 'medium';
    const stsGauge = Math.min(60, Math.max(3, Math.round(Number(g.stitchesPer10cm) || 18)));
    const rowsGauge = Math.min(80, Math.max(3, Math.round(Number(g.rowsPer10cm) || 26)));

    const cleanCustomHex =
      Array.isArray(raw.customHexColors) &&
      raw.customHexColors.length === colorCount &&
      raw.customHexColors.every(isValidHexColor)
        ? raw.customHexColors.slice()
        : null;

    const safeCompleted = Array.isArray(raw.completedRows)
      ? raw.completedRows
          .map((n) => Math.round(Number(n)))
          .filter((n) => Number.isFinite(n) && n >= 1 && n <= rows)
      : [];

    const safeName =
      typeof raw.sourceName === 'string'
        ? raw.sourceName.replace(/[\x00-\x1f\x7f]/g, '').slice(0, 120)
        : '';

    const co = raw.chartOptions && typeof raw.chartOptions === 'object' ? raw.chartOptions : {};
    const safeChain =
      rawChart.chain && typeof rawChart.chain === 'object'
        ? {
            totalCols: cols,
            repeatCount: Math.min(12, Math.max(1, Math.round(Number(rawChart.chain.repeatCount) || 1))),
            motifCols: Math.min(cols, Math.max(5, Math.round(Number(rawChart.chain.motifCols) || cols))),
            gap: Math.min(10, Math.max(0, Math.round(Number(rawChart.chain.gap) || 0))),
            remainder: 0
          }
        : { totalCols: cols, repeatCount: 1, motifCols: cols, gap: 0, remainder: 0 };

    return {
      version: 1,
      sourceName: safeName,
      activeStep: Math.min(3, Math.max(1, Math.round(Number(raw.activeStep) || 3))),
      activeKnitRow: Math.min(rows, Math.max(1, Math.round(Number(raw.activeKnitRow) || 1))),
      highlightActiveRow: raw.highlightActiveRow !== false,
      completedRows: safeCompleted,
      colorMode: raw.colorMode === 'greyscale' ? 'greyscale' : 'photo',
      customHexColors: cleanCustomHex,
      garment: {
        garmentId: safeGarmentId,
        sizeId: GARMENT_CATALOG[safeGarmentId].sizes[g.sizeId]
          ? g.sizeId
          : GARMENT_CATALOG[safeGarmentId].defaultSize,
        placementId: GARMENT_CATALOG[safeGarmentId].placements[g.placementId]
          ? g.placementId
          : GARMENT_CATALOG[safeGarmentId].defaultPlacement,
        circumferenceCm: Math.min(160, Math.max(12, Number(g.circumferenceCm) || 57)),
        heightCm: Math.min(90, Math.max(8, Number(g.heightCm) || 22)),
        yarnPreset: safeYarnPreset,
        stitchesPer10cm: stsGauge,
        rowsPer10cm: rowsGauge,
        syncWidth: Boolean(g.syncWidth)
      },
      chartOptions: {
        chartWidth: cols,
        repeatCount: Math.min(12, Math.max(1, Math.round(Number(co.repeatCount) || safeChain.repeatCount))),
        repeatGap: Math.min(10, Math.max(0, Math.round(Number(co.repeatGap) || safeChain.gap))),
        trueGauge: co.trueGauge !== false,
        gridLines: co.gridLines !== false,
        showRowGuide: co.showRowGuide !== false
      },
      chart: {
        grid: cleanGrid,
        cols,
        rows,
        colorCount,
        colorMode: raw.colorMode === 'greyscale' ? 'greyscale' : 'photo',
        palette: cleanPalette,
        counts: countColors(cleanGrid, colorCount),
        widthCm: (cols / stsGauge) * 10,
        heightCm: (rows / rowsGauge) * 10,
        stitchAspectRatio: stsGauge / rowsGauge,
        chain: safeChain
      }
    };
  }

  function loadProjectFromStorage() {
    try {
      const raw = window.localStorage.getItem(PROJECT_STORAGE_KEY);
      if (!raw) return null;
      return sanitizeProjectData(JSON.parse(raw));
    } catch (_) {
      // Ignore storage or JSON errors
    }
    return null;
  }

  function saveProjectToStorage(isAuto) {
    const snapshot = buildProjectSnapshot();
    if (!snapshot) return false;
    try {
      window.localStorage.setItem(PROJECT_STORAGE_KEY, JSON.stringify(snapshot));
      const strings = t();
      dom.saveStatusText.textContent = isAuto
        ? strings.autoSavedText({ row: state.activeKnitRow })
        : strings.savedStatusText({ row: state.activeKnitRow });
      refreshResumeBanner();
      return true;
    } catch (_) {
      return false;
    }
  }

  function clearSavedProject() {
    try {
      window.localStorage.removeItem(PROJECT_STORAGE_KEY);
    } catch (_) {
      // Ignore storage errors
    }
    refreshResumeBanner();
  }

  function refreshResumeBanner() {
    const saved = loadProjectFromStorage();
    if (!saved || !saved.chart) {
      dom.resumeSavedBox.hidden = true;
      return;
    }
    const strings = t();
    const garmentId = saved.garment?.garmentId || 'beanie';
    const gName = strings.garments[garmentId]?.name || garmentId;
    const row = Math.min(saved.chart.rows, Math.max(1, Number(saved.activeKnitRow) || 1));

    dom.resumeSavedMeta.textContent = strings.resumeMeta({
      garment: gName,
      cols: saved.chart.cols,
      rows: saved.chart.rows,
      row
    });
    dom.resumeSavedBtn.textContent = strings.resumeFromRowBtn({ row });
    dom.resumeSavedBox.hidden = false;
  }

  function restoreProjectData(rawSaved) {
    const saved = sanitizeProjectData(rawSaved);
    if (!saved) return false;

    const g = saved.garment || {};
    if (g.garmentId && GARMENT_CATALOG[g.garmentId]) {
      dom.garmentSelect.value = g.garmentId;
      populateGarmentDropdowns(g.garmentId, { keepSelection: false });
      if (g.sizeId && GARMENT_CATALOG[g.garmentId].sizes[g.sizeId]) {
        dom.sizeSelect.value = g.sizeId;
      }
      if (g.placementId && GARMENT_CATALOG[g.garmentId].placements[g.placementId]) {
        dom.placementSelect.value = g.placementId;
      }
    }
    if (g.circumferenceCm) dom.circumferenceInput.value = g.circumferenceCm;
    if (g.heightCm) dom.heightInput.value = g.heightCm;
    if (g.yarnPreset) dom.yarnPresetSelect.value = g.yarnPreset;
    if (g.stitchesPer10cm) dom.gaugeStitchesInput.value = g.stitchesPer10cm;
    if (g.rowsPer10cm) dom.gaugeRowsInput.value = g.rowsPer10cm;
    if (typeof g.syncWidth === 'boolean') dom.syncWidthCheckbox.checked = g.syncWidth;

    const co = saved.chartOptions || {};
    if (co.chartWidth) dom.chartWidthInput.value = co.chartWidth;
    if (co.repeatCount) {
      dom.repeatCountInput.value = co.repeatCount;
      dom.repeatGapInput.disabled = co.repeatCount <= 1;
    }
    if (typeof co.repeatGap === 'number') dom.repeatGapInput.value = co.repeatGap;
    if (typeof co.trueGauge === 'boolean') dom.trueGaugeCheckbox.checked = co.trueGauge;
    if (typeof co.gridLines === 'boolean') dom.gridLinesCheckbox.checked = co.gridLines;
    if (typeof co.showRowGuide === 'boolean') dom.showRowGuideCheckbox.checked = co.showRowGuide;

    state.sourceName = saved.sourceName || '';
    state.isSampleImage = false;
    state.colorMode = saved.colorMode === 'greyscale' ? 'greyscale' : 'photo';
    state.customHexColors = Array.isArray(saved.customHexColors) ? saved.customHexColors : null;
    state.chart = saved.chart;
    dom.colorCountSelect.value = String(saved.chart.colorCount || 2);
    state.activeKnitRow = Math.min(
      saved.chart.rows,
      Math.max(1, Number(saved.activeKnitRow) || 1)
    );
    state.highlightActiveRow = saved.highlightActiveRow !== false;
    state.completedRows = new Set(
      Array.isArray(saved.completedRows) ? saved.completedRows : []
    );
    state.hasManualEdits = false;

    updateGarmentPlanAndSummary();
    updateColorModeUi();
    // Open directly on Step 3 so both the highlighted chart and row-by-row yarn guide are ready
    showEditorView(3);
    redrawChartCanvas();
    saveProjectToStorage(true);
    return true;
  }

  function handleExportProjectJson() {
    const snapshot = buildProjectSnapshot();
    if (!snapshot) return;

    const garmentId = snapshot.garment?.garmentId || 'kaavio';
    const blob = new Blob([JSON.stringify(snapshot, null, 2)], {
      type: 'application/json;charset=utf-8'
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = `mip-kaavaeditori-projekti-${garmentId}-krs${snapshot.activeKnitRow}.json`;
    link.href = url;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function handleImportProjectFile(file) {
    if (!file || file.size > MAX_PROJECT_FILE_BYTES) {
      window.alert(t().invalidProjectFile);
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        const ok = restoreProjectData(parsed);
        if (!ok) {
          window.alert(t().invalidProjectFile);
        }
      } catch (_) {
        window.alert(t().invalidProjectFile);
      }
    };
    reader.readAsText(file);
  }

  function handleDownloadTxtGuide() {
    if (!state.chart || !state.garmentPlan) return;

    const strings = t();
    const plan = state.garmentPlan;
    const gStrings = strings.garments[plan.garment.id];
    const sizeLabel = gStrings.sizes[dom.sizeSelect.value] || dom.sizeSelect.value;
    const names = getLocalizedPaletteNames(state.chart.colorCount);
    const codes = getLocalizedPaletteCodes(state.chart.colorCount);
    const rowsData = generateRowInstructions(state.chart);

    const yarnKey = dom.yarnPresetSelect.value;
    const yarnEntry = (strings.yarnCatalogGuide || []).find((item) => item.id === yarnKey);
    const needleMm = getRecommendedNeedleMm(
      yarnKey,
      Number(dom.gaugeStitchesInput.value),
      state.lang
    );

    const lines = [
      strings.txtGuideHeader,
      '====================================================================',
      `${gStrings.name} (${sizeLabel})`,
      strings.exportSubtitle({
        cols: state.chart.cols,
        rows: state.chart.rows,
        widthCm: state.chart.widthCm.toFixed(1),
        heightCm: state.chart.heightCm.toFixed(1),
        castOn: plan.castOnStitches,
        sts: dom.gaugeStitchesInput.value,
        rowsGauge: dom.gaugeRowsInput.value,
        yarnName: yarnEntry ? yarnEntry.title : '',
        needle: needleMm
      }),
      '',
      `${strings.yarnsLegendPrefix} ${codes.map((code, i) => `${code} = ${names[i]}`).join(' | ')}`,
      strings.exportFooter,
      '--------------------------------------------------------------------'
    ];

    rowsData.forEach((entry) => {
      const used = `[${entry.usedColors.map((c) => codes[c]).join(', ')}]`;
      const seq = entry.runs.map((r) => `${r.count} ${codes[r.colorIndex]}`).join(', ');
      const rowLabel = `${strings.roundPrefix} ${String(entry.knitRow).padStart(3, ' ')}`;
      lines.push(`[ ] ${rowLabel} ${used.padEnd(14, ' ')} ${seq}`);
      if (entry.knitRow % 5 === 0 && entry.knitRow !== state.chart.rows) {
        lines.push('');
      }
    });

    lines.push('--------------------------------------------------------------------');
    lines.push(strings.copyrightText);

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = `mip-kaavaeditori-ohje-${plan.garment.id}-${state.chart.cols}x${state.chart.rows}.txt`;
    link.href = url;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function renderBrushPalette() {
    if (!state.chart) return;
    const { palette, colorCount } = state.chart;
    const strings = t();
    const names = getLocalizedPaletteNames(colorCount);

    if (state.activeBrushColor >= palette.length) {
      state.activeBrushColor = 0;
    }

    dom.paletteButtons.innerHTML = '';
    palette.forEach((swatch, idx) => {
      const name = names[idx] || swatch.name;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `swatch-btn${idx === state.activeBrushColor ? ' is-active' : ''}`;
      btn.style.backgroundColor = swatch.hex;
      btn.title = `${strings.paintWithPrefix} ${name}`;
      btn.setAttribute('aria-label', `${strings.paintWithPrefix} ${name}`);
      btn.addEventListener('click', () => {
        state.activeBrushColor = idx;
        renderBrushPalette();
      });
      dom.paletteButtons.appendChild(btn);
    });

    dom.paintPalette.hidden = false;
  }

  function renderYarnLegend() {
    if (!state.chart) return;
    const { palette, counts, cols, rows, colorCount } = state.chart;
    const strings = t();
    const names = getLocalizedPaletteNames(colorCount);
    const total = cols * rows;

    dom.yarnLegend.innerHTML = '';
    palette.forEach((swatch, idx) => {
      const count = counts[idx] || 0;
      const pct = total ? Math.round((count / total) * 100) : 0;
      const name = names[idx] || swatch.name;

      const item = document.createElement('span');
      item.className = 'legend-item';
      const symbolText = colorCount > 2 && swatch.symbol ? ` [${swatch.symbol}]` : '';

      const swatchEl = document.createElement('span');
      swatchEl.className = 'legend-swatch';
      swatchEl.style.backgroundColor = isValidHexColor(swatch.hex) ? swatch.hex : '#262422';

      const strongEl = document.createElement('strong');
      strongEl.textContent = `${name}${symbolText}:`;

      item.appendChild(swatchEl);
      item.appendChild(strongEl);
      item.appendChild(document.createTextNode(` ${count} ${strings.stsUnit} (${pct}%)`));
      dom.yarnLegend.appendChild(item);
    });

    dom.yarnLegend.hidden = false;
  }

  function redrawChartCanvas(opts) {
    if (!state.chart) return;
    const strings = t();

    const maxRow = state.chart.rows;
    state.activeKnitRow = Math.min(maxRow, Math.max(1, Number(state.activeKnitRow) || 1));

    state.layout = renderChart(dom.chartCanvas, state.chart, {
      showGrid: dom.gridLinesCheckbox.checked,
      trueGauge: dom.trueGaugeCheckbox.checked,
      activeKnitRow: state.highlightActiveRow ? state.activeKnitRow : 0
    });

    dom.emptyState.hidden = true;
    dom.chartCanvas.hidden = false;
    dom.chartTip.hidden = false;
    dom.exportPngBtn.disabled = false;
    dom.printBtn.disabled = false;

    // Keep a CLEAN static PNG snapshot (without on-screen row highlight) for printing
    dom.printChartImg.src = createCleanChartDataUrl(state.chart, {
      showGrid: dom.gridLinesCheckbox.checked,
      trueGauge: dom.trueGaugeCheckbox.checked
    });
    dom.printChartImg.alt = strings.knittingChartHeading;
    dom.printChartImg.hidden = false;

    const { cols, rows, widthCm, heightCm, colorCount, chain } = state.chart;
    const plan = state.garmentPlan;
    const chainNote =
      chain && chain.repeatCount > 1
        ? strings.chainSummary({
            repeatCount: chain.repeatCount,
            motifCols: chain.motifCols,
            gap: chain.gap
          })
        : '';
    const fitWarning =
      plan && rows > plan.recommendedMaxRows
        ? strings.fitWarning({ rows, maxRows: plan.recommendedMaxRows })
        : '';
    const coarseHint = cols < 16 && strings.coarseYarnHint ? strings.coarseYarnHint : '';

    dom.chartMeta.textContent =
      strings.chartMetaLine({
        cols,
        rows,
        widthCm: widthCm.toFixed(1),
        heightCm: heightCm.toFixed(1),
        colorCount
      }) +
      chainNote +
      coarseHint +
      fitWarning;

    updateColorModeUi();
    renderYarnLegend();
    renderRowTrackerBar();
    renderBrushPalette();
    if (!opts || !opts.skipPickers) {
      renderYarnColorPickers();
    }
    renderRowByRowGuide();
    dom.resetEditsBtn.hidden = !state.hasManualEdits;
  }

  function rebuildChartFromSource() {
    if (!state.sourceImage) return;

    drawSourceThumbnail(state.sourceImage);

    state.chart = imageToChart(state.sourceImage, {
      chartWidthStitches: Number(dom.chartWidthInput.value),
      repeatCount: Number(dom.repeatCountInput.value),
      repeatGap: Number(dom.repeatGapInput.value),
      stitchesPer10cm: Number(dom.gaugeStitchesInput.value),
      rowsPer10cm: Number(dom.gaugeRowsInput.value),
      colorCount: Number(dom.colorCountSelect.value),
      colorMode: state.colorMode,
      customHexColors: state.customHexColors,
      threshold: Number(dom.thresholdSlider.value),
      contrast: Number(dom.contrastSlider.value),
      sharpen: Number(dom.sharpenSlider.value),
      localDetail: Number(dom.localDetailSlider.value),
      autoLevels: dom.autoLevelsCheckbox.checked,
      despeckle: dom.despeckleCheckbox.checked,
      dither: dom.ditherCheckbox.checked,
      invert: dom.invertCheckbox.checked,
      mirrorX: state.mirrorX,
      cropRect: state.cropRect
    });

    state.hasManualEdits = false;
    redrawChartCanvas();
    saveProjectToStorage(true);
  }

  function setSourceImage(img, name, isSample) {
    state.sourceImage = img;
    state.sourceName = name;
    state.isSampleImage = Boolean(isSample);
    state.customHexColors = null;
    state.mirrorX = false;
    state.activeKnitRow = 1;
    state.completedRows = new Set();
    dom.photoMeta.textContent = name;
    resetCropSelection();
    rebuildChartFromSource();
  }

  // -------------------------------------------------------------------------
  // File Upload & Drag-and-Drop
  // -------------------------------------------------------------------------
  function handleImageFile(file) {
    const strings = t();
    if (!file || !file.type.startsWith('image/')) {
      dom.photoMeta.textContent = strings.invalidFileError;
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => setSourceImage(img, file.name, false);
      img.onerror = () => {
        dom.photoMeta.textContent = t().decodeError;
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  }

  // -------------------------------------------------------------------------
  // Interactive Stitch Touch-up Painting
  // -------------------------------------------------------------------------
  function paintAtPointer(event) {
    if (!state.chart || !state.layout) return;
    const cell = clientPointToCell(
      dom.chartCanvas,
      event.clientX,
      event.clientY,
      state.layout,
      state.chart
    );
    if (!cell) return;

    const current = state.chart.grid[cell.row][cell.col];
    if (current === state.activeBrushColor) return;

    state.chart.grid[cell.row][cell.col] = state.activeBrushColor;
    state.chart.counts = countColors(state.chart.grid, state.chart.colorCount);
    state.hasManualEdits = true;
    redrawChartCanvas();
    saveProjectToStorage(true);
  }

  // -------------------------------------------------------------------------
  // Export PNG
  // -------------------------------------------------------------------------
  function handleExportPng() {
    if (!state.chart || !state.garmentPlan) return;

    const strings = t();
    const plan = state.garmentPlan;
    const gStrings = strings.garments[plan.garment.id];
    const sizeLabel = gStrings.sizes[dom.sizeSelect.value] || dom.sizeSelect.value;
    const sts = dom.gaugeStitchesInput.value;
    const rowsGauge = dom.gaugeRowsInput.value;
    const yarnKey = dom.yarnPresetSelect.value;
    const yarnEntry = (strings.yarnCatalogGuide || []).find((item) => item.id === yarnKey);
    const needleMm = getRecommendedNeedleMm(yarnKey, Number(sts), state.lang);

    const dataUrl = createExportPngDataUrl(
      state.chart,
      {
        title: `${gStrings.name} (${sizeLabel})`,
        subtitle: strings.exportSubtitle({
          cols: state.chart.cols,
          rows: state.chart.rows,
          widthCm: state.chart.widthCm.toFixed(1),
          heightCm: state.chart.heightCm.toFixed(1),
          castOn: plan.castOnStitches,
          sts,
          rowsGauge,
          yarnName: yarnEntry ? yarnEntry.title : '',
          needle: needleMm
        }),
        paletteNames: getLocalizedPaletteNames(state.chart.colorCount),
        stsUnit: strings.stsUnit,
        footerText: strings.exportFooter,
        copyrightText: strings.copyrightText,
        logoImg: dom.mipLogoImg
      },
      {
        showGrid: dom.gridLinesCheckbox.checked,
        trueGauge: dom.trueGaugeCheckbox.checked
      }
    );

    const link = document.createElement('a');
    link.download = `mip-kaavaeditori-${plan.garment.id}-${state.chart.cols}x${state.chart.rows}.png`;
    link.href = dataUrl;
    link.click();
  }

  // -------------------------------------------------------------------------
  // Event Listeners
  // -------------------------------------------------------------------------
  function renderGuideSections() {
    const strings = t();
    const sections = strings.guideSections || [];
    const frag = document.createDocumentFragment();

    sections.forEach((sec) => {
      const card = document.createElement('article');
      card.className = 'card guide-card';

      const heading = document.createElement('h2');
      heading.textContent = sec.title;
      card.appendChild(heading);

      const ul = document.createElement('ul');
      sec.items.forEach((text) => {
        const li = document.createElement('li');
        li.textContent = text;
        ul.appendChild(li);
      });
      card.appendChild(ul);
      frag.appendChild(card);
    });

    // Dedicated Yarn Weights (0–7) reference section inside the User Guide
    const yarnItems = strings.yarnCatalogGuide || [];
    if (yarnItems.length > 0) {
      const labels = strings.yarnInfoLabels;
      const yarnCard = document.createElement('article');
      yarnCard.className = 'card guide-card yarn-guide-card';
      yarnCard.id = 'yarnGuideSection';

      const heading = document.createElement('h2');
      heading.textContent = `6. ${strings.yarnGuideHeading}`;
      yarnCard.appendChild(heading);

      const intro = document.createElement('p');
      intro.className = 'yarn-guide-intro';
      intro.textContent = strings.yarnGuideIntro;
      yarnCard.appendChild(intro);

      const grid = document.createElement('div');
      grid.className = 'yarn-guide-grid';

      yarnItems.forEach((yarn) => {
        const item = document.createElement('div');
        item.className = 'yarn-guide-item';

        const h3 = document.createElement('h3');
        h3.textContent = yarn.title;
        item.appendChild(h3);

        const desc = document.createElement('p');
        desc.className = 'yarn-guide-desc';
        desc.textContent = yarn.description;
        item.appendChild(desc);

        const specs = document.createElement('ul');
        specs.className = 'yarn-guide-specs';
        const rows = [
          [labels.needle, yarn.needle],
          [labels.gauge, yarn.gauge],
          [labels.meterage, yarn.meterage]
        ];
        if (yarn.examples) {
          rows.push([labels.examples, yarn.examples]);
        }
        rows.forEach(([k, v]) => {
          const li = document.createElement('li');
          const strong = document.createElement('strong');
          strong.textContent = `${k}:`;
          li.appendChild(strong);
          li.appendChild(document.createTextNode(` ${v}`));
          specs.appendChild(li);
        });
        item.appendChild(specs);
        grid.appendChild(item);
      });

      yarnCard.appendChild(grid);
      frag.appendChild(yarnCard);
    }

    dom.guideSectionsContainer.innerHTML = '';
    dom.guideSectionsContainer.appendChild(frag);
  }

  function setActiveStep(stepNum) {
    const step = Math.min(3, Math.max(1, Number(stepNum) || 1));
    state.activeStep = step;

    dom.stepTabs.forEach((tab, idx) => {
      const isCurrent = idx + 1 === step;
      tab.classList.toggle('is-active', isCurrent);
      tab.setAttribute('aria-selected', String(isCurrent));
    });

    dom.stepPanels.forEach((panel, idx) => {
      panel.hidden = idx + 1 !== step;
    });

    // Show garment summary card on Step 2 (always included in print via .print-always-show)
    dom.garmentSummaryCard.hidden = step !== 2;

    // Show row-by-row yarn guide on Step 3 when a chart is loaded & enabled
    const rowGuideReady = Boolean(state.chart && dom.showRowGuideCheckbox.checked);
    dom.rowGuideCard.hidden = !(step === 3 && rowGuideReady);

    if (step === 1 && state.sourceImage) {
      drawSourceThumbnail(state.sourceImage);
    }
    window.scrollTo(0, 0);
  }

  function showEditorView(step) {
    state.activeView = 'editor';
    dom.startScreen.hidden = true;
    dom.guideView.hidden = true;
    dom.appView.hidden = false;
    setActiveStep(step || state.activeStep || 1);
  }

  function showStartScreen() {
    state.activeView = 'start';
    dom.appView.hidden = true;
    dom.guideView.hidden = true;
    dom.startScreen.hidden = false;
    window.scrollTo(0, 0);
  }

  function showGuideView(fromView) {
    state.previousView = fromView || state.activeView || 'start';
    state.activeView = 'guide';
    dom.startScreen.hidden = true;
    dom.appView.hidden = true;
    dom.guideView.hidden = false;
    window.scrollTo(0, 0);
  }

  function bindEvents() {
    // Main view navigation
    dom.startDesignBtn.addEventListener('click', () => showEditorView(1));
    dom.startGuideBtn.addEventListener('click', () => showGuideView('start'));
    dom.resumeSavedBtn.addEventListener('click', () => {
      const saved = loadProjectFromStorage();
      if (saved) restoreProjectData(saved);
    });
    dom.clearSavedBtn.addEventListener('click', clearSavedProject);
    dom.loadProjectStartBtn.addEventListener('click', () => {
      dom.projectFileInput.value = '';
      dom.projectFileInput.click();
    });
    dom.projectFileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        handleImportProjectFile(e.target.files[0]);
      }
    });

    // Row progress tracker & manual save / JSON export
    dom.prevRowBtn.addEventListener('click', () => {
      if (!state.chart || state.activeKnitRow <= 1) return;
      state.activeKnitRow--;
      state.completedRows.delete(state.activeKnitRow);
      redrawChartCanvas({ skipPickers: true });
      saveProjectToStorage(true);
    });

    dom.nextRowBtn.addEventListener('click', () => {
      if (!state.chart || state.activeKnitRow >= state.chart.rows) return;
      state.completedRows.add(state.activeKnitRow);
      state.activeKnitRow++;
      redrawChartCanvas({ skipPickers: true });
      saveProjectToStorage(true);
    });

    dom.currentRowInput.addEventListener('change', () => {
      if (!state.chart) return;
      const target = Math.min(
        state.chart.rows,
        Math.max(1, Math.round(Number(dom.currentRowInput.value) || 1))
      );
      state.activeKnitRow = target;
      state.completedRows = new Set();
      for (let r = 1; r < target; r++) {
        state.completedRows.add(r);
      }
      redrawChartCanvas({ skipPickers: true });
      saveProjectToStorage(true);
    });

    dom.toggleRowHighlightBtn.addEventListener('click', () => {
      state.highlightActiveRow = !state.highlightActiveRow;
      redrawChartCanvas({ skipPickers: true });
      saveProjectToStorage(true);
    });

    dom.saveProgressBtn.addEventListener('click', () => {
      saveProjectToStorage(false);
    });

    dom.exportProjectBtn.addEventListener('click', handleExportProjectJson);
    dom.headerGuideBtn.addEventListener('click', () => showGuideView('editor'));
    dom.backToStartBtn.addEventListener('click', showStartScreen);
    dom.guideLogoHomeBtn.addEventListener('click', showStartScreen);
    dom.guideToEditorBtn.addEventListener('click', () => showEditorView(state.sourceImage ? state.activeStep : 1));
    dom.guideBackBtn.addEventListener('click', () => {
      if (state.previousView === 'editor') {
        showEditorView(state.activeStep);
      } else {
        showStartScreen();
      }
    });

    // 3-Step tabs & Prev/Next buttons
    dom.stepTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        setActiveStep(Number(tab.getAttribute('data-step')));
      });
    });
    dom.toStep2Btn.addEventListener('click', () => setActiveStep(2));
    dom.backToStep1Btn.addEventListener('click', () => setActiveStep(1));
    dom.toStep3Btn.addEventListener('click', () => setActiveStep(3));
    dom.backToStep2Btn.addEventListener('click', () => setActiveStep(2));

    // Horizontal photo mirror toggle (also mirrors crop box to stay locked on subject)
    dom.mirrorPhotoBtn.addEventListener('click', () => {
      if (!state.sourceImage) return;
      state.mirrorX = !state.mirrorX;
      if (!isFullCrop(state.cropRect)) {
        state.cropRect = {
          ...state.cropRect,
          x: clamp01(1 - state.cropRect.x - state.cropRect.w)
        };
      }
      rebuildChartFromSource();
    });

    [dom.startLangSelect, dom.langSelect, dom.guideLangSelect].forEach((sel) => {
      sel.addEventListener('change', () => {
        applyLanguage(sel.value, true);
      });
    });

    dom.photoInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        handleImageFile(e.target.files[0]);
      }
    });

    // Drag and drop support
    ['dragenter', 'dragover'].forEach((evt) => {
      dom.dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dom.dropzone.classList.add('is-dragover');
      });
    });
    ['dragleave', 'drop'].forEach((evt) => {
      dom.dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dom.dropzone.classList.remove('is-dragover');
      });
    });
    dom.dropzone.addEventListener('drop', (e) => {
      const file = e.dataTransfer?.files?.[0];
      if (file) handleImageFile(file);
    });

    dom.loadSampleBtn.addEventListener('click', () => {
      const sampleCanvas = createSampleNordicCatCanvas();
      setSourceImage(sampleCanvas, t().sampleName, true);
    });

    // Garment controls
    dom.garmentSelect.addEventListener('change', () => {
      populateGarmentDropdowns(dom.garmentSelect.value, { keepSelection: false });
      updateGarmentPlanAndSummary();
      rebuildChartFromSource();
    });

    dom.sizeSelect.addEventListener('change', () => {
      applySelectedSizeMeasurements();
      updateGarmentPlanAndSummary();
      rebuildChartFromSource();
    });

    dom.placementSelect.addEventListener('change', () => {
      updateGarmentPlanAndSummary();
      rebuildChartFromSource();
    });

    [dom.circumferenceInput, dom.heightInput].forEach((input) => {
      input.addEventListener('input', () => {
        updateGarmentPlanAndSummary();
        rebuildChartFromSource();
      });
    });

    dom.yarnPresetSelect.addEventListener('change', () => {
      const preset = YARN_PRESETS[dom.yarnPresetSelect.value];
      if (preset) {
        dom.gaugeStitchesInput.value = preset.stitchesPer10cm;
        dom.gaugeRowsInput.value = preset.rowsPer10cm;
        updateGarmentPlanAndSummary();
        rebuildChartFromSource();
      }
    });

    [dom.gaugeStitchesInput, dom.gaugeRowsInput].forEach((input) => {
      input.addEventListener('input', () => {
        dom.yarnPresetSelect.value = 'custom';
        updateGarmentPlanAndSummary();
        rebuildChartFromSource();
      });
    });

    dom.syncWidthCheckbox.addEventListener('change', () => {
      updateGarmentPlanAndSummary();
      rebuildChartFromSource();
    });

    // Chart & color controls
    dom.chartWidthInput.addEventListener('input', () => {
      dom.syncWidthCheckbox.checked = false;
      rebuildChartFromSource();
    });

    dom.repeatCountInput.addEventListener('input', () => {
      const count = Math.max(1, Number(dom.repeatCountInput.value) || 1);
      dom.repeatGapInput.disabled = count <= 1;
      rebuildChartFromSource();
    });

    dom.repeatGapInput.addEventListener('input', rebuildChartFromSource);

    dom.colorCountSelect.addEventListener('change', () => {
      state.customHexColors = null;
      rebuildChartFromSource();
    });

    dom.toggleGreyscaleBtn.addEventListener('click', () => {
      state.colorMode = state.colorMode === 'greyscale' ? 'photo' : 'greyscale';
      state.customHexColors = null;
      updateColorModeUi();
      rebuildChartFromSource();
    });

    dom.resetYarnColorsBtn.addEventListener('click', () => {
      state.customHexColors = null;
      rebuildChartFromSource();
    });

    dom.thresholdSlider.addEventListener('input', () => {
      dom.thresholdValue.textContent = dom.thresholdSlider.value;
      rebuildChartFromSource();
    });

    dom.contrastSlider.addEventListener('input', () => {
      dom.contrastValue.textContent = `${dom.contrastSlider.value}%`;
      rebuildChartFromSource();
    });

    dom.sharpenSlider.addEventListener('input', () => {
      dom.sharpenValue.textContent = `${dom.sharpenSlider.value}%`;
      rebuildChartFromSource();
    });

    dom.localDetailSlider.addEventListener('input', () => {
      dom.localDetailValue.textContent = `${dom.localDetailSlider.value}%`;
      rebuildChartFromSource();
    });

    // Interactive freehand crop selection on `#sourcePreviewCanvas`
    dom.sourcePreviewCanvas.addEventListener('pointerdown', (e) => {
      if (!state.sourceImage) return;
      const pt = pointerToImageNorm(e);
      if (!pt || !pt.insideImage) return;

      const mode = hitTestCrop(pt.x, pt.y);
      state.cropDrag = {
        mode,
        startX: pt.x,
        startY: pt.y,
        startRect: { ...state.cropRect },
        moved: false
      };
      dom.sourcePreviewCanvas.setPointerCapture(e.pointerId);
      updateCropCursor(mode);
    });

    dom.sourcePreviewCanvas.addEventListener('pointermove', (e) => {
      if (!state.sourceImage) return;
      const pt = pointerToImageNorm(e);
      if (!pt) return;

      if (!state.cropDrag) {
        updateCropCursor(hitTestCrop(pt.x, pt.y));
        return;
      }

      const drag = state.cropDrag;
      const minSize = 0.06;

      if (drag.mode === 'draw') {
        const x1 = Math.min(drag.startX, pt.x);
        const y1 = Math.min(drag.startY, pt.y);
        const x2 = Math.max(drag.startX, pt.x);
        const y2 = Math.max(drag.startY, pt.y);
        if (x2 - x1 < 0.03 && y2 - y1 < 0.03) return;

        drag.moved = true;
        state.cropRect = {
          x: x1,
          y: y1,
          w: Math.max(minSize, Math.min(1 - x1, x2 - x1)),
          h: Math.max(minSize, Math.min(1 - y1, y2 - y1))
        };
      } else if (drag.mode === 'move') {
        drag.moved = true;
        const dx = pt.x - drag.startX;
        const dy = pt.y - drag.startY;
        state.cropRect = {
          x: clamp01(Math.min(1 - drag.startRect.w, drag.startRect.x + dx)),
          y: clamp01(Math.min(1 - drag.startRect.h, drag.startRect.y + dy)),
          w: drag.startRect.w,
          h: drag.startRect.h
        };
      } else {
        // Corner resize: keep opposite corner anchored
        drag.moved = true;
        let left = drag.startRect.x;
        let top = drag.startRect.y;
        let right = drag.startRect.x + drag.startRect.w;
        let bottom = drag.startRect.y + drag.startRect.h;

        if (drag.mode === 'nw' || drag.mode === 'sw') {
          left = Math.min(pt.x, right - minSize);
        }
        if (drag.mode === 'ne' || drag.mode === 'se') {
          right = Math.max(pt.x, left + minSize);
        }
        if (drag.mode === 'nw' || drag.mode === 'ne') {
          top = Math.min(pt.y, bottom - minSize);
        }
        if (drag.mode === 'sw' || drag.mode === 'se') {
          bottom = Math.max(pt.y, top + minSize);
        }

        state.cropRect = {
          x: clamp01(left),
          y: clamp01(top),
          w: clamp01(right) - clamp01(left),
          h: clamp01(bottom) - clamp01(top)
        };
      }

      drawSourceThumbnail(state.sourceImage);
      scheduleCropRebuild();
    });

    ['pointerup', 'pointercancel'].forEach((evt) => {
      dom.sourcePreviewCanvas.addEventListener(evt, () => {
        if (!state.cropDrag) return;
        const wasMoved = state.cropDrag.moved;
        state.cropDrag = null;
        if (wasMoved) {
          rebuildChartFromSource();
        }
      });
    });

    dom.resetCropBtn.addEventListener('click', () => {
      resetCropSelection();
      rebuildChartFromSource();
    });

    [
      dom.autoLevelsCheckbox,
      dom.despeckleCheckbox,
      dom.invertCheckbox,
      dom.ditherCheckbox
    ].forEach((cb) => {
      cb.addEventListener('change', rebuildChartFromSource);
    });

    // Visual display toggles (do NOT wipe manual stitch edits)
    [dom.trueGaugeCheckbox, dom.gridLinesCheckbox, dom.showRowGuideCheckbox].forEach((cb) => {
      cb.addEventListener('change', redrawChartCanvas);
    });

    dom.downloadTxtBtn.addEventListener('click', handleDownloadTxtGuide);

    dom.resetEditsBtn.addEventListener('click', rebuildChartFromSource);

    // Stitch painting pointer handlers
    dom.chartCanvas.addEventListener('pointerdown', (e) => {
      state.isPainting = true;
      dom.chartCanvas.setPointerCapture(e.pointerId);
      paintAtPointer(e);
    });
    dom.chartCanvas.addEventListener('pointermove', (e) => {
      if (state.isPainting) paintAtPointer(e);
    });
    ['pointerup', 'pointercancel'].forEach((evt) => {
      dom.chartCanvas.addEventListener(evt, () => {
        state.isPainting = false;
      });
    });

    // Export & Print
    dom.exportPngBtn.addEventListener('click', handleExportPng);
    dom.printBtn.addEventListener('click', () => window.print());
  }

  // -------------------------------------------------------------------------
  // Initialize App
  // -------------------------------------------------------------------------
  function init() {
    const initialLang = loadSavedLanguage();
    applyLanguage(initialLang, false);
    bindEvents();
  }

  init();
})();
