// Audit script for the redesign-webpage skill.
// Run it in the browser pane: pass this whole file to javascript_tool.
// The last expression returns a JSON-safe object of measurements to compare
// against modern-ui-ux-guide.md. It reads the page only and changes nothing.
(() => {
  const vw = document.documentElement.clientWidth;
  const all = [...document.querySelectorAll('body *')];
  const isVisible = (el) => {
    const s = getComputedStyle(el);
    if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  const visible = all.filter(isVisible);
  const hasOwnText = (el) =>
    [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 0);
  const textEls = visible.filter(hasOwnText);
  const count = (arr) => {
    const m = new Map();
    arr.forEach((v) => m.set(v, (m.get(v) || 0) + 1));
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  };
  const short = (el) => {
    let s = el.tagName.toLowerCase();
    if (el.id) s += '#' + el.id;
    else if (typeof el.className === 'string' && el.className.trim())
      s += '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.');
    const t = (el.innerText || el.getAttribute('aria-label') || '').trim().slice(0, 40);
    return t ? `${s} "${t}"` : s;
  };

  // Colors
  // Any CSS color (rgb, hsl, oklch, lab, color-mix...) is converted to sRGB by
  // painting it on a 1x1 canvas and reading the pixel back.
  const ctx = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true });
  const parseCache = new Map();
  const parse = (c) => {
    if (!c || c === 'transparent') return null;
    if (parseCache.has(c)) return parseCache.get(c);
    const m = c.match(/^rgba?\(([^)]+)\)$/);
    let out = null;
    if (m) {
      const p = m[1].split(/[\s,\/]+/).filter(Boolean).map(Number);
      out = { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
    } else {
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = '#000';
      ctx.fillStyle = c; // ignored if the browser can't parse it
      ctx.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
      out = { r, g, b, a: a / 255 }; // ImageData is not premultiplied
    }
    parseCache.set(c, out);
    return out;
  };
  const hex = ({ r, g, b }) => '#' + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
  const lum = ({ r, g, b }) => {
    const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const bgOf = (el) => {
    for (let e = el; e; e = e.parentElement) {
      const s = getComputedStyle(e);
      if (s.backgroundImage && s.backgroundImage !== 'none') return null; // image or gradient: can't tell
      const c = parse(s.backgroundColor);
      if (c && c.a >= 0.95) return c;
    }
    return { r: 255, g: 255, b: 255, a: 1 };
  };
  const colorList = [];
  visible.forEach((el) => {
    const s = getComputedStyle(el);
    [s.color, s.backgroundColor, s.borderTopColor].forEach((c) => {
      const p = parse(c);
      if (p && p.a > 0) colorList.push(hex(p));
    });
  });

  // Contrast (WCAG AA: 4.5:1, or 3:1 for large text)
  const contrastFails = [];
  let contrastUnknown = 0;
  textEls.forEach((el) => {
    const s = getComputedStyle(el);
    const fg = parse(s.color);
    const bg = bgOf(el);
    if (!fg || !bg) { contrastUnknown++; return; }
    const size = parseFloat(s.fontSize);
    const large = size >= 24 || (size >= 18.66 && +s.fontWeight >= 700);
    const r = ratio(fg, bg);
    if (r < (large ? 3 : 4.5)) contrastFails.push({ el: short(el), ratio: +r.toFixed(2), fg: hex(fg), bg: hex(bg) });
  });

  // Typography
  const fonts = count(textEls.map((el) => getComputedStyle(el).fontFamily.split(',')[0].replace(/["']/g, '').trim()));
  const sizes = count(textEls.map((el) => getComputedStyle(el).fontSize));
  const bodyText = textEls.filter((el) => el.matches('p, li, dd, td'));
  const smallBody = bodyText.filter((el) => parseFloat(getComputedStyle(el).fontSize) < 16).length;
  const lineHeights = count(bodyText.map((el) => {
    const s = getComputedStyle(el);
    return s.lineHeight === 'normal' ? 'normal' : (parseFloat(s.lineHeight) / parseFloat(s.fontSize)).toFixed(2);
  }));
  const longLines = bodyText.filter((el) => {
    const s = getComputedStyle(el);
    const chars = el.getBoundingClientRect().width / (parseFloat(s.fontSize) * 0.5);
    return chars > 90 && el.innerText.length > 90;
  }).length;

  // Spacing
  const spacing = [];
  visible.forEach((el) => {
    const s = getComputedStyle(el);
    ['marginTop', 'marginBottom', 'marginLeft', 'marginRight', 'paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight', 'rowGap', 'columnGap'].forEach((k) => {
      const v = parseFloat(s[k]);
      if (v > 0) spacing.push(Math.round(v));
    });
  });
  const spacingCounts = count(spacing);
  const offGrid = spacingCounts.filter(([v]) => v % 4 !== 0);

  // Interaction and accessibility
  const interactive = visible.filter((el) => el.matches('a[href], button, input:not([type=hidden]), select, textarea, [role=button], [tabindex]:not([tabindex="-1"])'));
  const smallTargets = interactive
    .filter((el) => { const r = el.getBoundingClientRect(); return r.width < 44 || r.height < 44; })
    .filter((el) => !(el.matches('a') && el.closest('p, li') && hasOwnText(el.closest('p, li')))) // inline text links are exempt
    .map((el) => { const r = el.getBoundingClientRect(); return `${short(el)} ${Math.round(r.width)}x${Math.round(r.height)}`; });
  const unnamed = interactive.filter((el) =>
    !(el.innerText || '').trim() && !el.getAttribute('aria-label') && !el.getAttribute('aria-labelledby') &&
    !el.getAttribute('title') && !el.querySelector('img[alt]:not([alt=""])') && !el.matches('input, select, textarea')).map(short);
  const unlabeledInputs = visible.filter((el) => el.matches('input:not([type=hidden]):not([type=submit]):not([type=button]), select, textarea'))
    .filter((el) => !(el.labels && el.labels.length) && !el.getAttribute('aria-label') && !el.getAttribute('aria-labelledby')).map(short);
  const imgsNoAlt = [...document.images].filter((i) => !i.hasAttribute('alt')).map((i) => i.currentSrc || i.src).slice(0, 20);
  const headings = [...document.querySelectorAll('h1, h2, h3, h4, h5, h6')].filter(isVisible)
    .map((h) => `${h.tagName.toLowerCase()}: ${h.innerText.trim().slice(0, 60)}`);
  const headingSkips = [];
  let prev = 0;
  [...document.querySelectorAll('h1, h2, h3, h4, h5, h6')].filter(isVisible).forEach((h) => {
    const lvl = +h.tagName[1];
    if (prev && lvl > prev + 1) headingSkips.push(`h${prev} -> h${lvl}: ${h.innerText.trim().slice(0, 40)}`);
    prev = lvl;
  });

  // Layout
  const overflowX = document.documentElement.scrollWidth > vw + 1;
  const wideEls = overflowX ? visible.filter((el) => el.getBoundingClientRect().right > vw + 1).slice(0, 10).map(short) : [];

  // Dated patterns
  const carousels = visible.filter((el) => /carousel|slider|swiper|slick|owl-|flickity|splide|glide/i.test(typeof el.className === 'string' ? el.className : '')).length;
  const autoplayMedia = [...document.querySelectorAll('video[autoplay], audio[autoplay], iframe[src*="autoplay=1"]')].map(short);
  const dialogsOpen = visible.filter((el) => {
    const s = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return (s.position === 'fixed' && r.width > vw * 0.5 && r.height > window.innerHeight * 0.4) || el.matches('dialog[open], [role=dialog], [aria-modal=true]');
  }).map(short);

  // Weight
  const resources = performance.getEntriesByType('resource');
  const nav = performance.getEntriesByType('navigation')[0];
  const kb = (n) => Math.round(n / 1024);
  const byType = {};
  resources.forEach((r) => { byType[r.initiatorType] = (byType[r.initiatorType] || 0) + (r.transferSize || 0); });
  Object.keys(byType).forEach((k) => (byType[k] = kb(byType[k]) + ' KB'));

  return {
    url: location.href,
    viewport: `${vw}x${window.innerHeight}`,
    meta: {
      title: document.title,
      lang: document.documentElement.lang || null,
      viewportMeta: document.querySelector('meta[name=viewport]')?.content || null,
      description: document.querySelector('meta[name=description]')?.content || null,
      https: location.protocol === 'https:',
    },
    typography: {
      fontFamilies: fonts.slice(0, 8),
      distinctFontSizes: sizes.length,
      fontSizes: sizes.slice(0, 15),
      bodyTextUnder16px: smallBody,
      bodyLineHeights: lineHeights.slice(0, 6),
      paragraphsOver90CharsPerLine: longLines,
    },
    color: {
      distinctColors: count(colorList).length,
      topColors: count(colorList).slice(0, 15),
      contrastFailures: contrastFails.length,
      contrastExamples: contrastFails.slice(0, 15),
      contrastNotCheckable: contrastUnknown,
    },
    spacing: {
      distinctValues: spacingCounts.length,
      top: spacingCounts.slice(0, 15),
      offFourPxGrid: offGrid.length,
      offGridExamples: offGrid.slice(0, 10),
    },
    accessibility: {
      tapTargetsUnder44px: smallTargets.length,
      tapTargetExamples: smallTargets.slice(0, 15),
      interactiveWithoutName: unnamed.slice(0, 15),
      inputsWithoutLabel: unlabeledInputs.slice(0, 15),
      imagesWithoutAlt: imgsNoAlt,
      h1Count: headings.filter((h) => h.startsWith('h1')).length,
      headingOutline: headings.slice(0, 30),
      headingLevelSkips: headingSkips,
    },
    layout: { horizontalOverflow: overflowX, overflowingElements: wideEls },
    datedPatterns: { carouselElements: carousels, autoplayMedia, largeOverlaysOrDialogs: dialogsOpen.slice(0, 5) },
    weight: {
      requests: resources.length + 1,
      transferTotal: kb(resources.reduce((s, r) => s + (r.transferSize || 0), 0) + (nav?.transferSize || 0)) + ' KB',
      byType,
      note: 'transferSize is 0 for cross-origin files without Timing-Allow-Origin, so this is a lower bound.',
    },
  };
})();
