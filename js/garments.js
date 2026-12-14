/**
 * js/garments.js
 * ---------------------------------------------------------------------------
 * Garment presets and knitting gauge math for:
 *   - Beanie (Pipo)
 *   - Mittens (Lapaset)
 *   - Wool Socks (Villasukat — pattern on the leg)
 *   - Woolen Shirt / Sweater (Villapaita)
 *
 * All calculations convert real-world centimeters into stitch and row counts
 * using the knitter's swatch gauge (stitches per 10 cm & rows per 10 cm).
 */
(function (global) {
  'use strict';

  const YARN_PRESETS = {
    lace: {
      code: '0',
      label: '0 – Lace',
      stitchesPer10cm: 34,
      rowsPer10cm: 44,
      needleMm: '1.5–2.25 mm',
      meterage: '> 600–800 m / 100 g'
    },
    super_fine: {
      code: '1',
      label: '1 – Super Fine (Fingering / Sock)',
      stitchesPer10cm: 28,
      rowsPer10cm: 36,
      needleMm: '2.25–3.25 mm',
      meterage: '350–450 m / 100 g'
    },
    fine: {
      code: '2',
      label: '2 – Fine (Sport / Baby)',
      stitchesPer10cm: 24,
      rowsPer10cm: 32,
      needleMm: '3.25–3.75 mm',
      meterage: '280–350 m / 100 g'
    },
    light: {
      code: '3',
      label: '3 – Light (DK)',
      stitchesPer10cm: 22,
      rowsPer10cm: 30,
      needleMm: '3.75–4.5 mm',
      meterage: '200–280 m / 100 g'
    },
    medium: {
      code: '4',
      label: '4 – Medium (Worsted / Aran)',
      stitchesPer10cm: 18,
      rowsPer10cm: 26,
      needleMm: '4.5–5.5 mm',
      meterage: '150–210 m / 100 g'
    },
    bulky: {
      code: '5',
      label: '5 – Bulky (Chunky)',
      stitchesPer10cm: 14,
      rowsPer10cm: 20,
      needleMm: '5.5–8 mm',
      meterage: '100–140 m / 100 g'
    },
    super_bulky: {
      code: '6',
      label: '6 – Super Bulky',
      stitchesPer10cm: 9,
      rowsPer10cm: 13,
      needleMm: '8–12 mm',
      meterage: '50–100 m / 100 g'
    },
    jumbo: {
      code: '7',
      label: '7 – Jumbo',
      stitchesPer10cm: 5,
      rowsPer10cm: 7,
      needleMm: '12.5+ mm',
      meterage: '< 50 m / 100 g'
    }
  };

  /**
   * Recommends knitting needle size (mm) from a preset key (0–7) or stitch gauge.
   */
  function getRecommendedNeedleMm(presetId, stitchesPer10cm, lang) {
    let range;
    if (presetId && YARN_PRESETS[presetId]) {
      range = YARN_PRESETS[presetId].needleMm;
    } else {
      const sts = Number(stitchesPer10cm) || 18;
      if (sts >= 33) range = '1.5–2.25 mm';
      else if (sts >= 27) range = '2.25–3.25 mm';
      else if (sts >= 23) range = '3.25–3.75 mm';
      else if (sts >= 21) range = '3.75–4.5 mm';
      else if (sts >= 16) range = '4.5–5.5 mm';
      else if (sts >= 12) range = '5.5–8 mm';
      else if (sts >= 7) range = '8–12 mm';
      else range = '12.5+ mm';
    }
    return lang === 'en' ? range : range.replace(/\./g, ',');
  }

  const GARMENT_CATALOG = {
    beanie: {
      id: 'beanie',
      name: 'Beanie (Pipo)',
      circumferenceLabel: 'Head circumference (cm)',
      heightLabel: 'Total hat height (cm)',
      easeFactor: 0.92, // ~8% negative ease so a colorwork beanie fits snugly
      minCastOn: 16,
      sizes: {
        child: { label: 'Child', circumferenceCm: 50, heightCm: 19 },
        adult_s: { label: 'Adult S', circumferenceCm: 54, heightCm: 21 },
        adult_m: { label: 'Adult M', circumferenceCm: 57, heightCm: 22 },
        adult_l: { label: 'Adult L', circumferenceCm: 60, heightCm: 23 }
      },
      defaultSize: 'adult_m',
      placements: {
        front_panel: { label: 'Front motif (~half hat)', widthRatio: 0.5 },
        full_band: { label: 'Full circumference band', widthRatio: 1.0 }
      },
      defaultPlacement: 'front_panel'
    },

    mittens: {
      id: 'mittens',
      name: 'Mittens (Lapaset)',
      circumferenceLabel: 'Palm circumference (cm)',
      heightLabel: 'Hand length wrist-to-tip (cm)',
      easeFactor: 1.02, // Slight positive ease because stranded floats limit stretch
      minCastOn: 12,
      sizes: {
        child: { label: 'Child (6–9y)', circumferenceCm: 15, heightCm: 15 },
        adult_s: { label: 'Adult S', circumferenceCm: 18, heightCm: 18 },
        adult_m: { label: 'Adult M', circumferenceCm: 20, heightCm: 19 },
        adult_l: { label: 'Adult L', circumferenceCm: 22, heightCm: 21 }
      },
      defaultSize: 'adult_m',
      placements: {
        back_of_hand: { label: 'Back of hand (half round)', widthRatio: 0.5 },
        full_round: { label: 'Full mitten round', widthRatio: 1.0 }
      },
      defaultPlacement: 'back_of_hand'
    },

    socks: {
      id: 'socks',
      name: 'Wool Socks (Villasukat)',
      circumferenceLabel: 'Leg / ankle circumference (cm)',
      heightLabel: 'Leg height to heel (cm)',
      easeFactor: 0.94, // Gentle negative ease suited for colorwork sock legs
      minCastOn: 16,
      sizes: {
        child: { label: 'Child (EU 28–33)', circumferenceCm: 21, heightCm: 15 },
        adult_s: { label: 'Adult S (EU 36–38)', circumferenceCm: 25, heightCm: 18 },
        adult_m: { label: 'Adult M (EU 39–41)', circumferenceCm: 28, heightCm: 20 },
        adult_l: { label: 'Adult L (EU 42–45)', circumferenceCm: 31, heightCm: 22 }
      },
      defaultSize: 'adult_m',
      placements: {
        full_leg: { label: 'Full leg round (chain / wrap)', widthRatio: 1.0 },
        front_leg: { label: 'Front of leg (half round)', widthRatio: 0.5 }
      },
      defaultPlacement: 'full_leg'
    },

    shirt: {
      id: 'shirt',
      name: 'Woolen Shirt / Sweater (Villapaita)',
      circumferenceLabel: 'Finished chest (cm)',
      heightLabel: 'Body length hem-to-shoulder (cm)',
      easeFactor: 1.0, // Presets already include ~6–8 cm comfortable positive ease
      minCastOn: 36,
      sizes: {
        child: { label: 'Child (~128 cm)', circumferenceCm: 76, heightCm: 48 },
        adult_s: { label: 'Adult S', circumferenceCm: 94, heightCm: 62 },
        adult_m: { label: 'Adult M', circumferenceCm: 104, heightCm: 66 },
        adult_l: { label: 'Adult L', circumferenceCm: 114, heightCm: 70 },
        adult_xl: { label: 'Adult XL', circumferenceCm: 124, heightCm: 72 }
      },
      defaultSize: 'adult_m',
      placements: {
        chest_motif: { label: 'Centered chest motif', widthRatio: 0.34 },
        full_front: { label: 'Full front panel (half body)', widthRatio: 0.5 },
        full_round: { label: 'Full body round', widthRatio: 1.0 }
      },
      defaultPlacement: 'chest_motif'
    }
  };

  /**
   * Rounds a positive number to the nearest multiple of `step` (e.g. 4 stitches
   * for ribbing and double-pointed needles), enforcing a safe minimum.
   */
  function roundToMultiple(value, step, minValue) {
    const rounded = Math.round(value / step) * step;
    return Math.max(minValue, rounded);
  }

  /**
   * Converts centimeters to rows using rowsPer10cm.
   */
  function cmToRows(cm, rowsPer10cm) {
    return Math.max(1, Math.round((cm * rowsPer10cm) / 10));
  }

  /**
   * Calculates full knitting sizing estimates for the selected garment,
   * dimensions, pattern placement, gauge, and active UI language.
   */
  function calculateGarmentPlan(options) {
    const garment = GARMENT_CATALOG[options.garmentId] || GARMENT_CATALOG.beanie;
    const placementId = garment.placements[options.placementId]
      ? options.placementId
      : garment.defaultPlacement;
    const placement = garment.placements[placementId];

    const circumferenceCm = Math.max(10, Number(options.circumferenceCm) || 56);
    const heightCm = Math.max(8, Number(options.heightCm) || 22);
    const stitchesPer10cm = Math.max(3, Number(options.stitchesPer10cm) || 18);
    const rowsPer10cm = Math.max(3, Number(options.rowsPer10cm) || 26);

    const knittedCircumferenceCm = circumferenceCm * garment.easeFactor;
    const rawCastOn = (knittedCircumferenceCm * stitchesPer10cm) / 10;
    const castOnStitches = roundToMultiple(rawCastOn, 4, garment.minCastOn);

    // Target chart width in stitches for the chosen placement area
    // Supports everything from 7 – Jumbo (~6 sts) up to 0 – Lace (~240 sts)
    const targetChartStitches = Math.max(
      6,
      Math.min(240, Math.round(castOnStitches * placement.widthRatio))
    );

    const totalRows = cmToRows(heightCm, rowsPer10cm);
    const t = global.I18n ? global.I18n.getStrings(options.lang || 'fi') : null;

    if (garment.id === 'beanie') {
      const ribbingCm = 4.5;
      const crownCm = 5.0;
      const ribbingRows = cmToRows(ribbingCm, rowsPer10cm);
      const crownRows = cmToRows(crownCm, rowsPer10cm);
      const motifHeightRows = Math.max(10, totalRows - ribbingRows - crownRows);
      const crownSectionSts = castOnStitches / 4;

      const details = {
        castOnStitches,
        knittedCircumferenceCm,
        ribbingCm,
        ribbingRows,
        crownCm,
        crownRows,
        motifHeightRows,
        crownSectionSts,
        targetChartStitches,
        heightCm
      };

      return {
        garment,
        placementId,
        placement,
        castOnStitches,
        totalRows,
        targetChartStitches,
        recommendedMaxRows: motifHeightRows,
        stats: t ? t.garmentStats.beanie(details) : [],
        notes: t ? t.garmentNotes.beanie(details) : []
      };
    }

    if (garment.id === 'mittens') {
      const cuffCm = 6.0;
      const tipCm = 3.5;
      const cuffRows = cmToRows(cuffCm, rowsPer10cm);
      const tipRows = cmToRows(tipCm, rowsPer10cm);
      const handBodyRows = Math.max(10, totalRows - tipRows);
      const thumbStartRows = Math.max(4, Math.round(handBodyRows * 0.32));
      const thumbStitches = Math.max(4, Math.round(castOnStitches / 6));
      const perNeedle = castOnStitches / 4;

      const details = {
        castOnStitches,
        perNeedle,
        cuffCm,
        cuffRows,
        tipCm,
        tipRows,
        handBodyRows,
        thumbStartRows,
        thumbStitches,
        targetChartStitches
      };

      return {
        garment,
        placementId,
        placement,
        castOnStitches,
        totalRows: cuffRows + totalRows,
        targetChartStitches,
        recommendedMaxRows: handBodyRows,
        stats: t ? t.garmentStats.mittens(details) : [],
        notes: t ? t.garmentNotes.mittens(details) : []
      };
    }

    if (garment.id === 'socks') {
      const cuffCm = 4.5;
      const cuffRows = cmToRows(cuffCm, rowsPer10cm);
      const legPatternRows = Math.max(10, totalRows - cuffRows);
      const perNeedle = castOnStitches / 4;
      const heelStitches = castOnStitches / 2;

      const details = {
        castOnStitches,
        perNeedle,
        cuffCm,
        cuffRows,
        legPatternRows,
        heelStitches,
        targetChartStitches,
        heightCm,
        widthRatio: placement.widthRatio
      };

      return {
        garment,
        placementId,
        placement,
        castOnStitches,
        totalRows,
        targetChartStitches,
        recommendedMaxRows: legPatternRows,
        stats: t ? t.garmentStats.socks(details) : [],
        notes: t ? t.garmentNotes.socks(details) : []
      };
    }

    // Woolen Shirt / Sweater (Villapaita)
    const hemRibCm = 5.0;
    const hemRibRows = cmToRows(hemRibCm, rowsPer10cm);
    const bodyToUnderarmCm = Math.round(heightCm * 0.65);
    const bodyToUnderarmRows = cmToRows(bodyToUnderarmCm, rowsPer10cm);
    const motifHeightRows = Math.max(16, bodyToUnderarmRows - hemRibRows);
    const frontPanelSts = castOnStitches / 2;
    const sideMarginSts = Math.max(0, Math.floor((frontPanelSts - targetChartStitches) / 2));

    const details = {
      castOnStitches,
      frontPanelSts,
      hemRibCm,
      hemRibRows,
      bodyToUnderarmCm,
      bodyToUnderarmRows,
      motifHeightRows,
      targetChartStitches,
      sideMarginSts,
      widthRatio: placement.widthRatio
    };

    return {
      garment,
      placementId,
      placement,
      castOnStitches,
      totalRows,
      targetChartStitches,
      recommendedMaxRows: motifHeightRows,
      stats: t ? t.garmentStats.shirt(details) : [],
      notes: t ? t.garmentNotes.shirt(details) : []
    };
  }

  const api = {
    YARN_PRESETS,
    GARMENT_CATALOG,
    getRecommendedNeedleMm,
    roundToMultiple,
    cmToRows,
    calculateGarmentPlan
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  global.Garments = api;
})(typeof window !== 'undefined' ? window : globalThis);
