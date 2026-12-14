/**
 * js/i18n.js
 * ---------------------------------------------------------------------------
 * Finnish (fi), Swedish (sv), and English (en) UI translations for MiP - kaavaeditori.
 * Keeping all text in one place makes adding new languages straightforward.
 */
(function (global) {
  'use strict';

  const TRANSLATIONS = {
    fi: {
      appName: 'MiP - kaavaeditori',
      pageTitle: 'MiP - kaavaeditori — Valokuvasta neulekaavioksi',
      languageLabel: 'Kieli',
      startLead:
        'Muunna valokuva 2–4 värin kirjoneulekaavioksi pipoihin, lapasiin, villasukkiin ja villapaitoihin — kuvan omilla väreillä tai harmaasävyinä.',
      startDesignBtn: 'Aloita kaavan suunnittelu',
      openGuideBtn: 'Käyttöopas',
      resumeSavedHeading: 'Tallennettu työ löytyi',
      resumeFromRowBtn: ({ row }) => `Jatka kerrokselta ${row} →`,
      resumeMeta: ({ garment, cols, rows, row }) =>
        `${garment} (${cols} s × ${rows} krs) · Menossa kerros ${row} / ${rows}`,
      clearSavedBtn: 'Poista tallennus',
      loadProjectFileBtn: 'Avaa tallennettu projekti (.json)',
      invalidProjectFile: 'Tiedosto ei ole kelvollinen MiP - kaavaeditorin projektitiedosto (.json).',
      currentRowLabel: 'Menossa kerros:',
      nextRowBtn: '+ Seuraava krs',
      highlightRowToggle: 'Korosta',
      saveWorkBtn: 'Tallenna työ',
      exportProjectBtn: 'Lataa .json',
      savedStatusText: ({ row }) => `Tallennettu (Krs ${row})`,
      autoSavedText: ({ row }) => `Tallennettu automaattisesti (Krs ${row})`,
      backBtn: '← Takaisin',
      goToEditorBtn: 'Siirry suunnitteluun →',
      backToStartTitle: 'Aloitussivulle',
      step1Tab: 'Kuva',
      step2Tab: 'Kaavio',
      step3Tab: 'Värit',
      step1Heading: '1. Kuva — lataa, rajaa ja peilaa',
      step2GarmentHeading: '2. Kaavio — vaate ja mitoitus',
      step2ChartHeading: 'Kaavion koko ja ketju',
      step3ColorsHeading: '3. Värit — lankavärit ja harmaasävy',
      step3DetailsHeading: 'Yksityiskohtien hienosäätö',
      mirrorPhotoBtn: '⇄ Peilaa kuva',
      nextToStep2Btn: 'Seuraava: 2. Kaavio →',
      prevToStep1Btn: '← 1. Kuva',
      nextToStep3Btn: 'Seuraava: 3. Värit →',
      prevToStep2Btn: '← 2. Kaavio',
      appSubtitle: 'Muunna valokuva 2–4 värin kirjoneulekaavioksi mitoituksella (kuvan värit tai harmaasävy)',
      downloadPng: 'Lataa kaavio PNG',
      printPattern: 'Tulosta ohje',
      printAttribution: 'Toteutettu MiP - kaavaeditori -sovelluksella',

      // Section 1: Photo
      sectionPhoto: '1. Valokuva',
      dropzoneTitle: 'Valitse kuva tai pudota se tähän',
      dropzoneHint: 'Selkeäkontrastiset kuvat toimivat parhaiten 2-värisessä kirjoneuleessa',
      loadSampleBtn: 'Lataa esimerkkikuva (Pohjolan kissa)',
      noImageLoaded: 'Ei kuvaa ladattuna',
      sampleName: 'Esimerkki: Pohjolan kissa',
      originalLabel: 'Alkuperäinen',
      cropHeading: 'Rajaa suurennettava alue',
      resetCropBtn: 'Nollaa rajaus',
      cropHint: 'Vedä kuvan päällä valitaksesi alueen. Voit siirtää laatikkoa tai venyttää kulmista.',
      cropInfoFull: 'Koko kuva',
      cropInfoArea: ({ w, h }) => `Valittu alue: ${w} × ${h} px`,
      invalidFileError: 'Valitse kelvollinen kuvatiedosto (PNG, JPG, WebP).',
      decodeError: 'Kuvatiedoston lukeminen epäonnistui.',

      // Section 2: Garment & Sizing
      sectionGarment: '2. Vaate ja mitoitus',
      garmentTypeLabel: 'Vaatetyyppi',
      sizePresetLabel: 'Kokovalinta',
      placementLabel: 'Kuvioalue',
      yarnPresetLabel: 'Lankavahvuus (0–7)',
      needleRecLabel: 'Suosituspuikot',
      yarnCustom: 'Oma neuletiheys',
      yarnLace: '0 – Lace (Pitsilanka) · 1,5–2,25 mm',
      yarnSuperFine: '1 – Super Fine (Fingering / Sock) · 2,25–3,25 mm',
      yarnFine: '2 – Fine (Sport / Baby) · 3,25–3,75 mm',
      yarnLight: '3 – Light (DK) · 3,75–4,5 mm',
      yarnMedium: '4 – Medium (Worsted / Aran / 7 Velj.) · 4,5–5,5 mm',
      yarnBulky: '5 – Bulky (Chunky) · 5,5–8 mm',
      yarnSuperBulky: '6 – Super Bulky · 8–12 mm',
      yarnJumbo: '7 – Jumbo · 12,5+ mm',
      yarnInfoLabels: {
        needle: 'Puikkosuositus',
        gauge: 'Neuletiheys (10 cm)',
        meterage: 'Juoksevuus',
        examples: 'Esimerkkejä'
      },
      yarnGuideHeading: 'Lankavahvuudet (0–7)',
      yarnGuideIntro:
        'Valitse kaavaeditorissa oikea lankaluokka, niin puikkosuositus, silmukkamäärät ja kaavion mitat lasketaan automaattisesti lankasi mukaan:',
      yarnCatalogGuide: [
        {
          id: 'lace',
          title: '0 – Lace (Pitsilanka)',
          description: 'Erittäin ohut lanka, joka on tarkoitettu kevyisiin pitsineuleisiin ja huiveihin.',
          needle: '1,5–2,25 mm',
          gauge: 'yli 32 s',
          meterage: 'yleensä yli 600–800 m / 100 g',
          examples: 'Drops Lace, Malabrigo Lace'
        },
        {
          id: 'super_fine',
          title: '1 – Super Fine (Fingering / Light Fingering / Sock)',
          description: 'Ohut lanka, joka on suosituin vahvuus ohuisiin villasukkiin, huiveihin ja kevyisiin paitoihin. Light Fingering on tämän luokan ohuempaa päätä.',
          needle: '2,25–3,25 mm',
          gauge: '27–32 s',
          meterage: 'noin 350–450 m / 100 g',
          examples: 'Novita Venla, Drops Flora, Filcolana Arwetta, Tukuwool Fingering'
        },
        {
          id: 'fine',
          title: '2 – Fine (Sport / Baby)',
          description: 'Ohuehko yleislanka, joka sopii vauvanneuleisiin, lapasiin, ohuisiin puseroihin ja kirjoneuleisiin.',
          needle: '3,25–3,75 mm',
          gauge: '23–26 s',
          meterage: 'noin 280–350 m / 100 g',
          examples: 'Drops Baby Merino, Sandnes Garn Babyull Lanett, Novita Nalle (sijoittuu Sportin ja DK:n rajamaille)'
        },
        {
          id: 'light',
          title: '3 – Light (DK / Double Knitting / Light Worsted)',
          description: 'Monikäyttöinen keskipaksu lanka ("tuplaneulelanka"), joka on erittäin yleinen puseroissa, pipoissa ja lastenvaatteissa.',
          needle: '3,75–4,5 mm',
          gauge: '21–24 s',
          meterage: 'noin 200–280 m / 100 g',
          examples: 'Drops Merino Extra Fine, Sandnes Garn Double Sunday, Novita Wonder Wool DK'
        },
        {
          id: 'medium',
          title: '4 – Medium (Worsted / Aran / Afghan)',
          description: 'Keskipaksu tai hieman paksumpi lanka, joka on Suomen suosituin perusvahvuus ("7 Veljestä -vahvuus"). Aran on hieman paksumpaa kuin Worsted.',
          needle: '4,5–5,5 mm',
          gauge: '16–20 s',
          meterage: 'noin 150–210 m / 100 g',
          examples: 'Novita 7 Veljestä, Drops Nepal, Sandnes Garn Peer Gynt, Istex Léttlopi'
        },
        {
          id: 'bulky',
          title: '5 – Bulky (Chunky / Craft / Rug)',
          description: 'Paksu lanka nopeisiin neuleisiin, kuten muhkeisiin pipoihin, kaulureihin, paksuihin villapaitoihin ja tossuihin.',
          needle: '5,5–8 mm',
          gauge: '12–15 s',
          meterage: 'noin 100–140 m / 100 g',
          examples: 'Novita Isoveli, Drops Andes, Istex Álafosslopi'
        },
        {
          id: 'super_bulky',
          title: '6 – Super Bulky (Super Chunky / Roving)',
          description: 'Erittäin paksu lanka, josta valmistuvat nopeasti isot asusteet, torkkupeitot ja paksut talvineuleet.',
          needle: '8–12 mm',
          gauge: '7–11 s',
          meterage: 'noin 50–100 m / 100 g',
          examples: 'Drops Snow (ent. Eskimo), Novita Hygge Wool'
        },
        {
          id: 'jumbo',
          title: '7 – Jumbo',
          description: 'Äärimmäisen paksu lanka (usein hahtuvalankaa tai putkilankaa), jota neulotaan jättipuikoilla tai käsivarsineulontana.',
          needle: '12,5 mm ja suuremmat',
          gauge: '6 s tai vähemmän',
          meterage: 'alle 50 m / 100 g',
          examples: ''
        }
      ],
      coarseYarnHint: ' · Paksu lanka: selkeät ja yksinkertaiset muodot toimivat parhaiten',
      gaugeStitchesLabel: 'Silmukoita / 10 cm',
      gaugeRowsLabel: 'Kerroksia / 10 cm',
      syncWidthLabel: 'Sovita kaavion leveys automaattisesti vaatteeseen',

      // Section 3: Chart & Colors
      sectionChart: '3. Kaavio ja värit',
      colorCountLabel: 'Lankavärien määrä',
      color2: '2 väriä (Aloittelija)',
      color3: '3 väriä (Keskitaso)',
      color4: '4 väriä (Edistynyt)',
      chartWidthLabel: 'Kaavion leveys (silmukkaa)',
      repeatCountLabel: 'Toisto / ketju (kpl)',
      repeatGapLabel: 'Väli kuvien välissä (s)',
      colorModePhoto: 'Kuvan värit',
      colorModeGreyscale: 'Harmaasävy',
      switchToGreyscaleBtn: 'Muuta harmaasävyiksi',
      switchToPhotoColorsBtn: 'Palauta kuvan värit',
      customYarnsHeading: 'Omat lankavärit',
      resetYarnColorsBtn: 'Palauta oletusvärit',
      woolPresetsLabel: ({ code }) => `Pikavalinta langalle ${code} (tai klikkaa väriruutua):`,
      woolPresets: [
        { hex: '#f5f1e8', name: 'Luonnonvalkoinen' },
        { hex: '#c5bfb5', name: 'Vaaleanharmaa' },
        { hex: '#68645e', name: 'Tummanharmaa' },
        { hex: '#23211f', name: 'Hiilenmusta' },
        { hex: '#20344d', name: 'Laivastonsininen' },
        { hex: '#537692', name: 'Farkunsininen' },
        { hex: '#2b4d3f', name: 'Metsänvihreä' },
        { hex: '#7f9a83', name: 'Salvia' },
        { hex: '#d49a3a', name: 'Okra / sinappi' },
        { hex: '#b8532a', name: 'Ruoste / terrakotta' },
        { hex: '#8b2635', name: 'Puolukanpunainen' },
        { hex: '#b57a84', name: 'Kanerva / roosa' }
      ],
      yarnSwatchHint: 'Klikkaa väriruutua muokataksesi lankaväriä.',
      thresholdLabel: 'Vaalea / tumma -tasapaino',
      contrastLabel: 'Kontrasti',
      sharpenLabel: 'Terävöitys (ääriviivat)',
      localDetailLabel: 'Paikallinen erottelu (varjot & valo)',
      autoLevelsLabel: 'Automaattiset sävytasot (Auto-tasot)',
      despeckleLabel: 'Siivoa yksittäiset hajasäteet',
      invertLabel: 'Käännä vaalea ja tumma lanka päinvastoin',
      ditherLabel: 'Pehmeä sävytys (rasterointi)',
      trueGaugeLabel: 'Näytä todelliset silmukkamittasuhteet',
      gridLinesLabel: 'Näytä ruudukko ja numerointi',
      showRowGuideLabel: 'Näytä & tulosta kerroksittainen lankaohje',

      // Row-by-row yarn guide
      rowGuideHeading: 'Kerroksittainen lankaohje (suljettu neule)',
      rowGuideSubtitle:
        'Luetaan alhaalta ylöspäin ja oikealta vasemmalle. Hakasulkeissa näkyvät kyseisellä kerroksella tarvittavat langat.',
      downloadTxtBtn: 'Lataa tekstiohje (.txt)',
      roundPrefix: 'Krs',
      yarnsLegendPrefix: 'Lyhenteet:',
      txtGuideHeader: 'MIP - KAAVAEDITORI — KERROKSITTAINEN LANKAOHJE (SULJETTU NEULE)',

      // Summary & Chart area
      garmentNotesSummary: 'Aloitusohjeet tälle vaatteelle',
      knittingChartHeading: 'Neulekaavio (esikatselu)',
      chartMetaEmpty: 'Lataa valokuva (tai klikkaa "Lataa esimerkkikuva") luodaksesi silmukkakaavion.',
      brushLabel: 'Muokkaussivellin:',
      resetEditsBtn: 'Palauta muokkaukset',
      emptyTitle: 'Neulekaaviosi ilmestyy tähän',
      emptySubtitle:
        'Lataa mikä tahansa valokuva vasemmalta tai kokeile valmista Pohjolan kissa -esimerkkiä tutustuaksesi neuletiheyteen, mitoitukseen ja väreihin.',
      chartTipHtml:
        'Vinkki: Neulekaaviota luetaan <strong>alhaalta ylöspäin</strong> ja <strong>oikealta vasemmalle</strong> (suljetussa neuleessa). Klikkaa tai vedä ruutuja siistiäksesi yksittäisiä silmukoita!',
      paintWithPrefix: 'Maalaa värillä:',

      // Units & dynamic strings
      stsUnit: 's',
      rowsUnit: 'krs',
      stitchesWord: 'silmukkaa',
      rowsWord: 'kerrosta',
      colorsWord: 'lankaväriä',
      placementPrefix: 'Kuvioalue',
      gaugeBadge: ({ sts, rows, needle }) =>
        needle ? `${sts} s × ${rows} krs / 10 cm · puikot ${needle}` : `${sts} s × ${rows} krs / 10 cm`,
      chartMetaLine: ({ cols, rows, widthCm, heightCm, colorCount }) =>
        `${cols} silmukkaa × ${rows} kerrosta (~${widthCm} × ${heightCm} cm) · ${colorCount} lankaväriä`,
      chainSummary: ({ repeatCount, motifCols, gap }) =>
        ` · ketju: ${repeatCount} × ${motifCols} s${gap > 0 ? ` (väli ${gap} s)` : ''}`,
      fitWarning: ({ rows, maxRows }) =>
        ` · Huom: ${rows} krs ylittää tyypillisen ${maxRows} krs kuvioalueen (kokeile kaventaa kaaviota)`,
      exportSubtitle: ({ cols, rows, widthCm, heightCm, castOn, sts, rowsGauge, yarnName, needle }) =>
        `Kaavio: ${cols} s × ${rows} krs (~${widthCm} × ${heightCm} cm) | Silmukoita: ${castOn} s | ${yarnName ? `${yarnName} | ` : ''}Tiheys: ${sts} s × ${rowsGauge} krs / 10 cm${needle ? ` | Puikot: ${needle}` : ''}`,
      exportFooter: 'Lue neulekaaviota alhaalta ylöspäin ja oikealta vasemmalle (suljettu neule).',

      // Yarn palette names & short codes for row-by-row guide
      palette: {
        2: ['Tumma lanka (KV)', 'Vaalea lanka (PV)'],
        3: ['Tumma lanka', 'Keskiharmaa lanka', 'Vaalea lanka'],
        4: ['Tummin lanka', 'Tummanharmaa lanka', 'Vaaleanharmaa lanka', 'Vaalein lanka']
      },
      photoPalette: {
        2: ['Kuvioväri (KV)', 'Pohjaväri (PV)'],
        3: ['Väri 1', 'Väri 2', 'Väri 3'],
        4: ['Väri 1', 'Väri 2', 'Väri 3', 'Väri 4']
      },
      paletteCodes: {
        2: ['KV', 'PV'],
        3: ['V1', 'V2', 'V3'],
        4: ['V1', 'V2', 'V3', 'V4']
      },

      // Garments
      garments: {
        beanie: {
          name: 'Pipo',
          circumferenceLabel: 'Päänympärys (cm)',
          heightLabel: 'Pipon korkeus (cm)',
          sizes: {
            child: 'Lapsi',
            adult_s: 'Aikuinen S',
            adult_m: 'Aikuinen M',
            adult_l: 'Aikuinen L'
          },
          placements: {
            front_panel: 'Etukuvio (~puoli pipoa)',
            full_band: 'Koko ympärysmyötäinen raita'
          }
        },
        mittens: {
          name: 'Lapaset',
          circumferenceLabel: 'Kämmenen ympärys (cm)',
          heightLabel: 'Kämmenen pituus ranteesta kärkeen (cm)',
          sizes: {
            child: 'Lapsi (6–9 v)',
            adult_s: 'Aikuinen S',
            adult_m: 'Aikuinen M',
            adult_l: 'Aikuinen L'
          },
          placements: {
            back_of_hand: 'Kämmenselkä (puoli kierrosta)',
            full_round: 'Koko lapasen ympärys'
          }
        },
        socks: {
          name: 'Villasukat (kuvio varteen)',
          circumferenceLabel: 'Varren / nilkan ympärys (cm)',
          heightLabel: 'Varren pituus kantapäähän (cm)',
          sizes: {
            child: 'Lapsi (28–33)',
            adult_s: 'Aikuinen S (36–38)',
            adult_m: 'Aikuinen M (39–41)',
            adult_l: 'Aikuinen L (42–45)'
          },
          placements: {
            full_leg: 'Koko varren ympärys (ketjukuvio)',
            front_leg: 'Varren etupuoli (puoli kierrosta)'
          }
        },
        shirt: {
          name: 'Villapaita',
          circumferenceLabel: 'Valmiin paidan rinnanympärys (cm)',
          heightLabel: 'Pituus helmasta olkapäähän (cm)',
          sizes: {
            child: 'Lapsi (~128 cm)',
            adult_s: 'Aikuinen S',
            adult_m: 'Aikuinen M',
            adult_l: 'Aikuinen L',
            adult_xl: 'Aikuinen XL'
          },
          placements: {
            chest_motif: 'Keskitetty rintakuvio',
            full_front: 'Koko etukappale (puoli ympärystä)',
            full_round: 'Koko miehustan ympärys'
          }
        }
      },

      // Garment stat boxes & notes builders
      garmentStats: {
        beanie: (d) => [
          {
            label: 'Luotavat silmukat',
            value: `${d.castOnStitches} s`,
            sub: `~${d.knittedCircumferenceCm.toFixed(1)} cm neulottuna (8 % joustovara)`
          },
          {
            label: 'Joustinneule (2×2)',
            value: `${d.ribbingRows} krs`,
            sub: `~${d.ribbingCm} cm reunus`
          },
          {
            label: 'Kuvioalue',
            value: `${d.targetChartStitches} × ${d.motifHeightRows}`,
            sub: 'silmukkaa leveä × kerrosta korkea'
          },
          {
            label: 'Päälaen kavennukset',
            value: `${d.crownRows} krs`,
            sub: `4 osiota à ${d.crownSectionSts} s`
          }
        ],
        mittens: (d) => [
          {
            label: 'Luotavat silmukat',
            value: `${d.castOnStitches} s`,
            sub: `${d.perNeedle} s / sukkapuikko (4 puikkoa)`
          },
          {
            label: 'Rannejoustin (2×2)',
            value: `${d.cuffRows} krs`,
            sub: `~${d.cuffCm} cm varsi`
          },
          {
            label: 'Kuvioalue',
            value: `${d.targetChartStitches} × ${d.handBodyRows}`,
            sub: 'silmukkaa leveä × kämmenkerrosta'
          },
          {
            label: 'Peukaloaukko',
            value: `${d.thumbStitches} s`,
            sub: `noin ${d.thumbStartRows} krs varren jälkeen`
          }
        ],
        socks: (d) => [
          {
            label: 'Luotavat silmukat',
            value: `${d.castOnStitches} s`,
            sub: `${d.perNeedle} s / sukkapuikko (4 puikkoa)`
          },
          {
            label: 'Varren joustin (2×2)',
            value: `${d.cuffRows} krs`,
            sub: `~${d.cuffCm} cm suuaukko`
          },
          {
            label: 'Varren kuvioalue',
            value: `${d.targetChartStitches} × ${d.legPatternRows}`,
            sub: 'silmukkaa leveä × varren kerrokset'
          },
          {
            label: 'Kantalappu',
            value: `${d.heelStitches} s`,
            sub: '2 takapuikolla varren jälkeen'
          }
        ],
        shirt: (d) => [
          {
            label: 'Miehustan silmukat',
            value: `${d.castOnStitches} s`,
            sub: `${d.frontPanelSts} s etu + ${d.frontPanelSts} s taka`
          },
          {
            label: 'Helmajoustin',
            value: `${d.hemRibRows} krs`,
            sub: `~${d.hemRibCm} cm alareuna`
          },
          {
            label: 'Kainaloon asti',
            value: `${d.bodyToUnderarmRows} krs`,
            sub: `~${d.bodyToUnderarmCm} cm ennen jakoa`
          },
          {
            label: 'Kuvioalue',
            value: `${d.targetChartStitches} × ${d.motifHeightRows}`,
            sub: 'silmukkaa leveä × käytettävät kerrokset'
          }
        ]
      },

      garmentNotes: {
        beanie: (d) => [
          `Luo ${d.castOnStitches} silmukkaa suljettuun neuleeseen (jaollinen 4:llä 2×2-joustinta ja 4-pisteen päälaen kavennuksia varten).`,
          `Neulo ${d.ribbingRows} kerrosta joustinneuletta (~${d.ribbingCm} cm) ja aloita sitten kirjoneulekaavio seuraaville ~${d.motifHeightRows} kerrokselle.`,
          `Yksittäisessä etukuviossa keskitä ${d.targetChartStitches} silmukan kaavio eteen ja neulo loput ${d.castOnStitches - d.targetChartStitches} silmukkaa pohjavärillä.`,
          `Aloita päälaen kavennukset noin ${d.crownCm} cm (${d.crownRows} krs) ennen kokonaiskorkeutta (${d.heightCm} cm) kaventamalla 4 silmukkaa joka toisella kerroksella.`
        ],
        mittens: (d) => [
          `Luo ${d.castOnStitches} silmukkaa (${d.perNeedle} silmukkaa jokaiselle neljästä sukkapuikosta).`,
          `Neulo ${d.cuffRows} kerrosta (~${d.cuffCm} cm) joustinneuletta lämpimäksi varreksi ja aloita sitten kämmenosan kaavio.`,
          `Noin kerroksella ${d.thumbStartRows} varren jälkeen neulo ${d.thumbStitches} silmukkaa apulangalle peukaloaukkoa varten (oikeassa lapasessa oikealle, vasemmassa vasemmalle).`,
          `Kun pituudesta on jäljellä ~${d.tipCm} cm (${d.tipRows} krs), tee kärkikavennukset molemmissa reunoissa kunnes jäljellä on 8 silmukkaa.`
        ],
        socks: (d) => [
          `Luo ${d.castOnStitches} silmukkaa (${d.perNeedle} silmukkaa jokaiselle neljästä sukkapuikosta).`,
          `Neulo ${d.cuffRows} kerrosta (~${d.cuffCm} cm) 2×2-joustinneuletta sukan suuhun ennen kirjoneulekuvion aloittamista.`,
          d.widthRatio >= 1
            ? `Koko ${d.targetChartStitches} silmukan varsi on käytössäsi — kokeile "Toisto / ketju" -asetusta (esim. 3–4 kpl), jos haluat pienen kuvion kiertämään ketjuna koko varren ympäri!`
            : `Keskitä ${d.targetChartStitches} silmukan kuvio sukan varren etupuolelle ja neulo takapuolen ${d.castOnStitches - d.targetChartStitches} silmukkaa pohjavärillä.`,
          `Kun varsi on noin ${d.heightCm} cm pitkä (~${d.legPatternRows} krs joustimen jälkeen), siirry kantalappuun takapuikkojen ${d.heelStitches} silmukalla.`
        ],
        shirt: (d) => [
          `Luo ${d.castOnStitches} silmukkaa saumattomaan pyöröneulemiehustaan (${d.frontPanelSts} s etu- ja takakappaleelle; valmiit koot sisältävät ~6–8 cm väljyysvaran).`,
          `Neulo ${d.hemRibRows} kerrosta (~${d.hemRibCm} cm) helmajoustinta ennen miehustan aloittamista.`,
          d.widthRatio < 0.5
            ? `Keskitä ${d.targetChartStitches} silmukan rintakuvio etukappaleelle niin, että kummallekin sivulle jää ~${d.sideMarginSts} pohjavärin silmukkaa.`
            : `Valittu ${d.targetChartStitches} silmukan kaavio kattaa ${d.widthRatio === 0.5 ? 'koko etukappaleen leveyden' : 'koko villapaidan ympäryksen'}.`,
          `Neulo ~${d.bodyToUnderarmRows} kerrosta (~${d.bodyToUnderarmCm} cm) kainaloon asti ennen hihojen yhdistämistä tai kaarrokkeen aloittamista.`
        ]
      },

      // Guide page content (Finnish)
      guideHeading: 'Käyttöopas',
      guideSubtitle: 'Näin muunnat valokuvan neulekaavioksi ja lankaohjeeksi MiP - kaavaeditorilla',
      guideSections: [
        {
          title: '1. Aloitus ja valokuvan valinta',
          items: [
            'Lataa kuva tietokoneeltasi tai puhelimestasi pudottamalla se ruutuun (tai klikkaamalla valintaruutua). Voit myös kokeilla sovellusta heti painikkeella "Lataa esimerkkikuva (Pohjolan kissa)".',
            'Selkeäkontrastiset kuvat, joissa pääkohde erottuu taustasta, tuottavat parhaat 2-väriset kirjoneulekaaviot.',
            'Vedä hiirellä (tai sormella) suoraan esikatselukuvan päällä valitaksesi vapaasti suurennettavan alueen — voit myös siirtää oranssia rajauslaatikkoa tai venyttää sen kulmista. Näin silmät, korvat ja yksityiskohdat saavat mahdollisimman monta silmukkaa.'
          ]
        },
        {
          title: '2. Vaatteen mitoitus ja neuletiheys',
          items: [
            'Valitse vaatetyyppi (Pipo, Lapaset, Villasukat tai Villapaita), koko ja kuvioalue (esim. pipon etukuvio, lapasen kämmenselkä, sukan varsi tai villapaidan rintakuvio).',
            'Syötä oman lankasi neuletiheys (silmukoita ja kerroksia / 10 cm) tai valitse valmis lankavahvuus (esim. Paksu / 7 Veljestä: 18 s × 26 krs).',
            'Koska neulottu silmukka on hieman leveämpi kuin korkea, sovellus laskee kerrosmäärän automaattisesti neuletiheyden suhteessa — näin valmiista neuleesta ei tule litistynyt.',
            'Haluatko pienen kuvion kiertämään ketjuna koko neuleen tai sukanvarren ympäri? Valitse koko ympäryksen kuvioalue ja nosta "Toisto / ketju (kpl)" -arvoa (esim. 3–6 kpl) sekä säädä kuvien väliä silmukoina.'
          ]
        },
        {
          title: '3. Värit ja yksityiskohtien hienosäätö',
          items: [
            'Oletuksena kaavio poimii 2–4 hallitsevaa väriä suoraan valokuvastasi (maksimi 4 väriä). Painikkeella "Muuta harmaasävyiksi" voit vaihtaa perinteiseen harmaasävyyn, ja klikkaamalla väriruutuja voit hienosäätää yksittäisiä lankavärejä.',
            'Vaalea / tumma -tasapaino säätää kuinka paljon tummaa lankaa käytetään. Kontrasti ja Auto-tasot vahvistavat latteiden valokuvien erottuvuutta.',
            'Terävöitys korostaa ääriviivoja ja silmiä; Paikallinen erottelu tuo esiin yksityiskohtia yhtä aikaa varjoissa ja kirkkaissa kohdissa.',
            'Siivoa yksittäiset hajasäteet poistaa automaattisesti yksittäiset 1 silmukan kohinapisteet, jotka ovat hankalia neuloa.'
          ]
        },
        {
          title: '4. Kaavion lukeminen ja käsin muokkaus',
          items: [
            'Suljetun neuleen kaaviota luetaan aina alhaalta ylöspäin (Krs 1 alareunassa) ja oikealta vasemmalle (silmukka 1 oikeassa reunassa).',
            'Paksummat viivat 5 silmukan ja 5 kerroksen välein helpottavat laskemista neuloessa.',
            'Voit siistiä yksittäisiä silmukoita klikkaamalla tai vetämällä suoraan kaavion ruutuja valitulla muokkaussiveltimen värillä. "Palauta muokkaukset" palauttaa kuvan alkuperäisen muunnoksen.',
            'Neulontavinkki: jos samaa väriä on yli 5–6 silmukkaa peräkkäin, sido toinen lanka työn nurjalla puolella, etteivät pitkät lankajuoksut kiristä tai tartu sormiin.'
          ]
        },
        {
          title: '5. Kerroksittainen lankaohje, tulostus ja tallennus',
          items: [
            'Kerroksittainen lankaohje listaa jokaisen kierroksen lyhenteillä (esim. "Krs 6 [KV, PV] 22 PV, 6 KV, 20 PV"). Hakasulkeet kertovat heti, mitkä langat ovat mukana kyseisellä kerroksella.',
            'Tulosta ohje -painike tekee siistin tulosteen (tai PDF:n), jossa on MiP-logo yläreunassa, vaatteen mitoitus, tarkka kaaviokuva sekä kerroksittainen lankaohje rastiruutuineen omalla sivullaan.',
            'Voit myös tallentaa pelkän kaavion PNG-kuvana ("Lataa kaavio PNG"), lankaohjeen tekstitiedostona (".txt") tai keskeneräisen neuletyön kerroksineen selaimeen tai ".json"-tiedostoksi.',
            'Tietosuoja: Kaikki valokuvat käsitellään 100 % paikallisesti omassa selaimessasi — sovellus ei lähetä kuvia tai tietoja millekään palvelimelle.',
            'Tekijänoikeudet ja tavaramerkit: Käytä vain valokuvia, joihin sinulla on käyttöoikeus (erityisesti jos jaat tai myyt valmiita kaavioita tai neuleita). Lankaoppaassa mainitut lankamerkit ovat omistajiensa tavaramerkkejä ja esitetty vain vahvuusesimerkkeinä.'
          ]
        }
      ],

      // Footer & Copyright
      footerInfoHtml:
        '<strong>MiP - kaavaeditori</strong> — 100 % selaimessa toimiva, ei vaadi nettiyhteyttä. Tutustu opiskelumateriaaleihin tiedostoissa <code>README.md</code> ja <code>docs/LEARNING_GUIDE.md</code>.',
      copyrightText: '© 2026 MIP — MiP - kaavaeditori. Kaikki oikeudet pidätetään.'
    },

    en: {
      appName: 'MiP - kaavaeditori',
      pageTitle: 'MiP - kaavaeditori — Photo to Knitting Pattern',
      languageLabel: 'Language',
      startLead:
        'Turn any photo into a 2–4 color knitting chart for beanies, mittens, wool socks, and woolen shirts — in the photo’s own colors or greyscale.',
      startDesignBtn: 'Start pattern design',
      openGuideBtn: 'User Guide',
      resumeSavedHeading: 'Saved project found',
      resumeFromRowBtn: ({ row }) => `Continue from round ${row} →`,
      resumeMeta: ({ garment, cols, rows, row }) =>
        `${garment} (${cols} sts × ${rows} rows) · On round ${row} / ${rows}`,
      clearSavedBtn: 'Clear saved',
      loadProjectFileBtn: 'Open saved project (.json)',
      invalidProjectFile: 'That file is not a valid MiP - kaavaeditori project file (.json).',
      currentRowLabel: 'Current round:',
      nextRowBtn: '+ Next rnd',
      highlightRowToggle: 'Highlight',
      saveWorkBtn: 'Save work',
      exportProjectBtn: 'Download .json',
      savedStatusText: ({ row }) => `Saved (Rnd ${row})`,
      autoSavedText: ({ row }) => `Auto-saved (Rnd ${row})`,
      backBtn: '← Back',
      goToEditorBtn: 'Open Designer →',
      backToStartTitle: 'Back to start page',
      step1Tab: 'Photo',
      step2Tab: 'Chart',
      step3Tab: 'Colors',
      step1Heading: '1. Photo — upload, crop & mirror',
      step2GarmentHeading: '2. Chart — garment & sizing',
      step2ChartHeading: 'Chart size & chain',
      step3ColorsHeading: '3. Colors — yarn colors & greyscale',
      step3DetailsHeading: 'Detail enhancement',
      mirrorPhotoBtn: '⇄ Mirror photo',
      nextToStep2Btn: 'Next: 2. Chart →',
      prevToStep1Btn: '← 1. Photo',
      nextToStep3Btn: 'Next: 3. Colors →',
      prevToStep2Btn: '← 2. Chart',
      appSubtitle: 'Turn any photo into a 2–4 color knitting chart with garment sizing (photo colors or greyscale)',
      downloadPng: 'Download Chart PNG',
      printPattern: 'Print Pattern',
      printAttribution: 'Created with MiP - kaavaeditori',

      // Section 1: Photo
      sectionPhoto: '1. Photo',
      dropzoneTitle: 'Choose a photo or drop it here',
      dropzoneHint: 'High-contrast photos work best for 2-color knitting',
      loadSampleBtn: 'Load sample photo (Nordic cat)',
      noImageLoaded: 'No image loaded',
      sampleName: 'Sample: Nordic cat',
      originalLabel: 'Original',
      cropHeading: 'Select area to zoom',
      resetCropBtn: 'Reset crop',
      cropHint: 'Drag directly on the photo to select any area. Drag inside to move or pull corners to resize.',
      cropInfoFull: 'Full photo',
      cropInfoArea: ({ w, h }) => `Selected area: ${w} × ${h} px`,
      invalidFileError: 'Please select a valid image file (PNG, JPG, WebP).',
      decodeError: 'Could not decode that image file.',

      // Section 2: Garment & Sizing
      sectionGarment: '2. Garment & Sizing',
      garmentTypeLabel: 'Garment type',
      sizePresetLabel: 'Size preset',
      placementLabel: 'Pattern area',
      yarnPresetLabel: 'Yarn weight (0–7)',
      needleRecLabel: 'Rec. needles',
      yarnCustom: 'Custom gauge',
      yarnLace: '0 – Lace · 1.5–2.25 mm',
      yarnSuperFine: '1 – Super Fine (Fingering / Sock) · 2.25–3.25 mm',
      yarnFine: '2 – Fine (Sport / Baby) · 3.25–3.75 mm',
      yarnLight: '3 – Light (DK) · 3.75–4.5 mm',
      yarnMedium: '4 – Medium (Worsted / Aran) · 4.5–5.5 mm',
      yarnBulky: '5 – Bulky (Chunky) · 5.5–8 mm',
      yarnSuperBulky: '6 – Super Bulky · 8–12 mm',
      yarnJumbo: '7 – Jumbo · 12.5+ mm',
      yarnInfoLabels: {
        needle: 'Needle size',
        gauge: 'Gauge (10 cm)',
        meterage: 'Length / 100 g',
        examples: 'Examples'
      },
      yarnGuideHeading: 'Yarn Weights (0–7)',
      yarnGuideIntro:
        'Pick the matching standard yarn weight in the designer to automatically set gauge, recommended needle size, cast-on stitches, and chart proportions:',
      yarnCatalogGuide: [
        {
          id: 'lace',
          title: '0 – Lace',
          description: 'Very fine yarn designed for airy lace knitting and delicate shawls.',
          needle: '1.5–2.25 mm',
          gauge: 'over 32 sts',
          meterage: 'typically over 600–800 m / 100 g',
          examples: 'Drops Lace, Malabrigo Lace'
        },
        {
          id: 'super_fine',
          title: '1 – Super Fine (Fingering / Light Fingering / Sock)',
          description: 'Thin yarn and the most popular weight for lightweight wool socks, shawls, and fine sweaters. Light Fingering sits at the thinner end of this class.',
          needle: '2.25–3.25 mm',
          gauge: '27–32 sts',
          meterage: 'approx. 350–450 m / 100 g',
          examples: 'Novita Venla, Drops Flora, Filcolana Arwetta, Tukuwool Fingering'
        },
        {
          id: 'fine',
          title: '2 – Fine (Sport / Baby)',
          description: 'Light all-purpose yarn ideal for baby knits, mittens, lighter sweaters, and crisp stranded colorwork.',
          needle: '3.25–3.75 mm',
          gauge: '23–26 sts',
          meterage: 'approx. 280–350 m / 100 g',
          examples: 'Drops Baby Merino, Sandnes Garn Babyull Lanett, Novita Nalle (between Sport and DK)'
        },
        {
          id: 'light',
          title: '3 – Light (DK / Double Knitting / Light Worsted)',
          description: 'Versatile medium-light yarn ("double knitting") widely used for sweaters, beanies, and children’s garments.',
          needle: '3.75–4.5 mm',
          gauge: '21–24 sts',
          meterage: 'approx. 200–280 m / 100 g',
          examples: 'Drops Merino Extra Fine, Sandnes Garn Double Sunday, Novita Wonder Wool DK'
        },
        {
          id: 'medium',
          title: '4 – Medium (Worsted / Aran / Afghan)',
          description: 'Classic medium to slightly heavier wool — Finland’s most popular everyday weight ("7 Veljestä weight"). Aran is slightly thicker than Worsted.',
          needle: '4.5–5.5 mm',
          gauge: '16–20 sts',
          meterage: 'approx. 150–210 m / 100 g',
          examples: 'Novita 7 Veljestä, Drops Nepal, Sandnes Garn Peer Gynt, Istex Léttlopi'
        },
        {
          id: 'bulky',
          title: '5 – Bulky (Chunky / Craft / Rug)',
          description: 'Thick yarn for quick knits such as cozy beanies, cowls, warm sweaters, and slippers.',
          needle: '5.5–8 mm',
          gauge: '12–15 sts',
          meterage: 'approx. 100–140 m / 100 g',
          examples: 'Novita Isoveli, Drops Andes, Istex Álafosslopi'
        },
        {
          id: 'super_bulky',
          title: '6 – Super Bulky (Super Chunky / Roving)',
          description: 'Very thick yarn for fast oversized accessories, throws, and chunky winter knits.',
          needle: '8–12 mm',
          gauge: '7–11 sts',
          meterage: 'approx. 50–100 m / 100 g',
          examples: 'Drops Snow (formerly Eskimo), Novita Hygge Wool'
        },
        {
          id: 'jumbo',
          title: '7 – Jumbo',
          description: 'Extremely thick yarn (often roving or tube yarn) knitted with giant needles or arm knitting.',
          needle: '12.5 mm and larger',
          gauge: '6 sts or fewer',
          meterage: 'under 50 m / 100 g',
          examples: ''
        }
      ],
      coarseYarnHint: ' · Thick yarn: bold, simple shapes work best',
      gaugeStitchesLabel: 'Stitches / 10 cm',
      gaugeRowsLabel: 'Rows / 10 cm',
      syncWidthLabel: 'Auto-match chart width to garment area',

      // Section 3: Chart & Colors
      sectionChart: '3. Chart & Colors',
      colorCountLabel: 'Yarn colors',
      color2: '2 colors (Beginner)',
      color3: '3 colors (Intermediate)',
      color4: '4 colors (Advanced)',
      chartWidthLabel: 'Chart width (stitches)',
      repeatCountLabel: 'Repeat chain (copies)',
      repeatGapLabel: 'Gap between copies (sts)',
      colorModePhoto: 'Photo colors',
      colorModeGreyscale: 'Greyscale',
      switchToGreyscaleBtn: 'Switch to greyscale',
      switchToPhotoColorsBtn: 'Use photo colors',
      customYarnsHeading: 'Custom yarn colors',
      resetYarnColorsBtn: 'Reset default colors',
      woolPresetsLabel: ({ code }) => `Quick wool shades for ${code} (or click any swatch):`,
      woolPresets: [
        { hex: '#f5f1e8', name: 'Natural cream' },
        { hex: '#c5bfb5', name: 'Light grey' },
        { hex: '#68645e', name: 'Dark grey' },
        { hex: '#23211f', name: 'Charcoal' },
        { hex: '#20344d', name: 'Navy blue' },
        { hex: '#537692', name: 'Denim blue' },
        { hex: '#2b4d3f', name: 'Forest green' },
        { hex: '#7f9a83', name: 'Sage green' },
        { hex: '#d49a3a', name: 'Ochre / mustard' },
        { hex: '#b8532a', name: 'Rust / terracotta' },
        { hex: '#8b2635', name: 'Berry red' },
        { hex: '#b57a84', name: 'Dusty rose' }
      ],
      yarnSwatchHint: 'Click any color swatch to customize that yarn.',
      thresholdLabel: 'Light / Dark balance',
      contrastLabel: 'Contrast',
      sharpenLabel: 'Sharpening (edges)',
      localDetailLabel: 'Local detail (shadows & light)',
      autoLevelsLabel: 'Auto-levels (stretch contrast)',
      despeckleLabel: 'Clean up stray single stitches',
      invertLabel: 'Invert light & dark yarns',
      ditherLabel: 'Smooth shading (dithering)',
      trueGaugeLabel: 'Show true knit stitch proportions',
      gridLinesLabel: 'Show grid lines & numbers',
      showRowGuideLabel: 'Show & print row-by-row yarn guide',

      // Row-by-row yarn guide
      rowGuideHeading: 'Row-by-Row Yarn Guide (in the round)',
      rowGuideSubtitle:
        'Read bottom-to-top and right-to-left. Bracketed codes at the start of each round show which yarns are used on that round.',
      downloadTxtBtn: 'Download Text Guide (.txt)',
      roundPrefix: 'Rnd',
      yarnsLegendPrefix: 'Abbreviations:',
      txtGuideHeader: 'MIP - KAAVAEDITORI — ROW-BY-ROW YARN GUIDE (IN THE ROUND)',

      // Summary & Chart area
      garmentNotesSummary: 'Starting knitting notes for this garment',
      knittingChartHeading: 'Knitting Chart (preview)',
      chartMetaEmpty: 'Load a photo (or click "Load sample photo") to generate your stitch chart.',
      brushLabel: 'Touch-up brush:',
      resetEditsBtn: 'Reset manual edits',
      emptyTitle: 'Your knitting chart will appear here',
      emptySubtitle:
        'Upload any photo on the left, or try the built-in Nordic cat sample to explore how gauge, sizing, and colors work.',
      chartTipHtml:
        'Tip: Knitting charts are read from <strong>bottom to top</strong> and <strong>right to left</strong> (for knitting in the round). Click or drag on any stitch to touch up stray pixels!',
      paintWithPrefix: 'Paint with',

      // Units & dynamic strings
      stsUnit: 'sts',
      rowsUnit: 'rows',
      stitchesWord: 'stitches',
      rowsWord: 'rows',
      colorsWord: 'yarn colors',
      placementPrefix: 'Placement',
      gaugeBadge: ({ sts, rows, needle }) =>
        needle ? `${sts} sts × ${rows} rows / 10 cm · needles ${needle}` : `${sts} sts × ${rows} rows / 10 cm`,
      chartMetaLine: ({ cols, rows, widthCm, heightCm, colorCount }) =>
        `${cols} stitches × ${rows} rows (~${widthCm} × ${heightCm} cm) · ${colorCount} yarn colors`,
      chainSummary: ({ repeatCount, motifCols, gap }) =>
        ` · chain: ${repeatCount} × ${motifCols} sts${gap > 0 ? ` (gap ${gap} sts)` : ''}`,
      fitWarning: ({ rows, maxRows }) =>
        ` · Note: ${rows} rows exceeds typical ${maxRows}-row pattern zone (consider narrowing chart width)`,
      exportSubtitle: ({ cols, rows, widthCm, heightCm, castOn, sts, rowsGauge, yarnName, needle }) =>
        `Chart: ${cols} sts × ${rows} rows (~${widthCm} × ${heightCm} cm) | Cast on: ${castOn} sts | ${yarnName ? `${yarnName} | ` : ''}Gauge: ${sts} sts × ${rowsGauge} rows / 10 cm${needle ? ` | Needles: ${needle}` : ''}`,
      exportFooter:
        'Read knitting chart from bottom to top and right to left (working in the round).',

      // Yarn palette names & short codes for row-by-row guide
      palette: {
        2: ['Dark yarn (CC)', 'Light yarn (MC)'],
        3: ['Dark yarn', 'Mid grey yarn', 'Light yarn'],
        4: ['Darkest yarn', 'Dark grey yarn', 'Light grey yarn', 'Lightest yarn']
      },
      photoPalette: {
        2: ['Contrast yarn (CC)', 'Main yarn (MC)'],
        3: ['Color 1', 'Color 2', 'Color 3'],
        4: ['Color 1', 'Color 2', 'Color 3', 'Color 4']
      },
      paletteCodes: {
        2: ['CC', 'MC'],
        3: ['C1', 'C2', 'C3'],
        4: ['C1', 'C2', 'C3', 'C4']
      },

      // Garments
      garments: {
        beanie: {
          name: 'Beanie (Pipo)',
          circumferenceLabel: 'Head circumference (cm)',
          heightLabel: 'Total hat height (cm)',
          sizes: {
            child: 'Child',
            adult_s: 'Adult S',
            adult_m: 'Adult M',
            adult_l: 'Adult L'
          },
          placements: {
            front_panel: 'Front motif (~half hat)',
            full_band: 'Full circumference band'
          }
        },
        mittens: {
          name: 'Mittens (Lapaset)',
          circumferenceLabel: 'Palm circumference (cm)',
          heightLabel: 'Hand length wrist-to-tip (cm)',
          sizes: {
            child: 'Child (6–9y)',
            adult_s: 'Adult S',
            adult_m: 'Adult M',
            adult_l: 'Adult L'
          },
          placements: {
            back_of_hand: 'Back of hand (half round)',
            full_round: 'Full mitten round'
          }
        },
        socks: {
          name: 'Wool Socks (leg motif)',
          circumferenceLabel: 'Leg / ankle circumference (cm)',
          heightLabel: 'Leg height to heel (cm)',
          sizes: {
            child: 'Child (EU 28–33)',
            adult_s: 'Adult S (EU 36–38)',
            adult_m: 'Adult M (EU 39–41)',
            adult_l: 'Adult L (EU 42–45)'
          },
          placements: {
            full_leg: 'Full leg round (chain / wrap)',
            front_leg: 'Front of leg (half round)'
          }
        },
        shirt: {
          name: 'Woolen Shirt / Sweater (Villapaita)',
          circumferenceLabel: 'Finished chest (cm)',
          heightLabel: 'Body length hem-to-shoulder (cm)',
          sizes: {
            child: 'Child (~128 cm)',
            adult_s: 'Adult S',
            adult_m: 'Adult M',
            adult_l: 'Adult L',
            adult_xl: 'Adult XL'
          },
          placements: {
            chest_motif: 'Centered chest motif',
            full_front: 'Full front panel (half body)',
            full_round: 'Full body round'
          }
        }
      },

      // Garment stat boxes & notes builders
      garmentStats: {
        beanie: (d) => [
          {
            label: 'Cast-on stitches',
            value: `${d.castOnStitches} sts`,
            sub: `~${d.knittedCircumferenceCm.toFixed(1)} cm knitted (8% ease)`
          },
          {
            label: 'Ribbing (2×2)',
            value: `${d.ribbingRows} rows`,
            sub: `~${d.ribbingCm} cm brim`
          },
          {
            label: 'Pattern zone',
            value: `${d.targetChartStitches} × ${d.motifHeightRows}`,
            sub: 'stitches wide × rows tall'
          },
          {
            label: 'Crown decreases',
            value: `${d.crownRows} rows`,
            sub: `4 sections of ${d.crownSectionSts} sts`
          }
        ],
        mittens: (d) => [
          {
            label: 'Cast-on stitches',
            value: `${d.castOnStitches} sts`,
            sub: `${d.perNeedle} sts per DPN (4 needles)`
          },
          {
            label: 'Wrist cuff (2×2)',
            value: `${d.cuffRows} rows`,
            sub: `~${d.cuffCm} cm ribbed cuff`
          },
          {
            label: 'Pattern zone',
            value: `${d.targetChartStitches} × ${d.handBodyRows}`,
            sub: 'stitches wide × hand rows'
          },
          {
            label: 'Thumb opening',
            value: `${d.thumbStitches} sts`,
            sub: `after ~${d.thumbStartRows} rows past cuff`
          }
        ],
        socks: (d) => [
          {
            label: 'Cast-on stitches',
            value: `${d.castOnStitches} sts`,
            sub: `${d.perNeedle} sts per DPN (4 needles)`
          },
          {
            label: 'Top ribbing (2×2)',
            value: `${d.cuffRows} rows`,
            sub: `~${d.cuffCm} cm cuff`
          },
          {
            label: 'Leg pattern zone',
            value: `${d.targetChartStitches} × ${d.legPatternRows}`,
            sub: 'stitches wide × leg rows'
          },
          {
            label: 'Heel flap',
            value: `${d.heelStitches} sts`,
            sub: 'on back 2 needles after leg'
          }
        ],
        shirt: (d) => [
          {
            label: 'Body cast-on',
            value: `${d.castOnStitches} sts`,
            sub: `${d.frontPanelSts} sts front + ${d.frontPanelSts} sts back`
          },
          {
            label: 'Hem ribbing',
            value: `${d.hemRibRows} rows`,
            sub: `~${d.hemRibCm} cm bottom rib`
          },
          {
            label: 'Body to underarm',
            value: `${d.bodyToUnderarmRows} rows`,
            sub: `~${d.bodyToUnderarmCm} cm before split`
          },
          {
            label: 'Pattern zone',
            value: `${d.targetChartStitches} × ${d.motifHeightRows}`,
            sub: 'stitches wide × available rows'
          }
        ]
      },

      garmentNotes: {
        beanie: (d) => [
          `Cast on ${d.castOnStitches} stitches in the round (divisible by 4 for 2×2 ribbing and 4-point crown shaping).`,
          `Knit ${d.ribbingRows} rounds of ribbing (~${d.ribbingCm} cm), then work your colorwork chart over the next ~${d.motifHeightRows} rounds.`,
          `For a single front motif, center the ${d.targetChartStitches}-stitch chart on the front and knit the remaining ${d.castOnStitches - d.targetChartStitches} stitches in your main color.`,
          `Begin crown decreases about ${d.crownCm} cm (${d.crownRows} rows) before total height (${d.heightCm} cm), decreasing 4 stitches every other round.`
        ],
        mittens: (d) => [
          `Cast on ${d.castOnStitches} stitches (${d.perNeedle} stitches on each of 4 double-pointed needles).`,
          `Knit ${d.cuffRows} rounds (~${d.cuffCm} cm) of ribbing for a warm cuff, then start the hand chart.`,
          `Around row ${d.thumbStartRows} of the hand, place ${d.thumbStitches} stitches on waste yarn for the thumb opening (right side for right mitten, left side for left mitten).`,
          `When ~${d.tipCm} cm (${d.tipRows} rows) remain, shape the mitten tip with decreases at both sides until 8 stitches remain.`
        ],
        socks: (d) => [
          `Cast on ${d.castOnStitches} stitches (${d.perNeedle} stitches on each of 4 double-pointed needles).`,
          `Knit ${d.cuffRows} rounds (~${d.cuffCm} cm) of 2×2 ribbing at the cuff before starting the leg motif.`,
          d.widthRatio >= 1
            ? `Your full ${d.targetChartStitches}-stitch leg round is available — try increasing "Repeat chain (copies)" (e.g. 3–4) to wrap a repeating band of small motifs all around the sock leg!`
            : `Center your ${d.targetChartStitches}-stitch chart on the front of the sock leg and knit the back ${d.castOnStitches - d.targetChartStitches} stitches in your main color.`,
          `Once the leg reaches ~${d.heightCm} cm (~${d.legPatternRows} rows past ribbing), work the heel flap across ${d.heelStitches} stitches on the back 2 needles.`
        ],
        shirt: (d) => [
          `Cast on ${d.castOnStitches} stitches for a seamless body knitted in the round (${d.frontPanelSts} stitches each for front and back; preset chest sizes already include ~6–8 cm ease).`,
          `Knit ${d.hemRibRows} rounds (~${d.hemRibCm} cm) of hem ribbing before starting the main body.`,
          d.widthRatio < 0.5
            ? `Center your ${d.targetChartStitches}-stitch chest motif on the front panel with ~${d.sideMarginSts} main-color stitches on each side.`
            : `Your ${d.targetChartStitches}-stitch chart spans ${d.widthRatio === 0.5 ? 'the full front panel' : 'the full circumference of the sweater'}.`,
          `Work ~${d.bodyToUnderarmRows} rows (~${d.bodyToUnderarmCm} cm) to the underarm before splitting for sleeves or joining a round yoke.`
        ]
      },

      // Guide page content (English)
      guideHeading: 'User Guide',
      guideSubtitle: 'How to turn a photo into a knitting chart and yarn guide with MiP - kaavaeditori',
      guideSections: [
        {
          title: '1. Getting started & choosing a photo',
          items: [
            'Drop any photo into the upload box (or click to browse your device). You can also test everything immediately with "Load sample photo (Nordic cat)".',
            'High-contrast photos where the main subject stands out clearly from the background give the sharpest 2-color charts.',
            'Drag directly on the photo preview to freely select any area to enlarge — you can also move the orange selection box or drag its corners to resize so eyes, ears, and outlines get as many stitches as possible.'
          ]
        },
        {
          title: '2. Garment sizing & yarn gauge',
          items: [
            'Choose your garment type (Beanie, Mittens, Wool Socks, or Woolen Shirt / Sweater), size preset, and pattern placement area.',
            'Enter your yarn gauge (stitches & rows per 10 cm) or pick a preset such as Worsted / 7 Veljestä (18 sts × 26 rows).',
            'Because knit stitches are wider than they are tall, the app automatically calculates the row count using your gauge ratio so the finished knitted picture keeps its real proportions.',
            'Want a smaller motif repeated as a chain all around a sock leg, beanie, or sweater? Pick a full-circumference placement, increase "Repeat chain (copies)" (e.g. 3–6), and adjust the stitch gap between motifs.'
          ]
        },
        {
          title: '3. Colors & detail enhancement',
          items: [
            'By default the chart automatically extracts 2–4 dominant colors directly from your photo (maximum 4 colors). Click "Switch to greyscale" anytime for classic greyscale, or click any color swatch to customize a yarn color.',
            'Light / Dark balance adjusts how much dark yarn is used, while Contrast and Auto-levels boost flat phone photos.',
            'Sharpening crisps up outlines and eyes; Local detail reveals fine features across both shadows and bright highlights.',
            'Clean up stray single stitches automatically removes isolated 1-stitch noise dots that are tedious to knit.'
          ]
        },
        {
          title: '4. Reading & touching up the chart',
          items: [
            'Charts for knitting in the round are always read bottom-to-top (Round 1 at the bottom) and right-to-left (stitch 1 on the right edge).',
            'Thicker grid lines every 5 stitches and every 5 rows help you count quickly without losing your place.',
            'Click or drag directly on any stitch using the Touch-up brush to tidy stray pixels. Click "Reset manual edits" anytime to restore the generated chart.',
            'Knitting tip: if a single yarn color runs more than 5–6 stitches in a row, catch/trap the unused yarn on the back to prevent loose floats.'
          ]
        },
        {
          title: '5. Row-by-row yarn guide, printing & saving',
          items: [
            'The Row-by-Row Yarn Guide lists every round using short yarn codes (e.g. "Rnd 6 [CC, MC] 22 MC, 6 CC, 20 MC"). The bracketed codes show at a glance which yarns are needed on that round.',
            'Click "Print Pattern" to print or save as PDF — the printout includes the MiP logo at the top, garment sizing, the crisp knitting chart image, and the row-by-row guide with pen checkboxes on its own page.',
            'You can also save the chart as a PNG ("Download Chart PNG"), export the row list as plain text (".txt"), or save your active knitting round in the browser or as a ".json" project file.',
            'Privacy: All photo processing runs 100% locally in your browser — no photos or data are ever sent to any server.',
            'Copyright & trademarks: Only use photos you have permission to use (especially if sharing or selling finished charts or knitted items). Yarn brand names in the Yarn Weights guide are trademarks of their respective owners and listed purely as weight examples.'
          ]
        }
      ],

      // Footer & Copyright
      footerInfoHtml:
        '<strong>MiP - kaavaeditori</strong> — 100% browser-based, runs offline with zero dependencies. See <code>README.md</code> and <code>docs/LEARNING_GUIDE.md</code> to learn how it works.',
      copyrightText: '© 2026 MIP — MiP - kaavaeditori. All rights reserved.'
    },

    sv: {
      appName: 'MiP - kaavaeditori',
      pageTitle: 'MiP - kaavaeditori — Från foto till stickmönster',
      languageLabel: 'Språk',
      startLead:
        'Omvandla ett foto till ett 2–4-färgs stickdiagram för mössor, vantar, yllesockor och ylletröjor — i bildens egna färger eller gråskala.',
      startDesignBtn: 'Börja skapa mönster',
      openGuideBtn: 'Användarguide',
      resumeSavedHeading: 'Spara projekt hittades',
      resumeFromRowBtn: ({ row }) => `Fortsätt från varv ${row} →`,
      resumeMeta: ({ garment, cols, rows, row }) =>
        `${garment} (${cols} m × ${rows} v) · På varv ${row} / ${rows}`,
      clearSavedBtn: 'Rensa sparat',
      loadProjectFileBtn: 'Öppna sparat projekt (.json)',
      invalidProjectFile: 'Filen är inte en giltig MiP - kaavaeditori projektfil (.json).',
      currentRowLabel: 'Aktuellt varv:',
      nextRowBtn: '+ Nästa varv',
      highlightRowToggle: 'Markera',
      saveWorkBtn: 'Spara arbete',
      exportProjectBtn: 'Ladda ner .json',
      savedStatusText: ({ row }) => `Sparat (Varv ${row})`,
      autoSavedText: ({ row }) => `Autosparat (Varv ${row})`,
      backBtn: '← Tillbaka',
      goToEditorBtn: 'Öppna designern →',
      backToStartTitle: 'Till startsidan',
      step1Tab: 'Foto',
      step2Tab: 'Diagram',
      step3Tab: 'Färger',
      step1Heading: '1. Foto — ladda, beskär och spegelvänd',
      step2GarmentHeading: '2. Diagram — plagg och storlek',
      step2ChartHeading: 'Diagramstorlek och bård',
      step3ColorsHeading: '3. Färger — garnfärger och gråskala',
      step3DetailsHeading: 'Detaljjustering',
      mirrorPhotoBtn: '⇄ Spegelvänd',
      nextToStep2Btn: 'Nästa: 2. Diagram →',
      prevToStep1Btn: '← 1. Foto',
      nextToStep3Btn: 'Nästa: 3. Färger →',
      prevToStep2Btn: '← 2. Diagram',
      appSubtitle: 'Omvandla ett foto till ett 2–4-färgs stickdiagram med storleksberäkning (bildens färger eller gråskala)',
      downloadPng: 'Ladda ner diagram PNG',
      printPattern: 'Skriv ut mönster',
      printAttribution: 'Skapad med MiP - kaavaeditori',

      // Section 1: Photo
      sectionPhoto: '1. Foto',
      dropzoneTitle: 'Välj ett foto eller släpp det här',
      dropzoneHint: 'Bilder med tydlig kontrast ger bäst resultat i 2-färgsstickning',
      loadSampleBtn: 'Ladda exempelbild (Nordisk katt)',
      noImageLoaded: 'Ingen bild laddad',
      sampleName: 'Exempel: Nordisk katt',
      originalLabel: 'Originalbild',
      cropHeading: 'Välj område att förstora',
      resetCropBtn: 'Återställ beskärning',
      cropHint: 'Dra direkt på bilden för att markera valfritt område. Dra inuti för att flytta eller i hörnen för att ändra storlek.',
      cropInfoFull: 'Hela bilden',
      cropInfoArea: ({ w, h }) => `Valt område: ${w} × ${h} px`,
      invalidFileError: 'Välj en giltig bildfil (PNG, JPG, WebP).',
      decodeError: 'Det gick inte att läsa bildfilen.',

      // Section 2: Garment & Sizing
      sectionGarment: '2. Plagg och storlek',
      garmentTypeLabel: 'Plaggtyp',
      sizePresetLabel: 'Storlek',
      placementLabel: 'Mönsterområde',
      yarnPresetLabel: 'Garntjocklek (0–7)',
      needleRecLabel: 'Rek. stickor',
      yarnCustom: 'Egen stickfasthet',
      yarnLace: '0 – Lace (Spetsgarn) · 1,5–2,25 mm',
      yarnSuperFine: '1 – Super Fine (Fingering / Sock) · 2,25–3,25 mm',
      yarnFine: '2 – Fine (Sport / Baby) · 3,25–3,75 mm',
      yarnLight: '3 – Light (DK) · 3,75–4,5 mm',
      yarnMedium: '4 – Medium (Worsted / Aran / 7 Bröder) · 4,5–5,5 mm',
      yarnBulky: '5 – Bulky (Chunky) · 5,5–8 mm',
      yarnSuperBulky: '6 – Super Bulky · 8–12 mm',
      yarnJumbo: '7 – Jumbo · 12,5+ mm',
      yarnInfoLabels: {
        needle: 'Rek. stickor',
        gauge: 'Stickfasthet (10 cm)',
        meterage: 'Löplängd',
        examples: 'Exempel'
      },
      yarnGuideHeading: 'Garntjocklekar (0–7)',
      yarnGuideIntro:
        'Välj rätt standardklass i designern så beräknas stickstorlek, maskantal och diagramproportioner automatiskt för ditt garn:',
      yarnCatalogGuide: [
        {
          id: 'lace',
          title: '0 – Lace (Spetsgarn)',
          description: 'Mycket tunt garn avsett för luftig spetsstickning och lätta sjalar.',
          needle: '1,5–2,25 mm',
          gauge: 'över 32 m',
          meterage: 'vanligen över 600–800 m / 100 g',
          examples: 'Drops Lace, Malabrigo Lace'
        },
        {
          id: 'super_fine',
          title: '1 – Super Fine (Fingering / Light Fingering / Sock)',
          description: 'Tunt garn som är den populäraste tjockleken för tunna yllesockor, sjalar och lätta tröjor. Light Fingering ligger i den tunnare delen av klassen.',
          needle: '2,25–3,25 mm',
          gauge: '27–32 m',
          meterage: 'ca 350–450 m / 100 g',
          examples: 'Novita Venla, Drops Flora, Filcolana Arwetta, Tukuwool Fingering'
        },
        {
          id: 'fine',
          title: '2 – Fine (Sport / Baby)',
          description: 'Tunnare allroundgarn som passar för babyplagg, vantar, tunnare tröjor och flerfärgsstickning.',
          needle: '3,25–3,75 mm',
          gauge: '23–26 m',
          meterage: 'ca 280–350 m / 100 g',
          examples: 'Drops Baby Merino, Sandnes Garn Babyull Lanett, Novita Nalle (mellan Sport och DK)'
        },
        {
          id: 'light',
          title: '3 – Light (DK / Double Knitting / Light Worsted)',
          description: 'Mångsidigt medeltjockt garn ("double knitting") som är mycket vanligt i tröjor, mössor och barnkläder.',
          needle: '3,75–4,5 mm',
          gauge: '21–24 m',
          meterage: 'ca 200–280 m / 100 g',
          examples: 'Drops Merino Extra Fine, Sandnes Garn Double Sunday, Novita Wonder Wool DK'
        },
        {
          id: 'medium',
          title: '4 – Medium (Worsted / Aran / Afghan)',
          description: 'Medeltjockt till något tjockare garn och Finlands mest populära bastjocklek ("7 Bröder-tjocklek"). Aran är något tjockare än Worsted.',
          needle: '4,5–5,5 mm',
          gauge: '16–20 m',
          meterage: 'ca 150–210 m / 100 g',
          examples: 'Novita 7 Veljestä / 7 Bröder, Drops Nepal, Sandnes Garn Peer Gynt, Istex Léttlopi'
        },
        {
          id: 'bulky',
          title: '5 – Bulky (Chunky / Craft / Rug)',
          description: 'Tjockt garn för snabbstickade plagg som rejäla mössor, halsvärmare, varma tröjor och tofflor.',
          needle: '5,5–8 mm',
          gauge: '12–15 m',
          meterage: 'ca 100–140 m / 100 g',
          examples: 'Novita Isoveli, Drops Andes, Istex Álafosslopi'
        },
        {
          id: 'super_bulky',
          title: '6 – Super Bulky (Super Chunky / Roving)',
          description: 'Mycket tjockt garn för snabba stora accessoarer, plädar och kraftiga vinterplagg.',
          needle: '8–12 mm',
          gauge: '7–11 m',
          meterage: 'ca 50–100 m / 100 g',
          examples: 'Drops Snow (tidigare Eskimo), Novita Hygge Wool'
        },
        {
          id: 'jumbo',
          title: '7 – Jumbo',
          description: 'Extremt tjockt garn (ofta förgarn eller tubgarn) som stickas med jättestickor eller armstickning.',
          needle: '12,5 mm och större',
          gauge: '6 m eller färre',
          meterage: 'under 50 m / 100 g',
          examples: ''
        }
      ],
      coarseYarnHint: ' · Tjockt garn: tydliga, enkla former fungerar bäst',
      gaugeStitchesLabel: 'Maskor / 10 cm',
      gaugeRowsLabel: 'Varv / 10 cm',
      syncWidthLabel: 'Anpassa diagrammets bredd automatiskt till plagget',

      // Section 3: Chart & Colors
      sectionChart: '3. Diagram och färger',
      colorCountLabel: 'Antal garnfärger',
      color2: '2 färger (Nybörjare)',
      color3: '3 färger (Medel)',
      color4: '4 färger (Avancerad)',
      chartWidthLabel: 'Diagrambredd (maskor)',
      repeatCountLabel: 'Upprepning / bård (st)',
      repeatGapLabel: 'Mellanrum mellan motiv (m)',
      colorModePhoto: 'Bildens färger',
      colorModeGreyscale: 'Gråskala',
      switchToGreyscaleBtn: 'Byt till gråskala',
      switchToPhotoColorsBtn: 'Använd bildens färger',
      customYarnsHeading: 'Egna garnfärger',
      resetYarnColorsBtn: 'Återställ standardfärger',
      woolPresetsLabel: ({ code }) => `Snabbval för ${code} (eller klicka på en färgruta):`,
      woolPresets: [
        { hex: '#f5f1e8', name: 'Naturvit' },
        { hex: '#c5bfb5', name: 'Ljusgrå' },
        { hex: '#68645e', name: 'Mörkgrå' },
        { hex: '#23211f', name: 'Kolsvart' },
        { hex: '#20344d', name: 'Marinblå' },
        { hex: '#537692', name: 'Jeansblå' },
        { hex: '#2b4d3f', name: 'Skogsgrön' },
        { hex: '#7f9a83', name: 'Salvia' },
        { hex: '#d49a3a', name: 'Ockra / senap' },
        { hex: '#b8532a', name: 'Rost / terrakotta' },
        { hex: '#8b2635', name: 'Lingonröd' },
        { hex: '#b57a84', name: 'Ljung / gammelrosa' }
      ],
      yarnSwatchHint: 'Klicka på en färgruta för att justera garnfärgen.',
      thresholdLabel: 'Ljus / mörk balans',
      contrastLabel: 'Kontrast',
      sharpenLabel: 'Skärpa (konturer)',
      localDetailLabel: 'Lokal detaljskärpa (skuggor & ljus)',
      autoLevelsLabel: 'Automatiska nivåer (Auto-levels)',
      despeckleLabel: 'Rensa ensamma störningsmaskor',
      invertLabel: 'Byt plats på ljust och mörkt garn',
      ditherLabel: 'Mjuk skuggning (rastrering)',
      trueGaugeLabel: 'Visa verkliga maskproportioner',
      gridLinesLabel: 'Visa rutnät och numrering',
      showRowGuideLabel: 'Visa & skriv ut varv-för-varv-garnlista',

      // Row-by-row yarn guide
      rowGuideHeading: 'Varv-för-varv-garnlista (rundstickning)',
      rowGuideSubtitle:
        'Läses nerifrån och upp samt från höger till vänster. Inom hakparenteser visas vilka garner som används på respektive varv.',
      downloadTxtBtn: 'Ladda ner textguide (.txt)',
      roundPrefix: 'Varv',
      yarnsLegendPrefix: 'Förkortningar:',
      txtGuideHeader: 'MIP - KAAVAEDITORI — VARV-FÖR-VARV-GARNLISTA (RUNDSTICKNING)',

      // Summary & Chart area
      garmentNotesSummary: 'Startinstruktioner för detta plagg',
      knittingChartHeading: 'Stickdiagram (förhandsgranskning)',
      chartMetaEmpty: 'Ladda ett foto (eller klicka på "Ladda exempelbild") för att skapa ditt stickdiagram.',
      brushLabel: 'Retuschpensel:',
      resetEditsBtn: 'Återställ ändringar',
      emptyTitle: 'Ditt stickdiagram visas här',
      emptySubtitle:
        'Ladda upp valfritt foto till vänster eller testa exempelbilden Nordisk katt för att utforska stickfasthet, storlekar och färger.',
      chartTipHtml:
        'Tips: Stickdiagram läses <strong>nerifrån och upp</strong> samt <strong>från höger till vänster</strong> (vid rundstickning). Klicka eller dra på valfri maska för att finjustera enstaka rutor!',
      paintWithPrefix: 'Måla med:',

      // Units & dynamic strings
      stsUnit: 'm',
      rowsUnit: 'v',
      stitchesWord: 'maskor',
      rowsWord: 'varv',
      colorsWord: 'garnfärger',
      placementPrefix: 'Placering',
      gaugeBadge: ({ sts, rows, needle }) =>
        needle ? `${sts} m × ${rows} v / 10 cm · stickor ${needle}` : `${sts} m × ${rows} v / 10 cm`,
      chartMetaLine: ({ cols, rows, widthCm, heightCm, colorCount }) =>
        `${cols} maskor × ${rows} varv (~${widthCm} × ${heightCm} cm) · ${colorCount} garnfärger`,
      chainSummary: ({ repeatCount, motifCols, gap }) =>
        ` · bård: ${repeatCount} × ${motifCols} m${gap > 0 ? ` (mellanrum ${gap} m)` : ''}`,
      fitWarning: ({ rows, maxRows }) =>
        ` · Obs: ${rows} varv överskrider typiskt ${maxRows} varv för mönsterområdet (prova att minska bredden)`,
      exportSubtitle: ({ cols, rows, widthCm, heightCm, castOn, sts, rowsGauge, yarnName, needle }) =>
        `Diagram: ${cols} m × ${rows} v (~${widthCm} × ${heightCm} cm) | Uppläggning: ${castOn} m | ${yarnName ? `${yarnName} | ` : ''}Stickfasthet: ${sts} m × ${rowsGauge} v / 10 cm${needle ? ` | Stickor: ${needle}` : ''}`,
      exportFooter:
        'Läs stickdiagrammet nerifrån och upp samt från höger till vänster (rundstickning).',

      // Yarn palette names & short codes
      palette: {
        2: ['Mörkt garn (MF)', 'Ljust garn (BF)'],
        3: ['Mörkt garn', 'Mellangrått garn', 'Ljust garn'],
        4: ['Mörkast garn', 'Mörkgrått garn', 'Ljusgrått garn', 'Ljusast garn']
      },
      photoPalette: {
        2: ['Mönsterfärg (MF)', 'Bottenfärg (BF)'],
        3: ['Färg 1', 'Färg 2', 'Färg 3'],
        4: ['Färg 1', 'Färg 2', 'Färg 3', 'Färg 4']
      },
      paletteCodes: {
        2: ['MF', 'BF'],
        3: ['F1', 'F2', 'F3'],
        4: ['F1', 'F2', 'F3', 'F4']
      },

      // Garments
      garments: {
        beanie: {
          name: 'Mössa',
          circumferenceLabel: 'Huvudomfång (cm)',
          heightLabel: 'Mössans höjd (cm)',
          sizes: {
            child: 'Barn',
            adult_s: 'Vuxen S',
            adult_m: 'Vuxen M',
            adult_l: 'Vuxen L'
          },
          placements: {
            front_panel: 'Frontmotiv (~halva mössan)',
            full_band: 'Hela omkretsen (bård)'
          }
        },
        mittens: {
          name: 'Vantar',
          circumferenceLabel: 'Handflateomfång (cm)',
          heightLabel: 'Handlängd handled till topp (cm)',
          sizes: {
            child: 'Barn (6–9 år)',
            adult_s: 'Vuxen S',
            adult_m: 'Vuxen M',
            adult_l: 'Vuxen L'
          },
          placements: {
            back_of_hand: 'Ovansidan av handen (halva varvet)',
            full_round: 'Hela vantens omkrets'
          }
        },
        socks: {
          name: 'Yllesockor (mönster på skaftet)',
          circumferenceLabel: 'Skaft- / vristomfång (cm)',
          heightLabel: 'Skaftets höjd till häl (cm)',
          sizes: {
            child: 'Barn (EU 28–33)',
            adult_s: 'Vuxen S (EU 36–38)',
            adult_m: 'Vuxen M (EU 39–41)',
            adult_l: 'Vuxen L (EU 42–45)'
          },
          placements: {
            full_leg: 'Hela skaftets omkrets (bård / kedja)',
            front_leg: 'Skaftets framsida (halva varvet)'
          }
        },
        shirt: {
          name: 'Ylletröja',
          circumferenceLabel: 'Färdig bröstvidd (cm)',
          heightLabel: 'Längd nederkant till axel (cm)',
          sizes: {
            child: 'Barn (~128 cm)',
            adult_s: 'Vuxen S',
            adult_m: 'Vuxen M',
            adult_l: 'Vuxen L',
            adult_xl: 'Vuxen XL'
          },
          placements: {
            chest_motif: 'Centrerat bröstmotiv',
            full_front: 'Hela framstycket (halva bålen)',
            full_round: 'Hela bålens omkrets'
          }
        }
      },

      // Garment stat boxes & notes
      garmentStats: {
        beanie: (d) => [
          {
            label: 'Uppläggningsmaskor',
            value: `${d.castOnStitches} m`,
            sub: `~${d.knittedCircumferenceCm.toFixed(1)} cm stickad (8 % töjmån)`
          },
          {
            label: 'Resår (2×2)',
            value: `${d.ribbingRows} v`,
            sub: `~${d.ribbingCm} cm kant`
          },
          {
            label: 'Mönsterområde',
            value: `${d.targetChartStitches} × ${d.motifHeightRows}`,
            sub: 'maskor bred × varv hög'
          },
          {
            label: 'Kullminskningar',
            value: `${d.crownRows} v`,
            sub: `4 sektioner à ${d.crownSectionSts} m`
          }
        ],
        mittens: (d) => [
          {
            label: 'Uppläggningsmaskor',
            value: `${d.castOnStitches} m`,
            sub: `${d.perNeedle} m per strumpsticka (4 stickor)`
          },
          {
            label: 'Mudd (2×2)',
            value: `${d.cuffRows} v`,
            sub: `~${d.cuffCm} cm resår`
          },
          {
            label: 'Mönsterområde',
            value: `${d.targetChartStitches} × ${d.handBodyRows}`,
            sub: 'maskor bred × handvarv'
          },
          {
            label: 'Tumöppning',
            value: `${d.thumbStitches} m`,
            sub: `efter ca ${d.thumbStartRows} varv efter mudden`
          }
        ],
        socks: (d) => [
          {
            label: 'Uppläggningsmaskor',
            value: `${d.castOnStitches} m`,
            sub: `${d.perNeedle} m per strumpsticka (4 stickor)`
          },
          {
            label: 'Skaftresår (2×2)',
            value: `${d.cuffRows} v`,
            sub: `~${d.cuffCm} cm mudd`
          },
          {
            label: 'Mönsterområde (skaft)',
            value: `${d.targetChartStitches} × ${d.legPatternRows}`,
            sub: 'maskor bred × skaftvarv'
          },
          {
            label: 'Hällapp',
            value: `${d.heelStitches} m`,
            sub: 'på de 2 bakre stickorna efter skaftet'
          }
        ],
        shirt: (d) => [
          {
            label: 'Uppläggning bål',
            value: `${d.castOnStitches} m`,
            sub: `${d.frontPanelSts} m fram + ${d.frontPanelSts} m bak`
          },
          {
            label: 'Nederkant resår',
            value: `${d.hemRibRows} v`,
            sub: `~${d.hemRibCm} cm resår`
          },
          {
            label: 'Bål till ärmhål',
            value: `${d.bodyToUnderarmRows} v`,
            sub: `~${d.bodyToUnderarmCm} cm före delning`
          },
          {
            label: 'Mönsterområde',
            value: `${d.targetChartStitches} × ${d.motifHeightRows}`,
            sub: 'maskor bred × tillgängliga varv'
          }
        ]
      },

      garmentNotes: {
        beanie: (d) => [
          `Lägg upp ${d.castOnStitches} maskor för rundstickning (delbart med 4 för 2×2-resår och 4-punktsminskning på kullen).`,
          `Sticka ${d.ribbingRows} varv resår (~${d.ribbingCm} cm) och sticka därefter ditt flerfärgsdiagram över nästa ~${d.motifHeightRows} varv.`,
          `För ett enskilt frontmotiv centrerar du diagrammet på ${d.targetChartStitches} maskor framtill och stickar återstående ${d.castOnStitches - d.targetChartStitches} maskor i bottenfärgen.`,
          `Påbörja kullminskningar ca ${d.crownCm} cm (${d.crownRows} varv) före total höjd (${d.heightCm} cm) genom att minska 4 maskor vartannat varv.`
        ],
        mittens: (d) => [
          `Lägg upp ${d.castOnStitches} maskor (${d.perNeedle} maskor på var och en av 4 strumpstickor).`,
          `Sticka ${d.cuffRows} varv (~${d.cuffCm} cm) resår till en varm mudd och börja sedan handdiagrammet.`,
          `Runt varv ${d.thumbStartRows} efter mudden sätter du ${d.thumbStitches} maskor på en hjälptråd för tumöppningen (höger sida på höger vante, vänster sida på vänster vante).`,
          `När ~${d.tipCm} cm (${d.tipRows} varv) återstår formar du toppen med minskningar i båda sidor tills 8 maskor återstår.`
        ],
        socks: (d) => [
          `Lägg upp ${d.castOnStitches} maskor (${d.perNeedle} maskor på var och en av 4 strumpstickor).`,
          `Sticka ${d.cuffRows} varv (~${d.cuffCm} cm) 2×2-resår överst på skaftet innan du börjar med flerfärgsmönstret.`,
          d.widthRatio >= 1
            ? `Hela skaftets ${d.targetChartStitches} maskor finns tillgängliga — testa "Upprepning / bård" (t.ex. 3–4 st) om du vill att ett mindre motiv upprepas som en kedja runt hela skaftet!`
            : `Centrera ditt ${d.targetChartStitches}-maskorsdiagram på skaftets framsida och sticka bakstyckets ${d.castOnStitches - d.targetChartStitches} maskor i bottenfärgen.`,
          `När skaftet mäter ca ${d.heightCm} cm (~${d.legPatternRows} varv efter resåren), stickar du hällappen över de bakre ${d.heelStitches} maskorna.`
        ],
        shirt: (d) => [
          `Lägg upp ${d.castOnStitches} maskor för en sömlös rundstickad bål (${d.frontPanelSts} m för fram- resp. bakstycke; färdiga storlekar inkluderar ~6–8 cm rörelsevidd).`,
          `Sticka ${d.hemRibRows} varv (~${d.hemRibCm} cm) nederkantsresår innan bålen påbörjas.`,
          d.widthRatio < 0.5
            ? `Centrera ditt ${d.targetChartStitches}-maskors bröstmotiv på framstycket med ca ${d.sideMarginSts} bottenfärgsmaskor på varje sida.`
            : `Ditt ${d.targetChartStitches}-maskorsdiagram täcker ${d.widthRatio === 0.5 ? 'hela framstyckets bredd' : 'hela tröjans omkrets'}.`,
          `Sticka ca ${d.bodyToUnderarmRows} varv (~${d.bodyToUnderarmCm} cm) upp till ärmhålet före delning för ärmar eller rundok.`
        ]
      },

      // Guide page content (Swedish)
      guideHeading: 'Användarguide',
      guideSubtitle: 'Så här omvandlar du ett foto till ett stickdiagram och en garnlista i MiP - kaavaeditori',
      guideSections: [
        {
          title: '1. Kom igång & välj foto',
          items: [
            'Släpp valfritt foto i uppladdningsrutan (eller klicka för att välja fil). Du kan också prova appen direkt med knappen "Ladda exempelbild (Nordisk katt)".',
            'Foton med tydlig kontrast där motivet skiljer sig väl från bakgrunden ger de skarpaste 2-färgsdiagrammen.',
            'Dra direkt på förhandsgranskningen med musen (eller fingret) för att fritt markera det område du vill förstora — du kan även flytta den orangea rutan eller dra i hörnen. På så sätt får ögon, öron och detaljer så många maskor som möjligt.'
          ]
        },
        {
          title: '2. Plaggstorlek, stickfasthet & bård',
          items: [
            'Välj plaggtyp (Mössa, Vantar, Yllesockor eller Ylletröja), storlek och mönsterområde.',
            'Ange ditt garns stickfasthet (maskor och varv per 10 cm) eller välj en färdig tjocklek (t.ex. 7 Bröder: 18 m × 26 v).',
            'Eftersom stickade maskor är bredare än de är höga beräknar appen automatiskt rätt antal varv så att det stickade motivet behåller sina verkliga proportioner.',
            'Vill du upprepa ett mindre motiv som en kedja runt hela plagget eller sockskaftet? Välj ett område runt hela omkretsen, öka "Upprepning / bård (st)" (t.ex. 3–6) och ställ in mellanrummet i maskor.'
          ]
        },
        {
          title: '3. Färger & detaljförbättring',
          items: [
            'Som standard hämtar diagrammet 2–4 dominerande färger direkt från ditt foto (max 4 färger). Klicka på "Byt till gråskala" när du vill ha klassisk gråskala, eller klicka på en färgruta för att anpassa ett garn.',
            'Ljus / mörk balans styr hur mycket mörkt garn som används, medan Kontrast och Automatiska nivåer lyfter fram kontrastsvaga mobilfoton.',
            'Skärpa förstärker konturer och ögon; Lokal detaljskärpa bevarar detaljer samtidigt i både skuggor och ljusa partier.',
            'Rensa ensamma störningsmaskor tar automatiskt bort isolerade enstaka maskor som är besvärliga att sticka.'
          ]
        },
        {
          title: '4. Läsa & finjustera diagrammet',
          items: [
            'Diagram för rundstickning läses alltid nerifrån och upp (Varv 1 längst ner) och från höger till vänster (maska 1 längst till höger).',
            'Kraftigare stödlinjer var 5:e maska och vart 5:e varv gör det lätt att räkna under stickningen.',
            'Klicka eller dra direkt på enskilda maskor med retuschpenseln för att städa bort störande pixlar. Klicka på "Återställ ändringar" för att återgå till originalomvandlingen.',
            'Sticktips: om en färg sträcker sig över mer än 5–6 maskor i rad bör du binda tråden på avigsidan så att flottningarna inte blir för långa.'
          ]
        },
        {
          title: '5. Varv-för-varv-garnlista, utskrift & spara',
          items: [
            'Varv-för-varv-garnlistan beskriver varje varv med korta förkortningar (t.ex. "Varv 6 [MF, BF] 22 BF, 6 MF, 20 BF"). Hakparenteserna visar direkt vilka garner som behövs på varvet.',
            'Knappen "Skriv ut mönster" skapar en ren utskrift (eller PDF) med MiP-logotyp överst, plaggmått, skarpt stickdiagram och varv-för-varv-lista med kryssrutor på egen sida.',
            'Du kan även spara diagrammet som bild ("Ladda ner diagram PNG"), garnlistan som textfil (".txt") eller spara pågående stickvarv i webbläsaren eller som ".json"-projektfil.',
            'Integritet: All bildbehandling sker 100 % lokalt i din webbläsare — inga foton eller data skickas någonsin till någon server.',
            'Upphovsrätt & varumärken: Använd endast foton som du har rätt att använda (särskilt om du delar eller säljer färdiga mönster eller plagg). Garnmärken i garnguiden tillhör sina respektive ägare och anges endast som tjockleksexempel.'
          ]
        }
      ],

      // Footer & Copyright
      footerInfoHtml:
        '<strong>MiP - kaavaeditori</strong> — 100 % webbläsarbaserad, fungerar offline utan beroenden. Läs mer i <code>README.md</code> och <code>docs/LEARNING_GUIDE.md</code>.',
      copyrightText: '© 2026 MIP — MiP - kaavaeditori. Alla rättigheter förbehållna.'
    }
  };

  function getStrings(lang) {
    return TRANSLATIONS[lang] || TRANSLATIONS.fi;
  }

  const api = {
    SUPPORTED_LANGUAGES: ['fi', 'sv', 'en'],
    TRANSLATIONS,
    getStrings
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  global.I18n = api;
})(typeof window !== 'undefined' ? window : globalThis);
