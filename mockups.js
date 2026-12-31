/* ==========================================================================
   LR profesional-estudio — Studio Visual Engine, Floating PNGs & SVG Fallbacks
   Envases transparentes flotando sobre iluminación de estudio sin cajas rígidas.
   ========================================================================== */

const UI_ICONS = {
  whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.33.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.31-1.66a11.85 11.85 0 0 0 5.75 1.47h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.17-3.44-8.43Zm-8.46 18.32h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.83 9.83 0 0 1-1.52-5.27c0-5.44 4.43-9.87 9.9-9.87 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 0 1 2.89 6.98c0 5.45-4.44 9.89-9.89 9.89Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7.5"/><path d="m20.5 20.5-4.2-4.2"/></svg>`,
  arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>`,
  chevronLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`,
  chevronRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  grid: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
  carousel: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="12" height="16" rx="2"/><path d="M2 8v8"/><path d="M22 8v8"/></svg>`,
  sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 3l.7 1.8L21.5 5.5l-1.8.7L19 8l-.7-1.8-1.8-.7 1.8-.7L19 3z"/></svg>`
};

function renderBottleSVG(cfg, uid) {
  const {
    primary,
    secondary,
    cap = "#0F172A",
    labelBg = "#0F172A",
    labelText = "#FFFFFF",
    brand = "LR",
    title = "",
    subtitle = "",
    accent = secondary
  } = cfg;
  return `
  <svg viewBox="0 0 280 300" class="mockup-svg" role="img" aria-label="${title}">
    <defs>
      <linearGradient id="body_${uid}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="${primary}"/>
        <stop offset="28%" stop-color="${primary}" stop-opacity="0.88"/>
        <stop offset="52%" stop-color="#FFFFFF" stop-opacity="0.28"/>
        <stop offset="100%" stop-color="${primary}"/>
      </linearGradient>
      <radialGradient id="shadow_${uid}" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#000000" stop-opacity="0.34"/>
        <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <ellipse cx="140" cy="272" rx="68" ry="12" fill="url(#shadow_${uid})"/>
    <!-- Cap -->
    <rect x="118" y="34" width="44" height="24" rx="5" fill="${cap}"/>
    <rect x="125" y="24" width="30" height="12" rx="4" fill="${cap}" opacity="0.88"/>
    <rect x="122" y="56" width="36" height="8" fill="${accent}" opacity="0.9"/>
    <!-- Bottle Shoulder & Body -->
    <path d="M96 88 C96 70 116 64 122 64 L158 64 C164 64 184 70 184 88 L188 250 C188 260 180 264 170 264 L110 264 C100 264 92 260 92 250 Z" fill="${primary}"/>
    <path d="M96 88 C96 70 116 64 122 64 L158 64 C164 64 184 70 184 88 L188 250 C188 260 180 264 170 264 L110 264 C100 264 92 260 92 250 Z" fill="url(#body_${uid})" opacity="0.72"/>
    <!-- Specular highlight -->
    <rect x="103" y="84" width="10" height="168" rx="5" fill="#FFFFFF" opacity="0.24"/>
    <!-- Label -->
    <rect x="102" y="102" width="76" height="134" rx="8" fill="${labelBg}" stroke="${accent}" stroke-width="1.2" stroke-opacity="0.75"/>
    <line x1="115" y1="134" x2="165" y2="134" stroke="${accent}" stroke-width="1.4"/>
    <text x="140" y="124" text-anchor="middle" fill="${accent}" font-family="Poppins, sans-serif" font-weight="700" font-size="13" letter-spacing="2.5">${brand}</text>
    <text x="140" y="160" text-anchor="middle" fill="${labelText}" font-family="Poppins, sans-serif" font-weight="700" font-size="10.2" letter-spacing="0.8">${title}</text>
    <rect x="114" y="173" width="52" height="16" rx="8" fill="${accent}" opacity="0.22"/>
    <text x="140" y="184" text-anchor="middle" fill="${labelText}" font-family="Poppins, sans-serif" font-weight="600" font-size="6.1" letter-spacing="0.5">${subtitle}</text>
    <text x="140" y="218" text-anchor="middle" fill="${accent}" font-family="Poppins, sans-serif" font-weight="600" font-size="5.6" letter-spacing="1.2">LR PROFESIONAL</text>
  </svg>`;
}

function renderJarSVG(cfg, uid) {
  const {
    primary,
    secondary,
    cap = "#111827",
    labelBg = "#111827",
    labelText = "#FFFFFF",
    brand = "LAXL",
    title = "BOTOX",
    subtitle = "500ML",
    accent = secondary
  } = cfg;
  return `
  <svg viewBox="0 0 280 280" class="mockup-svg" role="img" aria-label="${title}">
    <defs>
      <radialGradient id="jsh_${uid}" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#000000" stop-opacity="0.34"/>
        <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <ellipse cx="140" cy="240" rx="80" ry="13" fill="url(#jsh_${uid})"/>
    <!-- Lid -->
    <rect x="74" y="88" width="132" height="28" rx="8" fill="${cap}"/>
    <rect x="80" y="92" width="120" height="5" rx="2" fill="#FFFFFF" opacity="0.18"/>
    <!-- Jar Body -->
    <rect x="70" y="114" width="140" height="118" rx="22" fill="${primary}"/>
    <rect x="81" y="122" width="13" height="98" rx="6" fill="#FFFFFF" opacity="0.18"/>
    <!-- Band Label -->
    <rect x="72" y="138" width="136" height="74" fill="${labelBg}" stroke="${accent}" stroke-width="1.3"/>
    <text x="140" y="158" text-anchor="middle" fill="${accent}" font-family="Poppins, sans-serif" font-weight="700" font-size="11.5" letter-spacing="2.8">${brand}</text>
    <text x="140" y="180" text-anchor="middle" fill="${labelText}" font-family="Poppins, sans-serif" font-weight="800" font-size="14" letter-spacing="1.2">${title}</text>
    <text x="140" y="198" text-anchor="middle" fill="${accent}" font-family="Poppins, sans-serif" font-weight="600" font-size="6.8" letter-spacing="0.8">${subtitle}</text>
  </svg>`;
}

function renderElixirSVG(cfg, uid) {
  const { primary, cap = "#111827", title = "MAGIC", subtitle = "70ML" } = cfg;
  return `
  <svg viewBox="0 0 280 280" class="mockup-svg" role="img" aria-label="${title}">
    <defs>
      <linearGradient id="elx_${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FB923C"/>
        <stop offset="50%" stop-color="${primary}"/>
        <stop offset="100%" stop-color="#C2410C"/>
      </linearGradient>
    </defs>
    <ellipse cx="140" cy="248" rx="48" ry="10" fill="#000000" opacity="0.24"/>
    <rect x="128" y="34" width="24" height="32" rx="4" fill="#E2E8F0" opacity="0.88" stroke="#CBD5E1"/>
    <rect x="120" y="66" width="40" height="24" rx="4" fill="${cap}"/>
    <rect x="108" y="90" width="64" height="152" rx="14" fill="url(#elx_${uid})"/>
    <rect x="115" y="98" width="9" height="134" rx="4" fill="#FFFFFF" opacity="0.34"/>
    <text x="140" y="154" text-anchor="middle" fill="#111827" font-family="Poppins, sans-serif" font-weight="700" font-size="15" letter-spacing="2.8">ELIXIR</text>
    <text x="140" y="174" text-anchor="middle" fill="#111827" font-family="Poppins, sans-serif" font-weight="800" font-size="10.5" letter-spacing="2">${title}</text>
    <line x1="120" y1="186" x2="160" y2="186" stroke="#111827" stroke-width="1"/>
    <text x="140" y="201" text-anchor="middle" fill="#111827" font-family="Poppins, sans-serif" font-weight="700" font-size="6.6" letter-spacing="0.8">${subtitle}</text>
  </svg>`;
}

function renderAmpouleSVG(cfg) {
  const { primary, secondary, title = "AMPOLLA BOTOX" } = cfg;
  return `
  <svg viewBox="0 0 280 280" class="mockup-svg" role="img" aria-label="${title}">
    <ellipse cx="140" cy="246" rx="58" ry="10" fill="#000000" opacity="0.22"/>
    <g transform="translate(-26, 12) rotate(-8 140 150)">
      <path d="M126 52 L154 52 L150 86 L160 112 L160 226 C160 234 152 238 140 238 C128 238 120 234 120 226 L120 112 L130 86 Z" fill="${primary}" opacity="0.92"/>
      <rect x="124" y="132" width="32" height="72" rx="4" fill="#FFF7ED"/>
      <rect x="125" y="114" width="6" height="108" rx="3" fill="#FFFFFF" opacity="0.28"/>
    </g>
    <g transform="translate(22, 0) rotate(5 140 150)">
      <path d="M126 42 L154 42 L149 80 L162 108 L162 228 C162 236 154 240 140 240 C126 240 118 236 118 228 L118 108 L131 80 Z" fill="${secondary}"/>
      <rect x="121" y="126" width="38" height="84" rx="5" fill="#FFF7ED" stroke="${primary}" stroke-width="1.2"/>
      <text x="140" y="152" text-anchor="middle" fill="${primary}" font-family="Poppins, sans-serif" font-weight="800" font-size="7.5" letter-spacing="0.8">BOTOX</text>
      <text x="140" y="167" text-anchor="middle" fill="#111827" font-family="Poppins, sans-serif" font-weight="700" font-size="6.4">CIRUGÍA</text>
      <text x="140" y="179" text-anchor="middle" fill="#111827" font-family="Poppins, sans-serif" font-weight="700" font-size="6.4">CAPILAR</text>
    </g>
  </svg>`;
}

function miniBottle(x, y, w, h, fill, accent, label, isJar = false) {
  const lightHexes = ["#F4F7FC", "#F8FAFC", "#E0F2FE", "#FFF1F7", "#F3F4FF", "#FFFFFF"];
  const isLight = lightHexes.includes(fill.toUpperCase());
  const stroke = isLight ? "rgba(15,23,42,0.16)" : "rgba(255,255,255,0.16)";
  const textFill = isLight ? "#0F172A" : "#FFFFFF";
  const cx = x + w / 2;
  if (isJar) {
    return `
      <g>
        <rect x="${x + 4}" y="${y}" width="${w - 8}" height="18" rx="4" fill="#0F172A"/>
        <rect x="${x}" y="${y + 16}" width="${w}" height="${h - 16}" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>
        <rect x="${x + 5}" y="${y + 22}" width="7" height="${h - 32}" rx="3" fill="#FFFFFF" opacity="0.22"/>
        <rect x="${x + 4}" y="${y + h * 0.42}" width="${w - 8}" height="32" rx="4" fill="${isLight ? "#0F172A" : "rgba(15,23,42,0.74)"}"/>
        <text x="${cx}" y="${y + h * 0.42 + 19}" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-weight="700" font-size="6.1" letter-spacing="0.4">${label}</text>
      </g>`;
  }
  return `
    <g>
      <rect x="${cx - 11}" y="${y - 14}" width="22" height="16" rx="3" fill="#0F172A"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>
      <rect x="${x + 6}" y="${y + 10}" width="6" height="${h - 24}" rx="3" fill="#FFFFFF" opacity="0.24"/>
      <rect x="${x + 5}" y="${y + h * 0.28}" width="${w - 10}" height="${h * 0.44}" rx="5" fill="${isLight ? "rgba(15,23,42,0.06)" : "rgba(15,23,42,0.48)"}" stroke="${accent}" stroke-opacity="0.55"/>
      <text x="${cx}" y="${y + h * 0.48}" text-anchor="middle" fill="${textFill}" font-family="Poppins, sans-serif" font-weight="800" font-size="10" letter-spacing="1.4">LR</text>
      <text x="${cx}" y="${y + h * 0.61}" text-anchor="middle" fill="${textFill}" font-family="Poppins, sans-serif" font-weight="600" font-size="5.4" letter-spacing="0.3">${label}</text>
    </g>`;
}

function renderKitSVG(cfg) {
  const colors = cfg.colors || ["#1D4ED8", "#0F172A", "#C8A96A"];
  const labels = cfg.labels || [];
  const accent = cfg.accent || colors[0];
  const count = colors.length;

  let itemsSvg = "";
  if (count === 2) {
    itemsSvg = `
      ${miniBottle(82, 54, 54, 186, colors[0], accent, labels[0] || "PASO 1")}
      ${miniBottle(148, 86, 62, 154, colors[1], accent, labels[1] || "PASO 2", true)}
    `;
  } else if (count === 3) {
    itemsSvg = `
      ${miniBottle(48, 62, 50, 178, colors[0], accent, labels[0] || "PASO 1")}
      ${miniBottle(106, 46, 54, 194, colors[1], accent, labels[1] || "PASO 2")}
      ${miniBottle(170, 126, 66, 114, colors[2], accent, labels[2] || "PASO 3", true)}
    `;
  } else {
    itemsSvg = `
      ${miniBottle(26, 74, 46, 166, colors[0], accent, labels[0] || "P1")}
      ${miniBottle(80, 56, 48, 184, colors[1], accent, labels[1] || "P2")}
      ${miniBottle(136, 74, 48, 166, colors[2], accent, labels[2] || "P3")}
      ${miniBottle(194, 92, 42, 148, colors[3] || "#FACC15", accent, labels[3] || "SOS")}
    `;
  }

  return `
  <svg viewBox="0 0 280 280" class="mockup-svg" role="img" aria-label="Kit Profesional">
    <ellipse cx="140" cy="248" rx="104" ry="12" fill="#000000" opacity="0.22"/>
    ${itemsSvg}
  </svg>`;
}

function buildMockupMarkup(item, uidSuffix = "") {
  const m = item.mockup || {
    type: item.kind === "kit" ? "kit2" : "bottle",
    primary: "#1D4ED8",
    secondary: "#C8A96A",
    title: (item.name || "LR").slice(0, 14).toUpperCase(),
    subtitle: item.size || "PROFESIONAL"
  };
  const uid = `${item.id || "lr"}_${uidSuffix}`.replace(/[^a-zA-Z0-9_]/g, "");
  if (m.type === "jar") return renderJarSVG(m, uid);
  if (m.type === "elixir") return renderElixirSVG(m, uid);
  if (m.type === "ampoule") return renderAmpouleSVG(m, uid);
  if (m.type && m.type.startsWith("kit")) return renderKitSVG(m, uid);
  return renderBottleSVG(m, uid);
}

// Respaldo inteligente para PNG transparentes: PNG -> JPG fallback -> SVG Studio Mockup
window.handleVisualError = function (imgEl) {
  const fallbackSrc = imgEl.dataset.fallback;
  if (fallbackSrc && !imgEl.dataset.triedFallback) {
    imgEl.dataset.triedFallback = "1";
    imgEl.src = fallbackSrc;
    imgEl.classList.add("is-fallback-photo");
    return;
  }
  const frame = imgEl.closest(".visual-frame");
  if (!frame) return;
  const itemId = imgEl.dataset.itemId;
  const allPool = [
    ...(typeof PRODUCTS !== "undefined" ? PRODUCTS : []),
    ...(typeof KITS !== "undefined" ? KITS : [])
  ];
  let item = allPool.find((x) => x.id === itemId);
  if (!item && typeof LINES !== "undefined") {
    const line = LINES.find((l) => `hero_${l.id}` === itemId);
    if (line) {
      item = { id: itemId, name: line.name, mockup: line.featuredMockup };
    }
  }
  frame.classList.remove("has-photo");
  frame.classList.add("has-mockup");
  frame.innerHTML = buildMockupMarkup(item || { id: itemId || "fb", name: imgEl.alt || "LR" }, "err");
};

function renderItemVisual(item, uidSuffix = "") {
  const isModal = uidSuffix === "modal";
  const innerMedia = item.image
    ? `<img
         src="${item.image}"
         alt="${item.name}"
         loading="${isModal ? "eager" : "lazy"}"
         decoding="async"
         draggable="false"
         data-item-id="${item.id || ""}"
         ${item.fallbackImage ? `data-fallback="${item.fallbackImage}"` : ""}
         onerror="window.handleVisualError(this)"
       />`
    : buildMockupMarkup(item, uidSuffix);

  const depthLayer = item.image
    ? `<div class="bottle-3d-depth" aria-hidden="true">
         <img src="${item.image}" alt="" draggable="false" loading="${isModal ? "eager" : "lazy"}" />
       </div>`
    : "";

  return `
    <div
      class="bottle-3d-stage ${isModal ? "is-modal-3d" : ""}"
      data-3d-stage="${isModal ? "modal" : "card"}"
      role="button"
      tabindex="0"
      aria-pressed="false"
      aria-label="Girar o pausar envase 3D de ${item.name}"
    >
      <div class="bottle-3d-levitate">
        <div class="bottle-3d-object">
          ${depthLayer}
          <div class="visual-frame ${item.image ? "has-photo" : "has-mockup"} bottle-3d-body">
            ${innerMedia}
          </div>
          <div class="bottle-3d-sheen" aria-hidden="true"></div>
          <div class="bottle-3d-glare" aria-hidden="true"></div>
        </div>
      </div>
      <div class="bottle-3d-shadow" aria-hidden="true"></div>
      <span class="spin-toggle-pill" aria-hidden="true">↻ Toca para girar</span>
    </div>`;
}
