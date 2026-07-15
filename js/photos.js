/* =============================================================================
 * FROGGER IN NYC — PHOTO-REALISTIC ASSET LOADER  (photos.js)
 * Preloads real Unsplash photos for lane backgrounds and vehicle sprites.
 * All images use crossOrigin="anonymous" so canvas can composite them.
 * Engine and sprites fall back to vector art when an image hasn't loaded.
 * ===========================================================================*/

window.GOTHAM = window.GOTHAM || {};

(function () {
  // ---------------------------------------------------------------------------
  // Curated Unsplash photo library
  // ---------------------------------------------------------------------------
  const DEFS = {

    // ── Lane backgrounds (generic, shared across default / Broadway / 42nd St) ─
    road:     'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=900&h=72&fit=crop&crop=bottom&q=80',
    sidewalk: 'https://images.unsplash.com/photo-1505761671935-60b3a7427bad?w=900&h=72&fit=crop&q=80',
    water:    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&h=72&fit=crop&q=80',
    goal:     'https://images.unsplash.com/photo-1560448075-cbc16bb4af8e?w=900&h=72&fit=crop&q=80',

    // ── Times Square overrides ────────────────────────────────────────────────
    ts_road:  'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=900&h=72&fit=crop&q=80',
    ts_safe:  'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=900&h=72&fit=crop&q=80',

    // ── Central Park overrides ────────────────────────────────────────────────
    cp_safe:  'https://images.unsplash.com/photo-1568515387631-8b650bbcdb90?w=900&h=72&fit=crop&q=80',
    cp_road:  'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=900&h=72&fit=crop&crop=bottom&q=80',
    cp_water: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=900&h=72&fit=crop&q=80',

    // ── Chinatown / Canal Street overrides ───────────────────────────────────
    ct_safe:  'https://images.unsplash.com/photo-1514924013411-cbf25faa35bb?w=900&h=72&fit=crop&q=80',
    ct_road:  'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=900&h=72&fit=crop&crop=bottom&q=80',

    // ── Vehicle side-profile photos ───────────────────────────────────────────
    taxi:     'https://images.unsplash.com/photo-1542810634-71277d2b7a61?w=136&h=72&fit=crop&crop=center&q=85',
    car:      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=136&h=72&fit=crop&crop=center&q=85',
    police:   'https://images.unsplash.com/photo-1579067785789-7dfe4dc16b21?w=136&h=72&fit=crop&crop=center&q=85',
    bus:      'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=200&h=72&fit=crop&crop=center&q=85',
    truck:    'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=200&h=72&fit=crop&crop=center&q=85',
    bike:     'https://images.unsplash.com/photo-1558979158-65a1eaa08691?w=136&h=72&fit=crop&crop=center&q=85',
  };

  // ---------------------------------------------------------------------------
  // Per-theme background key lookup
  // ---------------------------------------------------------------------------
  const BG_MAP = {
    timessquare: { road: 'ts_road', safe: 'ts_safe', start: 'ts_safe' },
    centralpark: { safe: 'cp_safe', start: 'cp_safe', water: 'cp_water', road: 'cp_road' },
    chinatown:   { safe: 'ct_safe', start: 'ct_safe', road: 'ct_road' },
  };

  // ---------------------------------------------------------------------------
  // Image preload
  // ---------------------------------------------------------------------------
  const imgs = {};

  for (const [k, url] of Object.entries(DEFS)) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = url;
    imgs[k] = img;
  }

  // Returns a fully-loaded HTMLImageElement, or null if still loading / failed.
  function get(key) {
    const img = imgs[key];
    return img && img.complete && img.naturalWidth > 0 ? img : null;
  }

  // Returns the photo key for (theme, laneType), defaulting to the generic key.
  function bgKey(theme, laneType) {
    return (BG_MAP[theme] && BG_MAP[theme][laneType]) || laneType;
  }

  GOTHAM.PHOTOS = { get, bgKey };
})();
