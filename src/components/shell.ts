import { PRODUCTS, logoImg, type Product } from "../data/products";
import { icon } from "./icons";

export type NavSection = "home" | "products" | "services" | "process" | "contact";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function renderHeader(active: NavSection, quoteHref = "/contact/"): string {
  const linkClass = (section: NavSection): string =>
    section === active
      ? "text-tide font-semibold"
      : "text-ink/85 hover:text-tide transition-colors";

  return `
  <div class="hidden border-b border-white/10 bg-[#071A2F] text-xs text-white/75 md:block">
   
    </div>
  </div>
  <header class="sticky top-0 z-40 border-b border-ink/10 bg-white/95 backdrop-blur-md">
    <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
      <a href="/" class="flex shrink-0 items-center" aria-label="Mettito Automaton Ltd home">
        <img src="${logoImg}" alt="Mettito Automaton Ltd logo" class="h-11 w-auto object-contain sm:h-12" />
      </a>
      <nav class="hidden items-center gap-7 text-sm font-medium md:flex" aria-label="Main navigation">
        <a href="/" class="${linkClass("home")}">Home</a>
        <a href="/products/" class="${linkClass("products")}">Products</a>
        <a href="/#services" class="${linkClass("services")}">Services</a>
        <a href="/#process" class="${linkClass("process")}">Engineering</a>
        <a href="/products/water-treatment-chemicals/" class="text-ink/85 transition-colors hover:text-tide">Chemicals</a>
        <a href="/contact/" class="${linkClass("contact")}">Contact</a>
        <a href="${quoteHref}" class="btn bg-ink px-4 py-2.5 text-sm text-white hover:bg-tide">Request Quote</a>
      </nav>
      <button
        id="menu-btn"
        type="button"
        class="inline-flex items-center justify-center rounded-md border border-ink/15 p-2 text-ink transition-colors hover:bg-mist md:hidden"
        aria-expanded="false"
        aria-controls="mobile-menu"
        aria-label="Toggle navigation menu"
      >
        ${icon("menu", "h-5 w-5")}
      </button>
    </div>
    <nav id="mobile-menu" class="hidden border-t border-ink/10 bg-white px-4 pb-5 pt-2 md:hidden" aria-label="Mobile navigation">
      <div class="flex flex-col divide-y divide-ink/10 text-sm font-medium">
        <a href="/" class="py-3 text-ink hover:text-tide">Home</a>
        <a href="/products/" class="py-3 text-ink hover:text-tide">All Products</a>
        <a href="/#services" class="py-3 text-ink hover:text-tide">Engineering Services</a>
        <a href="/#process" class="py-3 text-ink hover:text-tide">System Architecture</a>
        <a href="/products/water-treatment-chemicals/" class="py-3 text-ink hover:text-tide">Treatment Chemicals</a>
        <a href="/contact/" class="py-3 text-ink hover:text-tide">Contact</a>
      </div>
      <div class="mt-4 flex flex-col gap-2.5">
        <a href="${quoteHref}" class="btn w-full bg-ink text-white hover:bg-tide">Request Quote</a>
        <a href="tel:+254184651075" class="btn w-full border border-ink/20 text-ink hover:bg-mist">Call +254 184 651 075</a>
      </div>
    </nav>
  </header>`;
}

export function renderFooter(): string {
  const productLinks = PRODUCTS.map(
    (p) =>
      `<li><a href="/products/${p.slug}/" class="transition-colors hover:text-sun">${escapeHtml(p.shortName)}</a></li>`
  ).join("");

  return `
  <footer class="border-t border-white/10 bg-[#071A2F] text-sm text-white/75">
    <div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div class="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1fr]">
        <div>
          <a href="/" class="inline-block rounded-md bg-white px-3 py-2">
            <img src="${logoImg}" alt="Mettito Automaton Ltd" class="h-10 w-auto object-contain" />
          </a>
          <p class="mt-5 max-w-xs leading-relaxed text-white/75">
            Integrated engineering solutions in water treatment, industrial automation, electrical power, solar energy, and HVAC systems across Kenya and East Africa.
          </p>
          <p class="mt-4 font-mono text-xs uppercase tracking-widest text-sun">Reliable. Efficient. Innovative.</p>
        </div>

        <div>
          <h3 class="font-display text-sm font-bold uppercase tracking-wider text-white">Equipment &amp; Products</h3>
          <ul class="mt-4 space-y-2.5">
            <li><a href="/products/" class="font-semibold text-tide transition-colors hover:text-sun">Full Product Catalog</a></li>
            ${productLinks}
          </ul>
        </div>

        <div>
          <h3 class="font-display text-sm font-bold uppercase tracking-wider text-white">Core Divisions</h3>
          <ul class="mt-4 space-y-2.5">
            <li><a href="/#services" class="transition-colors hover:text-sun">Water &amp; Effluent Systems</a></li>
            <li><a href="/#services" class="transition-colors hover:text-sun">PLC, SCADA &amp; MCC Panels</a></li>
            <li><a href="/#services" class="transition-colors hover:text-sun">Power &amp; Backup Electrical</a></li>
            <li><a href="/#services" class="transition-colors hover:text-sun">Solar Pumping &amp; Energy</a></li>
            <li><a href="/#services" class="transition-colors hover:text-sun">HVAC &amp; Cold Rooms</a></li>
            <li><a href="/products/water-treatment-chemicals/" class="transition-colors hover:text-sun">Treatment Chemicals</a></li>
          </ul>
        </div>

        <div>
          <h3 class="font-display text-sm font-bold uppercase tracking-wider text-white">Engineering Desk</h3>
          <ul class="mt-4 space-y-3">
            <li>
              <a href="tel:+254184651075" class="flex items-center gap-2.5 text-white transition-colors hover:text-sun">
                ${icon("phone", "h-4 w-4 shrink-0 text-sun")}
                <span>+254 184 651 075</span>
              </a>
            </li>
            <li>
              <a href="mailto:auxylimited02@gmail.com" class="flex items-center gap-2.5 break-all text-white transition-colors hover:text-sun">
                ${icon("mail", "h-4 w-4 shrink-0 text-tide")}
                <span>auxylimited02@gmail.com</span>
              </a>
            </li>
            <li class="flex items-start gap-2.5">
              ${icon("mapPin", "mt-0.5 h-4 w-4 shrink-0 text-tide")}
              <span>Kenya — Serving all 47 counties &amp; East Africa</span>
            </li>
          </ul>
          <a href="/contact/" class="btn mt-6 border border-white/25 bg-white/5 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:border-sun hover:bg-sun hover:text-ink">
            Request Site Assessment
          </a>
        </div>
      </div>

      <div class="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; <span data-current-year>${new Date().getFullYear()}</span> Mettito Automaton Ltd. Water | Automation | Power | Solar | HVAC</p>
        <p>Design, Fabrication, Installation &amp; After-Sales Maintenance</p>
      </div>
    </div>
  </footer>`;
}

export function renderProductCard(product: Product): string {
  const cover = product.images[0];
  const metricPair = product.highlights.slice(0, 2);

  return `
  <article class="group flex flex-col overflow-hidden rounded-xl border border-ink/15 bg-white transition-colors duration-200 hover:border-tide/50">
    <a href="/products/${product.slug}/" class="relative block aspect-[4/3] overflow-hidden bg-mist">
      <img
        src="${cover.src}"
        alt="${escapeHtml(cover.alt)}"
        class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        loading="lazy"
      />
      <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071A2F]/55 via-transparent to-transparent"></div>
      <span class="absolute left-3.5 top-3.5 rounded bg-white/95 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink shadow-sm backdrop-blur-sm">
        ${escapeHtml(product.categoryLabel)}
      </span>
      <span class="absolute bottom-3 left-3.5 font-mono text-xs font-medium tracking-wider text-white/95">
        ${escapeHtml(product.code)}
      </span>
    </a>

    <div class="flex flex-1 flex-col p-5 sm:p-6">
      <p class="font-mono text-xs font-medium uppercase tracking-wider text-tide">
        ${escapeHtml(product.leadMetric)}
      </p>
      <h3 class="mt-1.5 font-display text-xl font-bold leading-snug text-ink transition-colors group-hover:text-tide">
        <a href="/products/${product.slug}/">${escapeHtml(product.name)}</a>
      </h3>
      <p class="mt-2.5 text-sm leading-relaxed text-slate2">
        ${escapeHtml(product.summary)}
      </p>

      <dl class="mt-5 grid grid-cols-2 gap-3 rounded-lg bg-mist/75 p-3">
        ${metricPair
          .map(
            (m) => `
          <div>
            <dt class="text-[11px] font-medium uppercase tracking-wide text-slate2">${escapeHtml(m.label)}</dt>
            <dd class="mt-0.5 font-mono text-xs font-semibold text-ink">${escapeHtml(m.value)}</dd>
          </div>`
          )
          .join("")}
      </dl>

      <div class="mt-auto flex items-center justify-between border-t border-ink/10 pt-4 text-sm font-semibold">
        <a href="/products/${product.slug}/" class="inline-flex items-center gap-2 text-ink transition-colors hover:text-tide">
          <span>View specifications</span>
          ${icon("arrowRight", "h-4 w-4 transition-transform group-hover:translate-x-1")}
        </a>
        <a href="/contact/?product=${encodeURIComponent(product.name)}&code=${encodeURIComponent(product.code)}&service=${encodeURIComponent(product.serviceOption)}" class="text-xs font-semibold uppercase tracking-wider text-tide hover:text-ink">
          Quote
        </a>
      </div>
    </div>
  </article>`;
}

export function bindShellInteractions(): void {
  const menuBtn = document.getElementById("menu-btn") as HTMLButtonElement | null;
  const menu = document.getElementById("mobile-menu") as HTMLElement | null;

  if (menuBtn && menu) {
    menuBtn.addEventListener("click", () => {
      const open = !menu.classList.toggle("hidden");
      menuBtn.setAttribute("aria-expanded", String(open));
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menu.classList.add("hidden");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  document.querySelectorAll<HTMLElement>("[data-current-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
}

export function initLightbox(): void {
  if (document.getElementById("mettito-lightbox")) return;

  const modal = document.createElement("div");
  modal.id = "mettito-lightbox";
  modal.className =
    "fixed inset-0 z-50 hidden items-center justify-center bg-[#071A2F]/90 p-4 backdrop-blur-sm";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-label", "Equipment inspection view");
  modal.innerHTML = `
    <div class="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-white/15 bg-[#0C2B4B] shadow-2xl">
      <div class="flex items-center justify-between border-b border-white/10 px-4 py-3 text-white">
        <p id="lightbox-caption" class="pr-4 text-sm font-medium text-white/90"></p>
        <button id="lightbox-close" type="button" class="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-ink">
          ${icon("close", "h-4 w-4")}
          <span>Close</span>
        </button>
      </div>
      <div class="flex flex-1 items-center justify-center overflow-auto bg-[#071A2F] p-3 sm:p-6">
        <img id="lightbox-img" src="" alt="" class="max-h-[76vh] w-auto rounded object-contain" />
      </div>
    </div>`;

  document.body.appendChild(modal);

  const imgEl = modal.querySelector("#lightbox-img") as HTMLImageElement;
  const captionEl = modal.querySelector("#lightbox-caption") as HTMLElement;
  const closeBtn = modal.querySelector("#lightbox-close") as HTMLButtonElement;

  const closeModal = (): void => {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.classList.remove("overflow-hidden");
  };

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      closeModal();
    }
  });

  document.addEventListener("click", (e) => {
    const trigger = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-lightbox-src]");
    if (!trigger) return;
    const src = trigger.dataset.lightboxSrc;
    if (!src) return;
    imgEl.src = src;
    imgEl.alt = trigger.dataset.lightboxAlt ?? "Equipment photo";
    captionEl.textContent = trigger.dataset.lightboxCaption ?? trigger.dataset.lightboxAlt ?? "";
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.classList.add("overflow-hidden");
    closeBtn.focus();
  });
}
