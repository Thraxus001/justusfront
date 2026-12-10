import "./style.css";
import controlPanel150Img from "./assets/control-panel-150kld.jpg";
import dosingPumpsImg from "./assets/dosing-pumps.jpg";
import panelSchneiderImg from "./assets/panel-schneider.jpg";
import panelSiemensImg from "./assets/panel-siemens.jpg";
import { icon } from "./components/icons";
import {
  bindShellInteractions,
  escapeHtml,
  initLightbox,
  renderFooter,
  renderHeader,
  renderProductCard,
} from "./components/shell";
import {
  getProductBySlug,
  PRODUCT_CATEGORIES,
  PRODUCTS,
  roDiagramImg,
  roPlantRoomImg,
  SERVICE_PILLARS,
  type ProductCategoryId,
} from "./data/products";

const rootEl = document.getElementById("landing-root");

if (rootEl) {
  let activeCategory: "all" | ProductCategoryId = "all";

  const panelShowcase = [
    {
      id: "150kld",
      label: "150 KLD STP Panel",
      tag: "Delta HMI + Flow Metering",
      src: controlPanel150Img,
      alt: "150 KLD treatment plant motor control panel with Delta HMI touchscreen, Aster flow meter, and HOA selector switches",
      caption: "150 KLD plant automation enclosure with Delta HMI, Schneider power analyzer, and Aster treated-water flow meter.",
    },
    {
      id: "schneider",
      label: "Schneider M172 Build",
      tag: "PLC + Dual Altivar VFDs",
      src: panelSchneiderImg,
      alt: "Interior of Schneider Electric M172 PLC and dual variable frequency drive panel with structured trunking",
      caption: "Internal craftsmanship: Schneider Modicon M172 PLC, dual VFDs, MCB protection, and numbered wire ferrules.",
    },
    {
      id: "siemens",
      label: "Siemens SIMATIC Rig",
      tag: "SIMATIC HMI + SINAMICS V20",
      src: panelSiemensImg,
      alt: "Siemens SIMATIC HMI and dual SINAMICS V20 variable frequency drive assembly driving M1 and M2 motors",
      caption: "Siemens SIMATIC HMI paired with dual SINAMICS V20 VFDs for synchronized duty/standby motor speed control.",
    },
  ];

  const roStages = getProductBySlug("industrial-ro-plant")?.stages ?? [];

  const filterTabs = [
    { id: "all" as const, label: `All Systems (${PRODUCTS.length})` },
    ...PRODUCT_CATEGORIES.map((cat) => ({
      id: cat.id,
      label: `${cat.label} (${PRODUCTS.filter((p) => p.category === cat.id).length})`,
    })),
  ];

  const chemicalsList = [
    {
      name: "Sodium Hypochlorite",
      use: "Potable water sterilization, storage tank disinfection, and STP final effluent chlorination.",
    },
    {
      name: "RO Antiscalant",
      use: "High-recovery scale dispersant protecting spiral-wound RO membranes from mineral fouling.",
    },
    {
      name: "Aluminium Sulphate",
      use: "Primary coagulant for rapid turbidity clarification in raw surface and borehole water plants.",
    },
    {
      name: "Low & High pH Chemicals",
      use: "Precision acid and alkali conditioning for scaling control and neutralization stages.",
    },
    {
      name: "Specialty Coagulants",
      use: "Polymer and blended coagulants engineered for high-solids effluent settling and sludge thickening.",
    },
    {
      name: "Industrial Disinfectants",
      use: "Plant-wide sanitizing and clean-in-place (CIP) treatment formulations.",
    },
  ];

  const advantages = [
    {
      num: "01",
      title: "Experienced and certified team",
      body: "Qualified water, electrical, and automation engineers handling design, fabrication, site installation, and commissioning.",
      icon: "shield" as const,
    },
    {
      num: "02",
      title: "Quality equipment and genuine parts",
      body: "Built using verified Siemens, Schneider, Delta, FRP composite, and stainless components backed by factory bench testing.",
      icon: "gauge" as const,
    },
    {
      num: "03",
      title: "Affordable, transparent pricing",
      body: "Clear itemized quotations matched to your raw water analysis, daily KLD capacity, and power profile without hidden extras.",
      icon: "layers" as const,
    },
    {
      num: "04",
      title: "Reliable after-sales maintenance",
      body: "Scheduled membrane servicing, chemical supply, PLC troubleshooting, and HVAC support across all 47 Kenyan counties.",
      icon: "wrench" as const,
    },
  ];

  rootEl.innerHTML = `
    <a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
    ${renderHeader("home", "/contact/")}

    <main id="main">
      <!-- Hero Section -->
      <section class="relative overflow-hidden bg-[#071A2F] text-white">
        <div class="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.08fr_1fr] lg:gap-14 lg:px-8 lg:py-24">
          <!-- Hero Copy -->
          <div>
            <div class="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium tracking-wide text-white/90 backdrop-blur-sm">
              <span>Mettito Automaton Ltd — Water, Controls &amp; Power</span>
            </div>

            <h1 class="mt-6 font-display text-4xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
              Engineered water plants, smart controls, dependable power.
            </h1>

            <p class="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              Mettito Automaton Ltd designs, builds, and maintains reverse osmosis systems, sewage treatment plants, PLC and SCADA panels, solar pumping, power distribution, and HVAC infrastructure across Kenya and East Africa.
            </p>

            <div class="mt-8 flex flex-wrap items-center gap-3.5">
              <a href="#products" class="btn gap-2 bg-sun px-6 py-3.5 text-ink hover:bg-white">
                <span>Explore equipment</span>
                ${icon("arrowRight", "h-4 w-4")}
              </a>
              <a href="/contact/" class="btn border border-white/30 bg-white/5 px-6 py-3.5 text-white hover:bg-white hover:text-ink">
                Request a quote
              </a>
              <a href="tel:+254184651075" class="inline-flex items-center gap-2 px-2 py-2 text-sm font-semibold text-white/85 transition-colors hover:text-sun">
                ${icon("phone", "h-4 w-4 text-sun")}
                <span>+254 184 651 075</span>
              </a>
            </div>

            <dl class="mt-12 grid grid-cols-2 gap-6 border-t border-white/15 pt-8 sm:grid-cols-4">
              <div>
                <dt class="text-[11px] font-medium uppercase tracking-wider text-white/60">Water Plants</dt>
                <dd class="mt-1 font-display text-lg font-bold text-white">RO, STP &amp; ETP</dd>
              </div>
              <div>
                <dt class="text-[11px] font-medium uppercase tracking-wider text-white/60">Automation</dt>
                <dd class="mt-1 font-display text-lg font-bold text-white">PLC &amp; SCADA</dd>
              </div>
              <div>
                <dt class="text-[11px] font-medium uppercase tracking-wider text-white/60">Energy</dt>
                <dd class="mt-1 font-display text-lg font-bold text-white">Solar &amp; Power</dd>
              </div>
              <div>
                <dt class="text-[11px] font-medium uppercase tracking-wider text-white/60">Coverage</dt>
                <dd class="mt-1 font-display text-lg font-bold text-sun">All 47 Counties</dd>
              </div>
            </dl>
          </div>

          <!-- Hero Architectural Showcase -->
          <div class="relative">
            <div class="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0C2B4B]">
              <div class="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-[11px] font-mono uppercase tracking-wider text-white/70">
                <span>Commissioned Plant Room</span>
                <span class="text-tide">MET-RO-IND</span>
              </div>
              <div class="aspect-[4/3] w-full overflow-hidden">
                <img
                  src="${roPlantRoomImg}"
                  alt="Commissioned reverse osmosis plant room with dual media filters, chemical dosing tanks, and stainless high-pressure skid"
                  class="h-full w-full object-cover"
                />
              </div>
              <div class="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-[#071A2F]/95 px-2 py-3 text-center">
                <div class="px-2">
                  <p class="text-[10px] font-medium uppercase tracking-wider text-white/55">Permeate TDS</p>
                  <p class="mt-0.5 font-mono text-xs font-bold text-white sm:text-sm">&lt; 50 ppm</p>
                </div>
                <div class="px-2">
                  <p class="text-[10px] font-medium uppercase tracking-wider text-white/55">Recovery</p>
                  <p class="mt-0.5 font-mono text-xs font-bold text-sun sm:text-sm">70 - 75%</p>
                </div>
                <div class="px-2">
                  <p class="text-[10px] font-medium uppercase tracking-wider text-white/55">Controls</p>
                  <p class="mt-0.5 font-mono text-xs font-bold text-tide sm:text-sm">PLC / VFD</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <!-- Products & Equipment Catalog Section -->
      <section id="products" class="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div class="flex flex-col gap-6 border-b border-ink/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div class="max-w-2xl">
            <p class="font-mono text-xs font-semibold uppercase tracking-widest text-tide">
              Equipment &amp; System Pages
            </p>
            <h2 class="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Equipment we build, install, and service
            </h2>
            <p class="mt-3 text-base text-slate2">
              Open any individual product page for detailed technical specifications, installation photographs, process architecture, and direct quotation requests.
            </p>
          </div>

          <div class="flex flex-col items-start gap-3 lg:items-end">
            <div class="flex flex-wrap gap-2" role="group" aria-label="Filter equipment categories">
              ${filterTabs
                .map(
                  (tab) => `
                <button
                  type="button"
                  data-home-filter="${tab.id}"
                  class="rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    tab.id === "all"
                      ? "border-ink bg-ink text-white"
                      : "border-ink/15 bg-white text-ink hover:border-tide hover:text-tide"
                  }"
                >
                  ${escapeHtml(tab.label)}
                </button>`
                )
                .join("")}
            </div>
            <a href="/products/" class="inline-flex items-center gap-1.5 text-sm font-semibold text-tide hover:text-ink">
              <span>Open full directory view</span>
              ${icon("arrowRight", "h-4 w-4")}
            </a>
          </div>
        </div>

        <div id="home-products-grid" class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"></div>
      </section>

      <!-- Integrated Engineering Services -->
      <section id="services" class="border-y border-ink/10 bg-mist/65 py-16 sm:py-24">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div class="max-w-2xl">
              <p class="font-mono text-xs font-semibold uppercase tracking-widest text-tide">
                Six Integrated Divisions
              </p>
              <h2 class="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                One engineering team for water, automation, solar, and HVAC
              </h2>
            </div>
            <p class="max-w-md text-sm leading-relaxed text-slate2 sm:text-base">
              We combine engineering design with practical field experience to deliver dependable infrastructure for homes, commercial buildings, institutions, and factories.
            </p>
          </div>

          <div class="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            ${SERVICE_PILLARS.map(
              (pillar) => `
              <div class="flex flex-col rounded-xl border border-ink/15 bg-white p-6 shadow-sm transition-colors hover:border-tide/45">
                <div class="flex items-center justify-between">
                  <span class="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-ink text-white">
                    ${icon(pillar.icon, "h-5 w-5")}
                  </span>
                  <span class="font-mono text-sm font-bold text-tide">${escapeHtml(pillar.index)}</span>
                </div>

                <h3 class="mt-5 font-display text-xl font-bold text-ink">${escapeHtml(pillar.title)}</h3>
                <p class="mt-2 text-sm leading-relaxed text-slate2">${escapeHtml(pillar.summary)}</p>

                <ul class="mt-5 space-y-2 border-t border-ink/10 pt-4 text-sm text-slate2">
                  ${pillar.items
                    .map(
                      (item) => `
                    <li class="flex items-start gap-2.5">
                      <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-tide"></span>
                      <span>${escapeHtml(item)}</span>
                    </li>`
                    )
                    .join("")}
                </ul>

                <div class="mt-auto pt-6">
                  ${
                    pillar.linkedProductSlug
                      ? `<a href="/products/${pillar.linkedProductSlug}/" class="inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-tide">
                           <span>${escapeHtml(pillar.linkedLabel ?? "View system")}</span>
                           ${icon("arrowRight", "h-4 w-4")}
                         </a>`
                      : `<a href="/contact/?service=${encodeURIComponent(pillar.serviceOption)}" class="inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-tide">
                           <span>Request ${escapeHtml(pillar.title.toLowerCase())} quote</span>
                           ${icon("arrowRight", "h-4 w-4")}
                         </a>`
                  }
                </div>
              </div>`
            ).join("")}
          </div>
        </div>
      </section>

      <!-- Control Panels & Engineering Blueprint Spotlight -->
      <section id="process" class="bg-[#071A2F] py-16 text-white sm:py-24">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <!-- Control Panel Interactive Switcher -->
          <div class="grid items-center gap-10 lg:grid-cols-[0.95fr_1.15fr] lg:gap-14">
            <div>
              <p class="font-mono text-xs font-semibold uppercase tracking-widest text-sun">
                Automation &amp; MCC Fabrication
              </p>
              <h2 class="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
                Control panels built for continuous plant operation
              </h2>
              <p class="mt-4 leading-relaxed text-white/75">
                Every motor control panel is wired in-house with Delta HMI touchscreens, Schneider Modicon or Siemens SIMATIC PLCs, variable frequency drives, flow totalizers, and clean DIN-rail terminal numbering.
              </p>

              <div class="mt-7 space-y-2.5" role="tablist" aria-label="Control panel configurations">
                ${panelShowcase
                  .map(
                    (panel, idx) => `
                  <button
                    type="button"
                    data-panel-tab
                    data-panel-src="${panel.src}"
                    data-panel-alt="${escapeHtml(panel.alt)}"
                    data-panel-caption="${escapeHtml(panel.caption)}"
                    class="flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-all ${
                      idx === 0
                        ? "border-sun bg-white/10 text-white"
                        : "border-white/15 bg-white/[0.03] text-white/75 hover:border-white/30 hover:text-white"
                    }"
                  >
                    <div>
                      <p class="font-display text-base font-bold text-white">${escapeHtml(panel.label)}</p>
                      <p class="font-mono text-xs text-tide">${escapeHtml(panel.tag)}</p>
                    </div>
                    ${icon("arrowRight", "h-4 w-4 shrink-0 text-sun")}
                  </button>`
                  )
                  .join("")}
              </div>

              <div class="mt-7">
                <a href="/products/plc-control-panels/" class="btn gap-2 bg-sun text-ink hover:bg-white">
                  <span>Open control panels page</span>
                  ${icon("arrowRight", "h-4 w-4")}
                </a>
              </div>
            </div>

            <div>
              <div class="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0C2B4B]">
                <div class="aspect-[4/3] w-full overflow-hidden bg-[#04101E]">
                  <img
                    id="panel-showcase-img"
                    src="${panelShowcase[0].src}"
                    alt="${escapeHtml(panelShowcase[0].alt)}"
                    class="h-full w-full object-cover"
                  />
                </div>
                <button
                  id="panel-showcase-zoom"
                  type="button"
                  data-lightbox-src="${panelShowcase[0].src}"
                  data-lightbox-alt="${escapeHtml(panelShowcase[0].alt)}"
                  data-lightbox-caption="${escapeHtml(panelShowcase[0].caption)}"
                  class="absolute bottom-3.5 right-3.5 inline-flex items-center gap-2 rounded-lg border border-white/25 bg-[#071A2F]/90 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-tide"
                >
                  ${icon("expand", "h-4 w-4")}
                  <span>Inspect panel build</span>
                </button>
              </div>
              <p id="panel-showcase-caption" class="mt-3 text-sm text-white/70">
                ${escapeHtml(panelShowcase[0].caption)}
              </p>
            </div>
          </div>

          <!-- RO Plant Process P&ID -->
          <div class="mt-20 border-t border-white/15 pt-16">
            <div class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div class="max-w-2xl">
                <p class="font-mono text-xs font-semibold uppercase tracking-widest text-tide">
                  System Engineering &amp; P&amp;ID
                </p>
                <h3 class="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                  How a Mettito Reverse Osmosis plant operates end-to-end
                </h3>
              </div>
              <a href="/products/industrial-ro-plant/" class="inline-flex items-center gap-2 text-sm font-semibold text-sun hover:text-white">
                <span>View Industrial RO Plant specs</span>
                ${icon("arrowRight", "h-4 w-4")}
              </a>
            </div>

            <div class="relative mt-8 overflow-hidden rounded-2xl border border-white/15 bg-white p-2 sm:p-4">
              <img
                src="${roDiagramImg}"
                alt="3D view and P&ID instrument drawing of a 10 m³/hr reverse osmosis plant from raw water tank to product tank"
                class="w-full rounded-lg object-contain"
                loading="lazy"
              />
              <button
                type="button"
                data-lightbox-src="${roDiagramImg}"
                data-lightbox-alt="3D view and P&ID instrument drawing of a 10 m³/hr reverse osmosis plant"
                data-lightbox-caption="10 m³/hr Reverse Osmosis Plant 3D arrangement and P&ID instrument diagram (Feed TDS < 2000 ppm, Permeate TDS < 50 ppm)."
                class="absolute bottom-5 right-5 inline-flex items-center gap-2 rounded-lg bg-[#071A2F]/90 px-3.5 py-2 text-xs font-semibold text-white shadow-lg transition-colors hover:bg-tide"
              >
                ${icon("expand", "h-4 w-4")}
                <span>Enlarge P&amp;ID drawing</span>
              </button>
            </div>

            <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              ${roStages
                .map(
                  (stage) => `
                <div class="rounded-xl border border-white/15 bg-white/[0.04] p-5">
                  <span class="font-mono text-xl font-bold text-sun">${escapeHtml(stage.step)}</span>
                  <h4 class="mt-2 font-display text-base font-bold text-white">${escapeHtml(stage.title)}</h4>
                  <p class="mt-2 text-xs leading-relaxed text-white/70 sm:text-sm">${escapeHtml(stage.description)}</p>
                </div>`
                )
                .join("")}
            </div>
          </div>
        </div>
      </section>

      <!-- Treatment Chemicals & Dosing -->
      <section id="chemicals" class="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div class="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p class="font-mono text-xs font-semibold uppercase tracking-widest text-tide">
              Consumables &amp; Dosing Hardware
            </p>
            <h2 class="mt-2 font-display text-3xl font-extrabold text-ink sm:text-4xl">
              Treatment chemicals supplied with your plant or independently
            </h2>
            <p class="mt-4 max-w-xl text-base leading-relaxed text-slate2">
              Maintain target water chemistry, protect RO membranes from scale, and keep potable and effluent streams compliant with our calibrated chemical lines and metering skids.
            </p>

            <div class="mt-8 grid gap-4 sm:grid-cols-2">
              ${chemicalsList
                .map(
                  (chem) => `
                <div class="rounded-xl border border-ink/15 bg-mist/60 p-4">
                  <h3 class="font-display text-base font-bold text-ink">${escapeHtml(chem.name)}</h3>
                  <p class="mt-1.5 text-xs leading-relaxed text-slate2 sm:text-sm">${escapeHtml(chem.use)}</p>
                </div>`
                )
                .join("")}
            </div>

            <div class="mt-8 flex flex-wrap gap-3">
              <a href="/products/water-treatment-chemicals/" class="btn gap-2 bg-ink text-white hover:bg-tide">
                <span>View treatment chemicals</span>
                ${icon("arrowRight", "h-4 w-4")}
              </a>
              <a href="/products/chemical-dosing-systems/" class="btn border border-ink/20 bg-white text-ink hover:bg-mist">
                Explore dosing pump skids
              </a>
            </div>
          </div>

          <div class="overflow-hidden rounded-2xl border border-ink/15 bg-mist shadow-lg">
            <img
              src="${dosingPumpsImg}"
              alt="Chemical dosing pumps mounted on galvanized steel frames feeding treatment lines"
              class="aspect-[4/3] w-full object-cover"
              loading="lazy"
            />
            <div class="border-t border-ink/10 bg-white p-5">
              <p class="font-mono text-xs font-semibold uppercase tracking-wider text-tide">MET-DOS-SKD &amp; MET-CHM-SUP</p>
              <p class="mt-1 text-sm text-slate2">
                Multi-head diaphragm dosing skids paired with consistent-grade sodium hypochlorite, antiscalant, alum, and pH reagents.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Why Choose Mettito -->
      <section id="why" class="border-y border-ink/10 bg-mist/75 py-16 sm:py-20">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="max-w-2xl">
            <p class="font-mono text-xs font-semibold uppercase tracking-widest text-tide">Why Mettito Automaton Ltd</p>
            <h2 class="mt-2 font-display text-3xl font-extrabold text-ink sm:text-4xl">
              Practical field engineering backed by genuine support
            </h2>
          </div>

          <div class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            ${advantages
              .map(
                (adv) => `
              <div class="rounded-xl border border-ink/15 bg-white p-6 shadow-sm">
                <div class="flex items-center justify-between">
                  <span class="font-mono text-sm font-bold text-tide">${adv.num}</span>
                  <span class="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-mist text-ink">
                    ${icon(adv.icon, "h-4 w-4")}
                  </span>
                </div>
                <h3 class="mt-5 font-display text-lg font-bold text-ink">${escapeHtml(adv.title)}</h3>
                <p class="mt-2 text-sm leading-relaxed text-slate2">${escapeHtml(adv.body)}</p>
              </div>`
              )
              .join("")}
          </div>
        </div>
      </section>

    </main>

    ${renderFooter()}
  `;

  bindShellInteractions();
  initLightbox();

  // Bind landing page product category filters
  const gridEl = document.getElementById("home-products-grid");
  const filterBtns = document.querySelectorAll<HTMLButtonElement>("[data-home-filter]");

  const renderFilteredProducts = (): void => {
    if (!gridEl) return;
    const list =
      activeCategory === "all"
        ? PRODUCTS
        : PRODUCTS.filter((product) => product.category === activeCategory);
    gridEl.innerHTML = list.map(renderProductCard).join("");
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = (btn.dataset.homeFilter as "all" | ProductCategoryId) ?? "all";
      filterBtns.forEach((other) => {
        const active = other.dataset.homeFilter === activeCategory;
        other.className = `rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
          active
            ? "border-ink bg-ink text-white"
            : "border-ink/15 bg-white text-ink hover:border-tide hover:text-tide"
        }`;
      });
      renderFilteredProducts();
    });
  });

  renderFilteredProducts();

  // Bind interactive Control Panel switcher
  const panelTabs = document.querySelectorAll<HTMLButtonElement>("[data-panel-tab]");
  const panelImg = document.getElementById("panel-showcase-img") as HTMLImageElement | null;
  const panelZoom = document.getElementById("panel-showcase-zoom");
  const panelCaption = document.getElementById("panel-showcase-caption");

  panelTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const src = tab.dataset.panelSrc ?? "";
      const alt = tab.dataset.panelAlt ?? "";
      const caption = tab.dataset.panelCaption ?? "";

      if (panelImg && src) {
        panelImg.src = src;
        panelImg.alt = alt;
      }
      if (panelCaption) panelCaption.textContent = caption;
      if (panelZoom && src) {
        panelZoom.dataset.lightboxSrc = src;
        panelZoom.dataset.lightboxAlt = alt;
        panelZoom.dataset.lightboxCaption = caption;
      }

      panelTabs.forEach((other) => {
        const selected = other === tab;
        other.className = `flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-all ${
          selected
            ? "border-sun bg-white/10 text-white"
            : "border-white/15 bg-white/[0.03] text-white/75 hover:border-white/30 hover:text-white"
        }`;
      });
    });
  });

}
