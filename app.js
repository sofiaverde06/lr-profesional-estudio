/* ==========================================================================
   LR profesional-estudio — Motor Interactivo Estilo Apple.com/la
   CERO PRECIOS · CAMALEÓNICO · CARRUSEL APPLE · DIAGNÓSTICO 3 PASOS
   ========================================================================== */

(function () {
  "use strict";

  const ALL_ITEMS = [...PRODUCTS, ...KITS];
  const LINE_MAP = Object.fromEntries(LINES.map((l) => [l.id, l]));

  let activeHeroIndex = 0;
  let heroTimer = null;
  let activeKitFilter = "todos";
  let isKitsGridMode = false;
  let lockScrollThemeUntil = 0;

  const quizState = {
    step: 1,
    hairType: null,
    goal: null,
    format: null
  };

  /* ========================================================================
     1. MOTOR DE ATMÓSFERA DINÁMICA GLOBAL (--accent-color & --ambient-glow)
     ======================================================================== */
  function applyChameleonTheme(lineId, customOverride = null) {
    const line = LINE_MAP[lineId] || LINES[0];
    const primary = customOverride?.primary || line.theme.primary;
    const secondary = customOverride?.secondary || line.theme.secondary;
    const ambientGlow = customOverride?.ambientGlow || line.theme.ambientGlow || primary;
    const ambientDeep = customOverride?.ambientDeep || line.theme.ambientDeep || secondary;
    const btnText = customOverride?.btnText || line.theme.btnText || "#09090B";
    const rgb = customOverride?.rgb || line.theme.rgb;
    const secondaryRgb = line.theme.secondaryRgb || rgb;
    const label = customOverride?.label || line.shortName;

    const root = document.documentElement;
    root.style.setProperty("--accent-color", primary);
    root.style.setProperty("--accent-soft", secondary);
    root.style.setProperty("--ambient-glow", ambientGlow);
    root.style.setProperty("--ambient-deep", ambientDeep);
    root.style.setProperty("--accent-btn-text", btnText);
    root.style.setProperty("--ch-primary", primary);
    root.style.setProperty("--ch-secondary", secondary);
    root.style.setProperty("--ch-rgb", rgb);
    root.style.setProperty("--ch-secondary-rgb", secondaryRgb);

    document.body.dataset.activeLine = line.id;

    const activeNameEl = document.getElementById("activeLineName");
    if (activeNameEl) activeNameEl.textContent = label;

    const floatingWa = document.getElementById("floatingWaBtn");
    if (floatingWa) {
      floatingWa.href = getWhatsAppUrl(`la línea ${label}`);
    }
  }

  function lockScrollThemeBriefly(ms = 900) {
    lockScrollThemeUntil = Date.now() + ms;
  }

  /* ========================================================================
     2. HERO KEYNOTE INTERACTIVO
     ======================================================================== */
  function initHero() {
    const pillsWrap = document.getElementById("heroPills");
    pillsWrap.innerHTML = LINES.map(
      (line, idx) => `
      <button
        class="hero-line-pill btn-liquid ${idx === 0 ? "active" : ""}"
        data-hero-idx="${idx}"
        data-tooltip="${line.tagline}"
        role="tab"
        aria-selected="${idx === 0}"
      >
        <span class="pill-swatch" style="background: linear-gradient(135deg, ${line.theme.primary}, ${line.theme.secondary});"></span>
        <span>${line.shortName}</span>
      </button>`
    ).join("");

    pillsWrap.addEventListener("click", (e) => {
      const btn = e.target.closest(".hero-line-pill");
      if (!btn) return;
      selectHeroLine(Number(btn.dataset.heroIdx), true);
      restartHeroAutoplay();
    });

    function jumpToCurrentHeroLine() {
      const line = LINES[activeHeroIndex];
      const target = document.getElementById(`linea-${line.id}`);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    document.getElementById("heroJumpBtn").addEventListener("click", jumpToCurrentHeroLine);
    const stageEl = document.getElementById("heroStage");
    stageEl.addEventListener("click", jumpToCurrentHeroLine);
    stageEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        jumpToCurrentHeroLine();
      }
    });

    const heroSection = document.getElementById("inicio");
    heroSection.addEventListener("mouseenter", stopHeroAutoplay);
    heroSection.addEventListener("mouseleave", startHeroAutoplay);

    selectHeroLine(0, false);
    startHeroAutoplay();
  }

  function selectHeroLine(index, userTriggered = false) {
    activeHeroIndex = index;
    const line = LINES[index];

    document.getElementById("heroCaptionBadge").textContent = `Línea ${line.number} · ${line.badge}`;
    document.getElementById("heroCaptionName").textContent = line.name;
    document.getElementById("heroCaptionTagline").textContent = line.tagline;

    const stage = document.getElementById("heroStage");
    stage.innerHTML = renderItemVisual(
      {
        id: `hero_${line.id}`,
        name: line.name,
        image: line.featuredImage,
        fallbackImage: line.featuredFallback,
        mockup: line.featuredMockup
      },
      "hero"
    );

    document.querySelectorAll(".hero-line-pill").forEach((pill, i) => {
      const isAct = i === index;
      pill.classList.toggle("active", isAct);
      pill.setAttribute("aria-selected", String(isAct));
    });

    if (userTriggered || window.scrollY < 420) {
      if (userTriggered) lockScrollThemeBriefly(1200);
      applyChameleonTheme(line.id);
    }
  }

  function startHeroAutoplay() {
    stopHeroAutoplay();
    heroTimer = setInterval(() => {
      selectHeroLine((activeHeroIndex + 1) % LINES.length, false);
    }, 6200);
  }

  function stopHeroAutoplay() {
    if (heroTimer) {
      clearInterval(heroTimer);
      heroTimer = null;
    }
  }

  function restartHeroAutoplay() {
    stopHeroAutoplay();
    startHeroAutoplay();
  }

  /* ========================================================================
     3. RENDER DE LOS 9 BLOQUES POR LÍNEA (FULL-WIDTH + BENTO 2-COL APPLE)
     ======================================================================== */
  function renderLineSections() {
    const container = document.getElementById("linesContainer");
    const footerLines = document.getElementById("footerLineLinks");

    container.innerHTML = LINES.map((line, lineIdx) => {
      const lineProducts = PRODUCTS.filter((p) => p.lineId === line.id);
      const lineKits = KITS.filter((k) => k.lineId === line.id);
      const items = lineProducts.length > 0 ? lineProducts : lineKits;
      const isFullFlagship = line.layout === "full-light" || line.layout === "full-dark";
      const isDark = line.theme.isDark;
      const isKids = line.id === "divina-princess";
      const isBrazil = line.id === "brasilena-especializada";
      const isProMixed = line.layout === "pro-dark-bento";

      let bodyHtml = "";

      if (isFullFlagship && items.length === 1) {
        const item = items[0];
        const reversed = lineIdx % 2 === 1;
        bodyHtml = renderFullFlagshipTile(item, line, reversed);
      } else {
        const kidsIntro = isKids
          ? `<div class="kids-editorial-note reveal">
               <strong>Cuidado delicado con extracto de semilla de uva antioxidante:</strong>
               fórmulas suaves y sutiles desarrolladas especialmente para desenredar, hidratar y controlar el frizz de la hebra infantil sin agredirla.
             </div>`
          : "";

        const brazilSwitcher = isBrazil
          ? `<div class="brazil-color-bar reveal" id="brazilSwitcher" role="tablist" aria-label="Rituales brasileños">
               ${Object.entries(line.subThemes)
                 .map(
                   ([key, st], idx) => `
                 <button
                   class="brazil-pill-btn btn-liquid ${idx === 0 ? "active" : ""}"
                   data-brazil-theme="${key}"
                   data-tooltip="Atmósfera del ritual: ${st.label}"
                   style="--chip-color: ${st.primary}; --chip-rgb: ${st.rgb};"
                   role="tab"
                   aria-selected="${idx === 0}"
                 >
                   <span class="pill-swatch" style="background: ${st.primary};"></span>
                   <span>${st.label}</span>
                 </button>`
                 )
                 .join("")}
             </div>`
          : "";

        const useAlternatingRows = items.length <= 3;

        bodyHtml = `
          ${kidsIntro}
          ${brazilSwitcher}
          ${
            useAlternatingRows
              ? `<div class="editorial-stack">
                   ${items
                     .map((item, idx) => renderEditorialRow(item, line, idx % 2 === 1))
                     .join("")}
                 </div>`
              : `<div class="bento-grid-2">
                   ${items
                     .map((item) => renderBentoTile(item, line, false))
                     .join("")}
                 </div>`
          }`;
      }

      const kitsFooterHtml =
        lineKits.length > 0
          ? `<div class="module-kits-footer reveal">
               <div class="module-kits-note">
                 <strong>${
                   lineKits.length === 1
                     ? `Disponible en 1 Kit Profesional de ${line.shortName}`
                     : `${lineKits.length} Kits Profesionales disponibles en ${line.shortName}`
                 }</strong>
                 — sistemas completos con protocolo paso a paso.
               </div>
               <button class="apple-text-link" data-jump-kits="${line.kitsFilterKey}">
                 <span>Explorar kits de ${line.shortName}</span>
                 ${UI_ICONS.arrowRight}
               </button>
             </div>`
          : "";

      return `
      <section
        class="apple-line-module ${isDark ? "is-dark" : ""}"
        id="linea-${line.id}"
        data-line-section="${line.id}"
        style="
          --line-primary: ${line.theme.primary};
          --line-secondary: ${line.theme.secondary};
          --line-rgb: ${line.theme.rgb};
          --line-ink: ${line.theme.ink};
          --line-muted: ${line.theme.muted};
          --line-studio-bg: ${line.theme.studioBg};
          --line-halo: ${line.theme.halo};
        "
      >
        <div class="apple-container">
          <div class="module-header ${isFullFlagship ? "" : "centered"} reveal">
            <div class="line-kicker-row">
              <span class="line-index-pill"><span class="line-color-dot" aria-hidden="true"></span>Línea ${line.number}</span>
              <span class="line-badge-text">${line.badge}</span>
            </div>
            <h2 class="module-title">${line.name}</h2>
            <p class="module-subtitle">${line.heroDesc}</p>
          </div>

          ${bodyHtml}
          ${kitsFooterHtml}
        </div>
      </section>`;
    }).join("");

    // Enlaces rápidos en Footer
    footerLines.innerHTML = LINES.map(
      (l) => `<li><a href="#linea-${l.id}">${l.number}. ${l.shortName}</a></li>`
    ).join("");

    // Selector interactivo de color para Línea Brasileña
    const brazilSwitcher = document.getElementById("brazilSwitcher");
    if (brazilSwitcher) {
      brazilSwitcher.addEventListener("click", (e) => {
        const btn = e.target.closest(".brazil-pill-btn");
        if (!btn) return;
        const key = btn.dataset.brazilTheme;
        const line = LINE_MAP["brasilena-especializada"];
        const st = line.subThemes[key];
        if (!st) return;

        brazilSwitcher.querySelectorAll(".brazil-pill-btn").forEach((b) => {
          const isAct = b === btn;
          b.classList.toggle("active", isAct);
          b.setAttribute("aria-selected", String(isAct));
        });

        const section = document.getElementById("linea-brasilena-especializada");
        section.style.setProperty("--line-primary", st.primary);
        section.style.setProperty("--line-secondary", st.secondary);
        section.style.setProperty("--line-rgb", st.rgb);

        section.querySelectorAll(".bento-tile, .editorial-row").forEach((tile) => {
          tile.classList.toggle("is-highlighted", tile.dataset.itemCard === st.kitId);
        });

        lockScrollThemeBriefly(1200);
        applyChameleonTheme("brasilena-especializada", st);
      });
    }
  }

  function renderEditorialRow(item, line, reversed = false) {
    let accent = line.theme.primary;
    let secondary = line.theme.secondary;
    let rgb = line.theme.rgb;

    if (item.subThemeKey && line.subThemes && line.subThemes[item.subThemeKey]) {
      accent = line.subThemes[item.subThemeKey].primary;
      secondary = line.subThemes[item.subThemeKey].secondary;
      rgb = line.subThemes[item.subThemeKey].rgb;
    }

    const sizeLabel = item.kind === "kit" ? item.badge : item.size;

    return `
    <article
      class="editorial-row ${reversed ? "reversed" : ""} reveal"
      data-item-card="${item.id}"
      style="--card-accent: ${accent}; --card-secondary: ${secondary}; --card-rgb: ${rgb};"
    >
      <div class="editorial-row-visual" data-open-item="${item.id}" data-open-tab="uso" data-tooltip="Ver ficha técnica y paso a paso" role="button" tabindex="0" aria-label="Ver detalles de ${item.name}">
        <span class="editorial-float-size">${sizeLabel}</span>
        ${renderItemVisual(item, "row")}
      </div>

      <div class="editorial-row-copy">
        <div class="editorial-copy-head">
          <span class="editorial-micro-kicker">${line.shortName} · ${sizeLabel}</span>
          <h3 class="product-name-lg var-weight-title">${item.name}</h3>
          <p class="bento-sub">${item.subtitle}</p>
        </div>

        <p class="product-lead-text">${item.purpose}</p>

        <div class="editorial-specs-open">
          <div>
            <div class="spec-label">Cabello ideal</div>
            <div class="spec-value">${item.idealHair}</div>
          </div>

          ${
            item.contents
              ? `<div>
                   <div class="spec-label">Qué incluye</div>
                   <div class="spec-value">${item.contents.join(" · ")}</div>
                 </div>`
              : ""
          }

          <div>
            <div class="spec-label">Activos clave</div>
            <div class="actives-row">
              ${item.actives
                .slice(0, 4)
                .map((a) => `<span class="active-chip" data-tooltip="Activo profesional de la fórmula">${a}</span>`)
                .join("")}
            </div>
          </div>
        </div>

        <div class="card-cta-row">
          <a
            href="${getWhatsAppUrl(item.name)}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-pill btn-pill-accent btn-glow"
            data-tooltip="Asesoría directa por WhatsApp"
          >
            ${UI_ICONS.whatsapp}
            <span>Consultar por WhatsApp</span>
          </a>
          <button class="btn-pill btn-pill-ghost-editorial btn-liquid" data-open-item="${item.id}" data-open-tab="uso" data-tooltip="Ver paso a paso profesional">
            <span>Ver modo de uso</span>
            ${UI_ICONS.arrowRight}
          </button>
        </div>
      </div>
    </article>`;
  }

  function renderFullFlagshipTile(item, line, reversed = false) {
    return `
    <article
      class="flagship-split ${reversed ? "reversed" : ""} reveal"
      data-item-card="${item.id}"
      style="--card-accent: ${line.theme.primary}; --card-secondary: ${line.theme.secondary}; --card-rgb: ${line.theme.rgb};"
    >
      <div class="flagship-info-col">
        <div>
          <h3 class="product-name-lg var-weight-title">${item.name}</h3>
          <p class="product-lead-text" style="margin-top: 8px;">${item.purpose}</p>
        </div>

        <div class="spec-blocks">
          <div>
            <div class="spec-label">Beneficios principales</div>
            <ul class="benefit-mini-list">
              ${item.benefits
                .slice(0, 3)
                .map((b) => `<li><span class="benefit-check" data-tooltip="Beneficio comprobado en salón">✓</span><span>${b}</span></li>`)
                .join("")}
            </ul>
          </div>

          <div>
            <div class="spec-label">Cabello ideal</div>
            <div class="spec-value">${item.idealHair}</div>
          </div>

          <div>
            <div class="spec-label">Activos clave</div>
            <div class="actives-row">
              ${item.actives.map((a) => `<span class="active-chip" data-tooltip="Activo profesional de la fórmula">${a}</span>`).join("")}
            </div>
          </div>
        </div>

        <div class="card-cta-row">
          <a
            href="${getWhatsAppUrl(item.name)}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-pill btn-pill-accent btn-glow"
            data-tooltip="Asesoría directa por WhatsApp"
          >
            ${UI_ICONS.whatsapp}
            <span>Consultar por WhatsApp</span>
          </a>
          <button class="btn-pill btn-pill-ghost-editorial btn-liquid" data-open-item="${item.id}" data-open-tab="uso" data-tooltip="Ver paso a paso profesional">
            <span>Ver modo de uso</span>
            ${UI_ICONS.arrowRight}
          </button>
        </div>
      </div>

      <div class="flagship-visual-col" data-open-item="${item.id}" data-open-tab="uso" data-tooltip="Ver ficha técnica y paso a paso" role="button" tabindex="0" aria-label="Ver detalles de ${item.name}">
        <span class="flagship-size-tag">${item.size}</span>
        <div class="flagship-stage">
          ${renderItemVisual(item, "flag")}
        </div>
      </div>
    </article>`;
  }

  function renderBentoTile(item, line, isWide = false) {
    let accent = line.theme.primary;
    let secondary = line.theme.secondary;
    let rgb = line.theme.rgb;

    if (item.subThemeKey && line.subThemes && line.subThemes[item.subThemeKey]) {
      accent = line.subThemes[item.subThemeKey].primary;
      secondary = line.subThemes[item.subThemeKey].secondary;
      rgb = line.subThemes[item.subThemeKey].rgb;
    }

    const sizeLabel = item.kind === "kit" ? item.badge : item.size;

    return `
    <article
      class="bento-tile ${isWide ? "is-wide" : ""} reveal"
      data-item-card="${item.id}"
      style="--card-accent: ${accent}; --card-secondary: ${secondary}; --card-rgb: ${rgb};"
    >
      <div class="bento-visual-stage" data-open-item="${item.id}" data-open-tab="uso" data-tooltip="Ver ficha técnica y paso a paso" role="button" tabindex="0" aria-label="Ver detalles de ${item.name}">
        <span class="bento-size-badge"><span class="line-color-dot" style="background:${accent}; box-shadow: 0 0 8px rgba(${rgb},0.9);"></span>${sizeLabel}</span>
        ${renderItemVisual(item, "bento")}
      </div>

      <div class="bento-copy">
        <div>
          <h3 class="bento-title var-weight-title">${item.name}</h3>
          <p class="bento-sub">${item.subtitle}</p>
        </div>

        <p class="bento-purpose">${item.purpose}</p>

        <div class="bento-meta-strip">
          <div>
            <div class="spec-label">Cabello ideal</div>
            <div class="spec-value">${item.idealHair}</div>
          </div>

          ${
            item.contents
              ? `<div>
                   <div class="spec-label">Qué incluye</div>
                   <div class="spec-value">${item.contents.join(" · ")}</div>
                 </div>`
              : ""
          }

          <div>
            <div class="spec-label">Activos clave</div>
            <div class="actives-row">
              ${item.actives
                .slice(0, 4)
                .map((a) => `<span class="active-chip" data-tooltip="Activo profesional de la fórmula">${a}</span>`)
                .join("")}
            </div>
          </div>
        </div>

        <div class="card-cta-row">
          <a
            href="${getWhatsAppUrl(item.name)}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-pill btn-pill-sm btn-pill-accent btn-glow"
            data-tooltip="Asesoría directa por WhatsApp"
          >
            ${UI_ICONS.whatsapp}
            <span>Consultar por WhatsApp</span>
          </a>
          <button class="btn-pill btn-pill-sm btn-pill-ghost-editorial btn-liquid" data-open-item="${item.id}" data-open-tab="uso" data-tooltip="Ver paso a paso profesional">
            <span>Ver modo de uso</span>
          </button>
        </div>
      </div>
    </article>`;
  }

  /* ========================================================================
     4. SECCIÓN EXCLUSIVA: KITS PROFESIONALES (CARRUSEL APPLE + CUADRÍCULA)
     ======================================================================== */
  function initKitsSection() {
    const filterBar = document.getElementById("kitsFilterBar");
    filterBar.innerHTML = KIT_FILTERS.map((f) => {
      const count = f.id === "todos" ? KITS.length : KITS.filter((k) => k.categories.includes(f.id)).length;
      return `
      <button
        class="kit-filter-pill btn-liquid ${f.id === activeKitFilter ? "active" : ""}"
        data-kit-filter="${f.id}"
        data-tooltip="Filtrar kits: ${f.label}"
        role="tab"
        aria-selected="${f.id === activeKitFilter}"
      >
        ${f.label} (${count})
      </button>`;
    }).join("");

    filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".kit-filter-pill");
      if (!btn) return;
      setKitFilter(btn.dataset.kitFilter, true);
    });

    const toggleBtn = document.getElementById("kitsViewToggle");
    updateViewToggleUi();
    toggleBtn.addEventListener("click", () => {
      isKitsGridMode = !isKitsGridMode;
      const track = document.getElementById("kitsGrid");
      const shell = document.getElementById("kitsCarouselShell");
      track.classList.toggle("is-carousel", !isKitsGridMode);
      track.classList.toggle("is-grid", isKitsGridMode);
      shell.classList.toggle("grid-mode", isKitsGridMode);
      toggleBtn.setAttribute("aria-pressed", String(isKitsGridMode));
      updateViewToggleUi();
      updateCarouselArrows();
    });

    const track = document.getElementById("kitsGrid");
    document.getElementById("kitsPrevBtn").addEventListener("click", () => {
      track.scrollBy({ left: -404, behavior: "smooth" });
    });
    document.getElementById("kitsNextBtn").addEventListener("click", () => {
      track.scrollBy({ left: 404, behavior: "smooth" });
    });
    track.addEventListener("scroll", updateCarouselArrows, { passive: true });
    window.addEventListener("resize", updateCarouselArrows, { passive: true });

    renderKitsShelf();
  }

  function updateViewToggleUi() {
    const iconEl = document.getElementById("kitsViewToggleIcon");
    const textEl = document.getElementById("kitsViewToggleText");
    if (isKitsGridMode) {
      iconEl.innerHTML = UI_ICONS.carousel;
      textEl.textContent = "Volver a vista carrusel";
    } else {
      iconEl.innerHTML = UI_ICONS.grid;
      textEl.textContent = "Ver los 20 en cuadrícula";
    }
  }

  function setKitFilter(filterId, updateGlobal = true) {
    activeKitFilter = filterId;
    const filterObj = KIT_FILTERS.find((f) => f.id === filterId) || KIT_FILTERS[0];

    document.querySelectorAll(".kit-filter-pill").forEach((b) => {
      const isAct = b.dataset.kitFilter === filterId;
      b.classList.toggle("active", isAct);
      b.setAttribute("aria-selected", String(isAct));
    });

    if (updateGlobal && filterObj.lineId) {
      lockScrollThemeBriefly(950);
      applyChameleonTheme(filterObj.lineId);
    }

    renderKitsShelf();
  }

  function renderKitsShelf() {
    const track = document.getElementById("kitsGrid");
    const filtered =
      activeKitFilter === "todos"
        ? KITS
        : KITS.filter((k) => k.categories.includes(activeKitFilter));

    const activeFilterObj = KIT_FILTERS.find((f) => f.id === activeKitFilter);
    document.getElementById("kitsCounterBadge").textContent =
      `${activeFilterObj.label} · Mostrando ${filtered.length} de ${KITS.length} Kits`;

    track.innerHTML = filtered
      .map((kit) => {
        const line = LINE_MAP[kit.lineId];
        let primary = line.theme.primary;
        let rgb = line.theme.rgb;

        if (kit.subThemeKey && line.subThemes && line.subThemes[kit.subThemeKey]) {
          primary = line.subThemes[kit.subThemeKey].primary;
          rgb = line.subThemes[kit.subThemeKey].rgb;
        }

        return `
        <article
          class="kit-card"
          style="--kit-primary: ${primary}; --kit-rgb: ${rgb};"
        >
          <div>
            <div class="kit-top-meta">
              <span class="kit-line-tag"><span class="kit-color-dot" aria-hidden="true"></span>${line.shortName} · ${kit.badge}</span>
              <span class="kit-num-pill">${String(kit.number).padStart(2, "0")}/20</span>
            </div>

            <div class="kit-visual-stage" data-open-item="${kit.id}" data-open-tab="uso" data-tooltip="Ver protocolo completo de este kit" role="button" tabindex="0" aria-label="Ver modo de uso de ${kit.name}">
              ${renderItemVisual(kit, "kit")}
            </div>
          </div>

          <div class="kit-body">
            <div>
              <h3 class="kit-title var-weight-title">${kit.name}</h3>
              <p class="kit-subtitle">${kit.subtitle}</p>
            </div>

            <div class="kit-includes-box">
              <div class="kit-includes-label">Qué incluye este kit</div>
              <ul class="kit-includes-list">
                ${kit.contents
                  .map((c) => `<li>${UI_ICONS.check}<span>${c}</span></li>`)
                  .join("")}
              </ul>
            </div>

            <p class="kit-purpose-text">${kit.purpose}</p>
            <p class="kit-ideal-line"><strong>Ideal para:</strong> ${kit.idealHair}</p>
          </div>

          <div class="kit-actions">
            <a
              href="${getWhatsAppUrl(kit.name)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-pill btn-pill-sm btn-pill-accent btn-glow"
              data-tooltip="Asesoría directa por WhatsApp"
            >
              ${UI_ICONS.whatsapp}
              <span>Consultar por WhatsApp</span>
            </a>
            <button class="btn-pill btn-pill-sm btn-pill-ghost-editorial btn-liquid" data-open-item="${kit.id}" data-open-tab="uso" data-tooltip="Ver paso a paso del kit">
              <span>Ver modo de uso</span>
            </button>
          </div>
        </article>`;
      })
      .join("");

    track.scrollLeft = 0;
    requestAnimationFrame(updateCarouselArrows);
  }

  function updateCarouselArrows() {
    const track = document.getElementById("kitsGrid");
    const prevBtn = document.getElementById("kitsPrevBtn");
    const nextBtn = document.getElementById("kitsNextBtn");
    if (!track || !prevBtn || !nextBtn || isKitsGridMode) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    prevBtn.classList.toggle("hidden", track.scrollLeft <= 10);
    nextBtn.classList.toggle("hidden", maxScroll <= 10 || track.scrollLeft >= maxScroll - 10);
  }

  /* ========================================================================
     5. DIAGNÓSTICO CAPILAR INTERACTIVO (3 PASOS ESTILO APPLE)
     ======================================================================== */
  const QUIZ_STEPS = [
    {
      step: 1,
      key: "hairType",
      label: "1. Tipo de cabello",
      question: "¿Cuál es tu tipo de cabello?",
      hint: "Selecciona la condición que mejor describe tu fibra capilar actual.",
      options: [
        { value: "afro", title: "Natural / Afro", desc: "Grueso, crespo, abundante o de alta resistencia" },
        { value: "rubio", title: "Rubio / Decolorado", desc: "Con mechas, balayage, platinado o teñido claro" },
        { value: "danado", title: "Dañado / Seco", desc: "Opaco, poroso, quebradizo o sobreprocesado" },
        { value: "frizz", title: "Con Frizz / Rebelde", desc: "Ondulado, esponjado o difícil de disciplinar" },
        { value: "infantil", title: "Cabello Infantil (Niñas)", desc: "Hebra delicada que se enreda o esponja" }
      ]
    },
    {
      step: 2,
      key: "goal",
      label: "2. Objetivo",
      question: "¿Qué objetivo buscas lograr?",
      hint: "Ajustaremos la fórmula exacta según el resultado que esperas.",
      options: [
        { value: "alisado", title: "Alisado profesional", desc: "Cabello liso, disciplinado y con brillo de salón" },
        { value: "matizar", title: "Matizar y alisar", desc: "Alisar protegiendo el tono frío de cabellos rubios" },
        { value: "mantener", title: "Mantener mi alisado", desc: "Prolongar tu keratina con limpieza sin sal e hidratación" },
        { value: "reparacion", title: "Reparación y brillo express", desc: "Rescatar puntas, nutrir profundamente y controlar frizz" }
      ]
    },
    {
      step: 3,
      key: "format",
      label: "3. Formato",
      question: "¿Prefieres producto individual o kit completo?",
      hint: "Te mostraremos la presentación ideal junto a su guía paso a paso.",
      options: [
        { value: "producto", title: "Producto individual", desc: "Un tratamiento puntual para tu rutina o servicio de salón" },
        { value: "kit", title: "Kit completo profesional", desc: "Sistema paso a paso diseñado para trabajar en sinergia" }
      ]
    }
  ];

  function computeDiagnosis() {
    const { hairType, goal, format } = quizState;
    let recId = "kit-luxurio-profesional";

    if (hairType === "infantil") {
      recId =
        goal === "mantener" || goal === "reparacion"
          ? "kit-cuidado-especial-ninas"
          : "kit-divas-princess-gel";
    } else if (hairType === "rubio" || goal === "matizar") {
      if (goal === "mantener") recId = "kit-postcuidado-matiz-blond";
      else if (format === "producto") recId = "eco-plastia-blond-1l";
      else recId = "kit-eco-plastia-blond";
    } else if (hairType === "afro") {
      if (goal === "mantener") recId = format === "producto" ? "shampoo-hidratante-luxurio" : "kit-pos-cuidado-luxurio";
      else if (goal === "reparacion") recId = format === "producto" ? "botox-alisante-500" : "kit-cirugia-plastica";
      else recId = format === "producto" ? "ecoplastia-natural-1l" : "kit-ecoplastia-natacion";
    } else if (hairType === "danado") {
      if (goal === "reparacion") recId = format === "producto" ? "ampolla-botox-cirugia" : "kit-celulas-madres";
      else if (goal === "mantener") recId = format === "producto" ? "repolarizador-laxl" : "kit-pos-keratina-laxl";
      else recId = format === "producto" ? "keratina-argan-1l" : "kit-keratina-argan";
    } else {
      if (goal === "mantener") recId = format === "producto" ? "mascarilla-luxurio" : "kit-pos-cuidado-luxurio";
      else if (goal === "reparacion") recId = format === "producto" ? "elixir-magic" : "kit-pos-keratina-laxl";
      else recId = format === "producto" ? "keratina-luxy-gel" : "kit-luxurio-profesional";
    }

    return ALL_ITEMS.find((i) => i.id === recId) || KITS[6];
  }

  function renderQuiz() {
    const shell = document.getElementById("quizShell");

    if (quizState.step === 4) {
      const rec = computeDiagnosis();
      const line = LINE_MAP[rec.lineId];
      const subTheme = rec.subThemeKey && line.subThemes ? line.subThemes[rec.subThemeKey] : null;
      const accent = subTheme?.primary || line.theme.primary;
      const rgb = subTheme?.rgb || line.theme.rgb;

      lockScrollThemeBriefly(1500);
      applyChameleonTheme(line.id, subTheme);
      shell.classList.add("has-result");

      const hairLabel = QUIZ_STEPS[0].options.find((o) => o.value === quizState.hairType)?.title || "";
      const goalLabel = QUIZ_STEPS[1].options.find((o) => o.value === quizState.goal)?.title || "";

      shell.innerHTML = `
        <div class="diag-stepper">
          ${QUIZ_STEPS.map((s) => `<span class="diag-step-pill done">✓ ${s.label}</span>`).join("")}
        </div>

        <div class="diag-result-grid">
          <div class="diag-result-stage">
            <div class="diag-result-halo" aria-hidden="true"></div>
            ${renderItemVisual(rec, "quiz")}
          </div>

          <div>
            <span class="diag-result-badge">Recomendación Ideal · ${line.name}</span>
            <h3 class="diag-result-title">${rec.name}</h3>
            <p class="diag-result-copy">
              Calibrado para <strong>${hairLabel}</strong> con objetivo de <strong>${goalLabel}</strong>. ${rec.purpose}
            </p>

            ${
              rec.contents
                ? `<div class="kit-includes-box" style="margin-bottom: 14px; --kit-primary: ${accent};">
                     <div class="kit-includes-label">Qué incluye este sistema</div>
                     <ul class="kit-includes-list">
                       ${rec.contents.map((c) => `<li>${UI_ICONS.check}<span>${c}</span></li>`).join("")}
                     </ul>
                   </div>`
                : ""
            }

            <div class="diag-steps-box">
              <div class="spec-label" style="--card-accent: ${accent};">Resumen de uso paso a paso</div>
              <div class="diag-steps-list">
                ${rec.steps.slice(0, 3).map((s, idx) => `<div><strong>${idx + 1}.</strong> ${s}</div>`).join("")}
              </div>
            </div>

            <div class="diag-result-actions">
              <a
                href="${getWhatsAppUrl(rec.name, `Mi diagnóstico capilar es: ${hairLabel} y busco ${goalLabel}`)}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-pill btn-pill-accent btn-glow"
                data-tooltip="Asesoría directa por WhatsApp"
              >
                ${UI_ICONS.whatsapp}
                <span>Consultar por WhatsApp</span>
              </a>
              <button class="btn-pill btn-pill-outline-gold btn-liquid" data-open-item="${rec.id}" data-open-tab="uso" data-tooltip="Ver paso a paso completo">
                <span>Ver modo de uso completo</span>
              </button>
              <button class="diag-restart-link" id="quizRestartBtn">Repetir diagnóstico</button>
            </div>
          </div>
        </div>
      `;

      document.getElementById("quizRestartBtn").addEventListener("click", () => {
        quizState.step = 1;
        quizState.hairType = null;
        quizState.goal = null;
        quizState.format = null;
        shell.classList.remove("has-result");
        renderQuiz();
      });
      return;
    }

    shell.classList.remove("has-result");
    const current = QUIZ_STEPS[quizState.step - 1];
    const selectedVal = quizState[current.key];

    shell.innerHTML = `
      <div class="diag-stepper">
        ${QUIZ_STEPS.map(
          (s) => `
          <span class="diag-step-pill ${s.step < quizState.step ? "done" : s.step === quizState.step ? "active" : ""}">
            ${s.step < quizState.step ? "✓ " : ""}${s.label}
          </span>`
        ).join("")}
      </div>

      <h3 class="diag-question">${current.question}</h3>
      <p class="diag-hint">${current.hint}</p>

      <div class="diag-options">
        ${current.options
          .map(
            (opt) => `
          <button class="diag-option ${selectedVal === opt.value ? "selected" : ""}" data-quiz-val="${opt.value}">
            <strong>${opt.title}</strong>
            <span>${opt.desc}</span>
          </button>`
          )
          .join("")}
      </div>

      <div class="diag-nav-row">
        <button class="btn-pill btn-pill-sm btn-pill-outline-gold" id="quizBackBtn" ${quizState.step === 1 ? 'disabled style="opacity:0.35;pointer-events:none;"' : ""}>
          ← Anterior
        </button>
        <button class="btn-pill btn-pill-sm btn-pill-gold" id="quizNextBtn" ${!selectedVal ? 'disabled style="opacity:0.4;pointer-events:none;"' : ""}>
          ${quizState.step === 3 ? "Ver mi recomendación" : "Siguiente →"}
        </button>
      </div>
    `;

    shell.querySelectorAll(".diag-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        quizState[current.key] = btn.dataset.quizVal;
        renderQuiz();
        setTimeout(() => {
          if (quizState.step < 4 && quizState[current.key]) {
            quizState.step += 1;
            renderQuiz();
          }
        }, 200);
      });
    });

    const backBtn = document.getElementById("quizBackBtn");
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        if (quizState.step > 1) {
          quizState.step -= 1;
          renderQuiz();
        }
      });
    }

    const nextBtn = document.getElementById("quizNextBtn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (quizState[current.key]) {
          quizState.step += 1;
          renderQuiz();
        }
      });
    }
  }

  /* ========================================================================
     6. RUTINAS DE SALÓN (4 TARJETAS EDUCATIVAS EN MODAL)
     ======================================================================== */
  function renderGuides() {
    const grid = document.getElementById("guidesGrid");
    grid.innerHTML = SALON_GUIDES.map((g) => {
      const line = LINE_MAP[g.lineId] || LINES[0];
      return `
      <button
        class="routine-card reveal"
        data-open-guide="${g.id}"
        style="--routine-color: ${line.theme.primary}; --routine-rgb: ${line.theme.rgb};"
      >
        <div>
          <div class="routine-meta">
            <span class="routine-tag">${g.tag}</span>
            <span class="routine-time">${g.readTime} de lectura</span>
          </div>
          <h3 style="margin-top: 12px;">${g.title}</h3>
          <p style="margin-top: 10px;">${g.excerpt}</p>
        </div>
        <span class="routine-cta">
          <span>Leer rutina completa</span>
          ${UI_ICONS.arrowRight}
        </span>
      </button>`;
    }).join("");
  }

  function openGuideModal(guideId) {
    const guide = SALON_GUIDES.find((g) => g.id === guideId);
    if (!guide) return;
    const line = LINE_MAP[guide.lineId] || LINES[0];

    lockScrollThemeBriefly(1000);
    applyChameleonTheme(line.id);

    const dialog = document.getElementById("modalDialog");
    dialog.style.setProperty("--modal-primary", line.theme.primary);
    dialog.style.setProperty("--modal-rgb", line.theme.rgb);

    document.getElementById("modalBody").innerHTML = `
      <div class="guide-modal-wrap">
        <span class="modal-eyebrow">${guide.tag} · ${guide.readTime} de lectura</span>
        <h3 class="modal-headline" style="margin: 10px 0 12px;">${guide.title}</h3>
        <p class="modal-purpose" style="margin-bottom: 18px;">${guide.excerpt}</p>

        ${guide.sections
          .map(
            (s) => `
          <div class="guide-block">
            <h4>${s.heading}</h4>
            <p>${s.text}</p>
          </div>`
          )
          .join("")}

        <div class="modal-cta-bar" style="margin-top: 24px;">
          <a
            href="${getWhatsAppUrl(`asesoría sobre ${guide.title}`)}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-pill btn-pill-gold"
          >
            ${UI_ICONS.whatsapp}
            <span>Consultar por WhatsApp</span>
          </a>
          <a href="#linea-${guide.recommendedLineId}" class="btn-pill btn-pill-outline-gold" id="guideJumpLineBtn">
            <span>Ver línea recomendada</span>
          </a>
        </div>
      </div>
    `;

    const jumpBtn = document.getElementById("guideJumpLineBtn");
    if (jumpBtn) jumpBtn.addEventListener("click", closeModal);
    showModal();
  }

  /* ========================================================================
     7. MODAL LIMPIO ESTILO APPLE (MODO DE USO, BENEFICIOS Y TIPS)
     ======================================================================== */
  function openItemModal(itemId, defaultTab = "uso") {
    const item = ALL_ITEMS.find((i) => i.id === itemId);
    if (!item) return;

    const line = LINE_MAP[item.lineId] || LINES[0];
    const subTheme = item.subThemeKey && line.subThemes ? line.subThemes[item.subThemeKey] : null;
    const primary = subTheme?.primary || line.theme.primary;
    const rgb = subTheme?.rgb || line.theme.rgb;

    lockScrollThemeBriefly(1200);
    applyChameleonTheme(line.id, subTheme);

    const dialog = document.getElementById("modalDialog");
    dialog.style.setProperty("--modal-primary", primary);
    dialog.style.setProperty("--modal-rgb", rgb);

    const tabs = [
      { id: "beneficios", label: "Beneficios" },
      { id: "uso", label: "Modo de Uso Paso a Paso" },
      { id: "estilista", label: "Tips de Estilista" }
    ];
    const initialTab = tabs.some((t) => t.id === defaultTab) ? defaultTab : "uso";

    document.getElementById("modalBody").innerHTML = `
      <div class="modal-product-grid">
        <div class="modal-stage-col">
          <div class="modal-visual-stage">
            ${renderItemVisual(item, "modal")}
          </div>

          <div class="modal-specs-card">
            <div>
              <div class="spec-label">Cabello ideal</div>
              <div class="spec-value">${item.idealHair}</div>
            </div>

            ${
              item.contents
                ? `<div>
                     <div class="spec-label">Qué incluye este kit</div>
                     <ul class="kit-includes-list">
                       ${item.contents.map((c) => `<li>${UI_ICONS.check}<span>${c}</span></li>`).join("")}
                     </ul>
                   </div>`
                : ""
            }

            <div>
              <div class="spec-label">Activos clave</div>
              <div class="actives-row">
                ${item.actives.map((a) => `<span class="active-chip">${a}</span>`).join("")}
              </div>
            </div>
          </div>
        </div>

        <div class="modal-info-col">
          <span class="modal-eyebrow">${line.name} · ${item.kind === "kit" ? item.badge : item.size}</span>
          <h3 class="modal-headline">${item.name}</h3>
          <p class="modal-purpose">${item.purpose}</p>

          <div class="modal-tabs" role="tablist">
            ${tabs
              .map(
                (t) => `
              <button
                class="modal-tab-btn ${t.id === initialTab ? "active" : ""}"
                data-modal-tab="${t.id}"
                role="tab"
                aria-selected="${t.id === initialTab}"
              >
                ${t.label}
              </button>`
              )
              .join("")}
          </div>

          <div class="modal-tab-panel" id="modalTabPanel"></div>

          <div class="modal-cta-bar">
            <a
              href="${getWhatsAppUrl(item.name)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-pill btn-pill-accent btn-glow"
              data-tooltip="Asesoría directa por WhatsApp"
            >
              ${UI_ICONS.whatsapp}
              <span>Consultar por WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    `;

    function renderTab(tabKey) {
      const panel = document.getElementById("modalTabPanel");
      if (tabKey === "beneficios") {
        panel.innerHTML = `
          <ul class="modal-list">
            ${item.benefits.map((b) => `<li><span class="modal-bullet">✓</span><span>${b}</span></li>`).join("")}
          </ul>`;
      } else if (tabKey === "uso") {
        panel.innerHTML = `
          <ol class="modal-list">
            ${item.steps.map((s, i) => `<li><span class="modal-bullet">${i + 1}</span><span>${s}</span></li>`).join("")}
          </ol>`;
      } else {
        panel.innerHTML = `
          <ul class="modal-list">
            ${item.stylistTips.map((t) => `<li><span class="modal-bullet">★</span><span>${t}</span></li>`).join("")}
          </ul>`;
      }
    }

    renderTab(initialTab);

    dialog.querySelectorAll(".modal-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        dialog.querySelectorAll(".modal-tab-btn").forEach((b) => {
          const isAct = b === btn;
          b.classList.toggle("active", isAct);
          b.setAttribute("aria-selected", String(isAct));
        });
        renderTab(btn.dataset.modalTab);
      });
    });

    showModal();
  }

  function showModal() {
    const backdrop = document.getElementById("detailModal");
    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    const backdrop = document.getElementById("detailModal");
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  /* ========================================================================
     8. BUSCADOR DESPLEGABLE ESTILO APPLE STORE
     ======================================================================== */
  function initAppleSearch() {
    const toggleBtn = document.getElementById("searchToggleBtn");
    const closeBtn = document.getElementById("searchCloseBtn");
    const panel = document.getElementById("appleSearchPanel");
    const backdrop = document.getElementById("searchBackdrop");
    const input = document.getElementById("liveSearchInput");
    const resultsBox = document.getElementById("searchResults");
    const quickLinks = document.getElementById("searchQuickLinks");

    function openSearch() {
      closeMobileDrawer();
      panel.classList.add("open");
      backdrop.classList.add("open");
      panel.setAttribute("aria-hidden", "false");
      backdrop.setAttribute("aria-hidden", "false");
      toggleBtn.setAttribute("aria-expanded", "true");
      setTimeout(() => input.focus(), 160);
    }

    function closeSearch() {
      panel.classList.remove("open");
      backdrop.classList.remove("open");
      panel.setAttribute("aria-hidden", "true");
      backdrop.setAttribute("aria-hidden", "true");
      toggleBtn.setAttribute("aria-expanded", "false");
    }

    window.closeAppleSearch = closeSearch;

    toggleBtn.addEventListener("click", () => {
      if (panel.classList.contains("open")) closeSearch();
      else openSearch();
    });

    closeBtn.addEventListener("click", closeSearch);
    backdrop.addEventListener("click", closeSearch);

    function runQuery(rawQuery) {
      const q = rawQuery.trim().toLowerCase();
      if (!q) {
        quickLinks.style.display = "block";
        resultsBox.innerHTML = "";
        return;
      }

      quickLinks.style.display = "none";
      const matches = ALL_ITEMS.filter((item) => {
        const line = LINE_MAP[item.lineId];
        const haystack = [
          item.name,
          item.subtitle,
          item.purpose,
          item.idealHair,
          line.name,
          ...(item.actives || []),
          ...(item.contents || [])
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      }).slice(0, 10);

      if (!matches.length) {
        resultsBox.innerHTML = `<div class="search-empty">No encontramos resultados para "${rawQuery}". Prueba con "Ecoplastia", "Blond", "Sin Formol", "Luxurio", "Argán", "Niñas" o "Brasileña".</div>`;
        return;
      }

      resultsBox.innerHTML = matches
        .map((m) => {
          const line = LINE_MAP[m.lineId];
          return `
          <button class="search-result-row" data-open-item="${m.id}" data-open-tab="uso">
            <span class="search-result-dot" style="background: ${line.theme.primary};"></span>
            <div>
              <div class="search-result-title">${m.name}</div>
              <div class="search-result-meta">${m.kind === "kit" ? "Kit Profesional" : "Producto"} · ${line.shortName}</div>
            </div>
          </button>`;
        })
        .join("");
    }

    input.addEventListener("input", () => runQuery(input.value));

    quickLinks.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-quick-query]");
      if (!btn) return;
      input.value = btn.dataset.quickQuery;
      runQuery(input.value);
      input.focus();
    });
  }

  /* ========================================================================
     9. OBSERVERS (ATMÓSFERA DINÁMICA EN SCROLL + ANIMACIONES EDITORIAL REVEAL)
     ======================================================================== */
  function initObserversAndScroll() {
    const visibleRatios = new Map();

    const lineObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const key = entry.target.dataset.lineSection || entry.target.id;
          if (entry.isIntersecting) {
            visibleRatios.set(key, { ratio: entry.intersectionRatio, el: entry.target });
          } else {
            visibleRatios.delete(key);
          }
        }

        if (Date.now() < lockScrollThemeUntil) return;

        let bestEntry = null;
        for (const val of visibleRatios.values()) {
          if (!bestEntry || val.ratio > bestEntry.ratio) {
            bestEntry = val;
          }
        }

        if (!bestEntry) return;

        const targetEl = bestEntry.el;
        if (targetEl.dataset.lineSection) {
          applyChameleonTheme(targetEl.dataset.lineSection);
        } else if (targetEl.id === "inicio") {
          const activeHeroLine = LINES[activeHeroIndex] || LINES[0];
          applyChameleonTheme(activeHeroLine.id);
        } else if (targetEl.id === "kits-exclusivos") {
          const filterObj = KIT_FILTERS.find((f) => f.id === activeKitFilter);
          applyChameleonTheme(filterObj?.lineId || "keratina-argan");
        }
      },
      {
        rootMargin: "-18% 0px -32% 0px",
        threshold: [0.05, 0.15, 0.3, 0.5, 0.75]
      }
    );

    const heroEl = document.getElementById("inicio");
    if (heroEl) lineObserver.observe(heroEl);
    document.querySelectorAll("[data-line-section]").forEach((sec) => lineObserver.observe(sec));
    const kitsEl = document.getElementById("kits-exclusivos");
    if (kitsEl) lineObserver.observe(kitsEl);

    // Clic en enlaces de línea del footer activa la atmósfera al instante
    document.querySelectorAll('a[href^="#linea-"]').forEach((link) => {
      link.addEventListener("click", () => {
        const lineId = link.getAttribute("href").replace("#linea-", "");
        if (LINE_MAP[lineId]) {
          lockScrollThemeBriefly(1100);
          applyChameleonTheme(lineId);
        }
      });
    });

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
    );

    document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

    const header = document.getElementById("siteHeader");
    const progress = document.getElementById("scrollProgress");
    window.addEventListener(
      "scroll",
      () => {
        const sc = window.scrollY;
        header.classList.toggle("scrolled", sc > 18);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = max > 0 ? `${Math.min(100, (sc / max) * 100)}%` : "0%";
      },
      { passive: true }
    );
  }

  /* ========================================================================
     10. EVENTOS GLOBALES Y MENÚ MÓVIL
     ======================================================================== */
  function initGlobalEvents() {
    document.addEventListener("click", (e) => {
      const itemTrigger = e.target.closest("[data-open-item]");
      if (itemTrigger) {
        if (window.closeAppleSearch) window.closeAppleSearch();
        closeMobileDrawer();
        openItemModal(itemTrigger.dataset.openItem, itemTrigger.dataset.openTab || "uso");
        return;
      }

      const guideTrigger = e.target.closest("[data-open-guide]");
      if (guideTrigger) {
        openGuideModal(guideTrigger.dataset.openGuide);
        return;
      }

      const jumpKits = e.target.closest("[data-jump-kits]");
      if (jumpKits) {
        const filterKey = jumpKits.dataset.jumpKits || "todos";
        setKitFilter(filterKey, true);
        const kitsSec = document.getElementById("kits-exclusivos");
        if (kitsSec) kitsSec.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal();
        if (window.closeAppleSearch) window.closeAppleSearch();
        closeMobileDrawer();
      }
      if (e.key === "Enter" && e.target.matches("[data-open-item]")) {
        openItemModal(e.target.dataset.openItem, e.target.dataset.openTab || "uso");
      }
    });

    document.getElementById("modalCloseBtn").addEventListener("click", closeModal);
    document.getElementById("detailModal").addEventListener("click", (e) => {
      if (e.target.id === "detailModal") closeModal();
    });

    const mobileBtn = document.getElementById("mobileMenuBtn");
    const drawer = document.getElementById("mobileDrawer");
    mobileBtn.addEventListener("click", () => {
      if (window.closeAppleSearch) window.closeAppleSearch();
      const open = drawer.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(open));
      drawer.setAttribute("aria-hidden", String(!open));
    });

    drawer.querySelectorAll(".mobile-nav-link").forEach((link) => {
      link.addEventListener("click", closeMobileDrawer);
    });
  }

  function closeMobileDrawer() {
    const drawer = document.getElementById("mobileDrawer");
    const mobileBtn = document.getElementById("mobileMenuBtn");
    if (drawer) {
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
    }
    if (mobileBtn) mobileBtn.setAttribute("aria-expanded", "false");
  }

  /* ========================================================================
     11. PRELOADER EDITORIAL (SVG LOGO DRAW) + SHIMMER + TOOLTIPS ELEGANTES
     ======================================================================== */
  function initPreloader() {
    const preloader = document.getElementById("lrPreloader");
    if (!preloader) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minDuration = prefersReduced ? 120 : 950;
    const startTime = performance.now();
    let dismissed = false;

    function dismissPreloader() {
      if (dismissed) return;
      dismissed = true;
      const elapsed = performance.now() - startTime;
      const wait = Math.max(0, minDuration - elapsed);
      setTimeout(() => {
        preloader.classList.add("is-hidden");
        document.body.classList.remove("is-preloading");
        setTimeout(() => {
          preloader.setAttribute("aria-hidden", "true");
        }, 700);
      }, wait);
    }

    // Marcar imágenes ya cacheadas para limpiar shimmer sin parpadeo
    function syncCachedImages() {
      document.querySelectorAll(".visual-frame.is-loading img").forEach((img) => {
        if (img.complete && img.naturalWidth > 0 && window.handleVisualLoad) {
          window.handleVisualLoad(img);
        }
      });
    }

    syncCachedImages();
    const heroImg = document.querySelector("#heroStage img");
    if (heroImg && !heroImg.complete) {
      heroImg.addEventListener("load", dismissPreloader, { once: true });
      heroImg.addEventListener("error", dismissPreloader, { once: true });
    } else {
      dismissPreloader();
    }

    window.addEventListener("load", () => {
      syncCachedImages();
      dismissPreloader();
    }, { once: true });

    // Respaldo máximo para nunca bloquear la visualización
    setTimeout(dismissPreloader, 2100);
  }

  function initTooltips() {
    const tooltipEl = document.getElementById("lrTooltip");
    const textEl = document.getElementById("lrTooltipText");
    if (!tooltipEl || !textEl) return;

    let activeTarget = null;

    function positionTooltip(target) {
      const rect = target.getBoundingClientRect();
      tooltipEl.classList.remove("is-bottom");

      const tipW = tooltipEl.offsetWidth || 180;
      const tipH = tooltipEl.offsetHeight || 34;
      const margin = 12;

      let left = rect.left + rect.width / 2 - tipW / 2;
      left = Math.max(margin, Math.min(window.innerWidth - tipW - margin, left));

      let top = rect.top - tipH - 10;
      let placeBottom = false;
      if (top < 74) {
        top = rect.bottom + 10;
        placeBottom = true;
      }

      tooltipEl.style.left = `${Math.round(left)}px`;
      tooltipEl.style.top = `${Math.round(top)}px`;
      tooltipEl.classList.toggle("is-bottom", placeBottom);
    }

    function showTooltip(target) {
      const msg = target.getAttribute("data-tooltip");
      if (!msg) return;
      activeTarget = target;
      textEl.textContent = msg;
      tooltipEl.setAttribute("aria-hidden", "false");
      tooltipEl.classList.add("is-visible");
      positionTooltip(target);
    }

    function hideTooltip() {
      activeTarget = null;
      tooltipEl.classList.remove("is-visible");
      tooltipEl.setAttribute("aria-hidden", "true");
    }

    document.addEventListener("pointerover", (e) => {
      if (e.pointerType === "touch") return;
      const target = e.target.closest("[data-tooltip]");
      if (target && target !== activeTarget) {
        showTooltip(target);
      }
    });

    document.addEventListener("pointerout", (e) => {
      if (!activeTarget) return;
      const related = e.relatedTarget;
      if (!related || !activeTarget.contains(related)) {
        const next = related && related.closest ? related.closest("[data-tooltip]") : null;
        if (next) showTooltip(next);
        else hideTooltip();
      }
    });

    document.addEventListener("focusin", (e) => {
      const target = e.target.closest("[data-tooltip]");
      if (target) showTooltip(target);
    });

    document.addEventListener("focusout", () => {
      hideTooltip();
    });

    window.addEventListener("scroll", hideTooltip, { passive: true });
    document.addEventListener("pointerdown", hideTooltip, { passive: true });
  }

  /* ========================================================================
     BOOTSTRAP
     ======================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    initHero();
    renderLineSections();
    initKitsSection();
    renderQuiz();
    renderGuides();
    initAppleSearch();
    initGlobalEvents();
    initObserversAndScroll();
    initTooltips();
    initPreloader();
  });
})();
