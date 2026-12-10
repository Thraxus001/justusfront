import "./style.css";
import { icon } from "./components/icons";
import {
  bindShellInteractions,
  escapeHtml,
  initLightbox,
  renderFooter,
  renderHeader,
  renderProductCard,
} from "./components/shell";
import { getProductBySlug, getRelatedProducts, type Product } from "./data/products";

function resolveSlug(): string {
  const root = document.getElementById("product-root");
  const fromAttr = root?.dataset.product?.trim();
  if (fromAttr) return fromAttr;

  const segments = window.location.pathname.split("/").filter(Boolean);
  return segments[segments.length - 1] ?? "";
}

function renderNotFound(root: HTMLElement): void {
  root.innerHTML = `
    ${renderHeader("products", "/contact/")}
    <main class="mx-auto max-w-4xl px-4 py-24 text-center sm:px-6">
      <p class="font-mono text-xs font-semibold uppercase tracking-widest text-tide">404 — Product Not Found</p>
      <h1 class="mt-3 font-display text-3xl font-extrabold text-ink sm:text-4xl">The requested system page could not be found.</h1>
      <p class="mt-4 text-slate2">Browse our complete lineup of water treatment plants, control panels, ventilation fans, and dosing equipment.</p>
      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <a href="/products/" class="btn bg-ink text-white hover:bg-tide">Browse All Products</a>
        <a href="/" class="btn border border-ink/20 text-ink hover:bg-mist">Return Home</a>
      </div>
    </main>
    ${renderFooter()}
  `;
  bindShellInteractions();
}

function renderProductPage(root: HTMLElement, product: Product): void {
  const leadImage = product.images[0];
  const related = getRelatedProducts(product);

  document.title = `${product.name} | Mettito Automaton Ltd`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute("content", product.summary);
  }

  const thumbnailsHtml =
    product.images.length > 1
      ? `
      <div class="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4" role="tablist" aria-label="Product gallery views">
        ${product.images
          .map(
            (img, idx) => `
          <button
            type="button"
            class="group relative aspect-[4/3] overflow-hidden rounded-lg border-2 bg-mist text-left transition-all ${
              idx === 0 ? "border-tide ring-2 ring-tide/20" : "border-ink/10 hover:border-ink/35"
            }"
            data-gallery-thumb
            data-index="${idx}"
            data-src="${img.src}"
            data-alt="${escapeHtml(img.alt)}"
            data-caption="${escapeHtml(img.caption)}"
            aria-label="View image ${idx + 1}: ${escapeHtml(img.caption)}"
          >
            <img src="${img.src}" alt="${escapeHtml(img.alt)}" class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
          </button>`
          )
          .join("")}
      </div>`
      : "";

  const stageGridCols =
    product.stages.length === 4 ? "lg:grid-cols-4 sm:grid-cols-2" : "lg:grid-cols-3";

  root.innerHTML = `
    <a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
    ${renderHeader("products", "/contact/")}

    <main id="main">
      <!-- Breadcrumb -->
      <div class="border-b border-ink/10 bg-mist/60">
        <nav class="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-3 text-xs font-medium text-slate2 sm:px-6 lg:px-8" aria-label="Breadcrumb">
          <a href="/" class="transition-colors hover:text-ink">Home</a>
          <span aria-hidden="true">/</span>
          <a href="/products/" class="transition-colors hover:text-ink">Products</a>
          <span aria-hidden="true">/</span>
          <span class="text-slate2">${escapeHtml(product.categoryLabel)}</span>
          <span aria-hidden="true">/</span>
          <span class="font-semibold text-ink">${escapeHtml(product.shortName)}</span>
        </nav>
      </div>

      <!-- Product Overview Hero -->
      <section class="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div class="grid items-start gap-10 lg:grid-cols-[1.08fr_1fr] lg:gap-12">
          <!-- Gallery Column -->
          <div>
            <div class="relative overflow-hidden rounded-xl border border-ink/15 bg-mist shadow-sm">
              <div class="aspect-[4/3] w-full bg-[#071A2F]/5">
                <img
                  id="gallery-main-img"
                  src="${leadImage.src}"
                  alt="${escapeHtml(leadImage.alt)}"
                  class="h-full w-full object-cover"
                />
              </div>
              <button
                id="gallery-zoom-btn"
                type="button"
                class="absolute bottom-3.5 right-3.5 inline-flex items-center gap-2 rounded-lg border border-white/25 bg-[#071A2F]/85 px-3.5 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-sm transition-colors hover:bg-tide"
                data-lightbox-src="${leadImage.src}"
                data-lightbox-alt="${escapeHtml(leadImage.alt)}"
                data-lightbox-caption="${escapeHtml(leadImage.caption)}"
              >
                ${icon("expand", "h-4 w-4")}
                <span>Inspect image</span>
              </button>
            </div>
            <p id="gallery-caption" class="mt-3 text-xs leading-relaxed text-slate2 sm:text-sm">
              ${escapeHtml(leadImage.caption)}
            </p>
            ${thumbnailsHtml}
          </div>

          <!-- Specification Summary Column -->
          <div>
            <div class="flex flex-wrap items-center gap-3">
              <span class="rounded-full bg-tide/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-tide">
                ${escapeHtml(product.categoryLabel)}
              </span>
              <span class="rounded border border-ink/15 bg-mist px-2.5 py-1 font-mono text-xs font-semibold text-ink">
                ${escapeHtml(product.code)}
              </span>
            </div>

            <h1 class="mt-4 font-display text-3xl font-extrabold leading-[1.08] text-ink sm:text-4xl lg:text-[2.65rem]">
              ${escapeHtml(product.name)}
            </h1>
            <p class="mt-4 text-base leading-relaxed text-slate2 sm:text-lg">
              ${escapeHtml(product.description)}
            </p>

            <dl class="mt-7 grid grid-cols-2 gap-3 sm:gap-4">
              ${product.highlights
                .map(
                  (item) => `
                <div class="rounded-lg border border-ink/15 bg-mist/60 p-3.5">
                  <dt class="text-[11px] font-semibold uppercase tracking-wider text-slate2">${escapeHtml(item.label)}</dt>
                  <dd class="mt-1 font-mono text-sm font-bold text-ink sm:text-base">${escapeHtml(item.value)}</dd>
                </div>`
                )
                .join("")}
            </dl>

            <div class="mt-8 flex flex-wrap gap-3">
              <a href="/contact/?product=${encodeURIComponent(product.name)}&code=${encodeURIComponent(product.code)}&service=${encodeURIComponent(product.serviceOption)}" class="btn gap-2 bg-ink text-white hover:bg-tide">
                <span>Request technical quote</span>
                ${icon("arrowRight", "h-4 w-4")}
              </a>
              <a href="tel:+254184651075" class="btn gap-2 border border-ink/20 bg-white text-ink hover:bg-mist">
                ${icon("phone", "h-4 w-4 text-tide")}
                <span>+254 184 651 075</span>
              </a>
            </div>

            <div class="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-5 text-xs text-slate2 sm:text-sm">
              <span class="flex items-center gap-2 font-medium text-ink">
                ${icon("shield", "h-4 w-4 text-tide")}
                <span>Installed &amp; serviced across all 47 counties in Kenya</span>
              </span>
              <a href="/products/" class="inline-flex items-center gap-1.5 font-semibold text-tide hover:text-ink">
                ${icon("arrowLeft", "h-3.5 w-3.5")}
                <span>All products</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- Technical Datasheet & Applications -->
      <section class="border-y border-ink/10 bg-mist/65 py-14 sm:py-20">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
            <!-- Specs Table -->
            <div class="overflow-hidden rounded-xl border border-ink/15 bg-white shadow-sm">
              <div class="flex items-center justify-between border-b border-ink/10 bg-[#071A2F] px-5 py-4 text-white sm:px-6">
                <div>
                  <p class="font-mono text-[11px] uppercase tracking-widest text-sun">Engineering Datasheet</p>
                  <h2 class="mt-0.5 font-display text-xl font-bold text-white">Technical Specifications</h2>
                </div>
                <span class="font-mono text-xs text-white/70">${escapeHtml(product.code)}</span>
              </div>
              <div class="overflow-x-auto">
                <table class="w-full border-collapse text-left text-sm">
                  <tbody class="divide-y divide-ink/10">
                    ${product.specs
                      .map(
                        (spec, index) => `
                      <tr class="${index % 2 === 1 ? "bg-mist/45" : "bg-white"}">
                        <th scope="row" class="w-2/5 px-5 py-3.5 font-semibold text-ink sm:px-6">${escapeHtml(spec.parameter)}</th>
                        <td class="px-5 py-3.5 leading-relaxed text-slate2 sm:px-6">${escapeHtml(spec.detail)}</td>
                      </tr>`
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>
            </div>

            <!-- Features & Applications -->
            <div class="space-y-6">
              <div class="rounded-xl border border-ink/15 bg-white p-6 shadow-sm">
                <div class="flex items-center gap-2.5">
                  <span class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-tide/10 text-tide">
                    ${icon("wrench", "h-4 w-4")}
                  </span>
                  <h2 class="font-display text-xl font-bold text-ink">Key Engineering Features</h2>
                </div>
                <ul class="mt-5 space-y-3.5">
                  ${product.features
                    .map(
                      (feat) => `
                    <li class="flex items-start gap-3 text-sm leading-relaxed text-slate2">
                      <span class="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-tide/15 text-tide">
                        ${icon("check", "h-3.5 w-3.5")}
                      </span>
                      <span>${escapeHtml(feat)}</span>
                    </li>`
                    )
                    .join("")}
                </ul>
              </div>

              <div class="rounded-xl border border-ink/15 bg-white p-6 shadow-sm">
                <div class="flex items-center gap-2.5">
                  <span class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-sun/20 text-ink">
                    ${icon("layers", "h-4 w-4")}
                  </span>
                  <h2 class="font-display text-xl font-bold text-ink">Target Sectors &amp; Applications</h2>
                </div>
                <ul class="mt-5 space-y-2.5">
                  ${product.applications
                    .map(
                      (app) => `
                    <li class="border-l-2 border-tide pl-3.5 text-sm leading-relaxed text-slate2">
                      ${escapeHtml(app)}
                    </li>`
                    )
                    .join("")}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- System Stages / Configurations -->
      <section class="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div class="max-w-2xl">
          <p class="font-mono text-xs font-semibold uppercase tracking-widest text-tide">System Breakdown</p>
          <h2 class="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">${escapeHtml(product.stagesTitle)}</h2>
        </div>

        <div class="mt-8 grid gap-5 ${stageGridCols}">
          ${product.stages
            .map(
              (stage) => `
            <div class="flex flex-col rounded-xl border border-ink/15 bg-white p-6 transition-colors hover:border-tide/45">
              <span class="font-mono text-2xl font-bold text-tide">${escapeHtml(stage.step)}</span>
              <h3 class="mt-3 font-display text-lg font-bold text-ink">${escapeHtml(stage.title)}</h3>
              <p class="mt-2 text-sm leading-relaxed text-slate2">${escapeHtml(stage.description)}</p>
            </div>`
            )
            .join("")}
        </div>
      </section>

      <section class="border-t border-ink/10 bg-mist/70 py-12 sm:py-16">
        <div class="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p class="font-mono text-xs font-semibold uppercase tracking-widest text-tide">Request Sizing &amp; Pricing</p>
            <h2 class="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">Enquire about ${escapeHtml(product.shortName)}</h2>
          </div>
          <a href="/contact/?product=${encodeURIComponent(product.name)}&code=${encodeURIComponent(product.code)}&service=${encodeURIComponent(product.serviceOption)}" class="btn shrink-0 bg-ink text-white hover:bg-tide">
            Open contact form
          </a>
        </div>
      </section>

      <!-- Related Systems -->
      <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p class="font-mono text-xs font-semibold uppercase tracking-widest text-tide">Complementary Equipment</p>
            <h2 class="mt-1.5 font-display text-2xl font-bold text-ink sm:text-3xl">Systems often paired with this unit</h2>
          </div>
          <a href="/products/" class="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-tide">
            <span>Browse all products</span>
            ${icon("arrowRight", "h-4 w-4")}
          </a>
        </div>

        <div class="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          ${related.map(renderProductCard).join("")}
        </div>
      </section>
    </main>

    ${renderFooter()}
  `;

  bindShellInteractions();
  initLightbox();

  // Bind interactive gallery switching
  const mainImg = document.getElementById("gallery-main-img") as HTMLImageElement | null;
  const captionEl = document.getElementById("gallery-caption");
  const zoomBtn = document.getElementById("gallery-zoom-btn");
  const thumbs = document.querySelectorAll<HTMLButtonElement>("[data-gallery-thumb]");

  thumbs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const src = btn.dataset.src ?? "";
      const alt = btn.dataset.alt ?? "";
      const caption = btn.dataset.caption ?? "";
      if (mainImg && src) {
        mainImg.src = src;
        mainImg.alt = alt;
      }
      if (captionEl) captionEl.textContent = caption;
      if (zoomBtn && src) {
        zoomBtn.dataset.lightboxSrc = src;
        zoomBtn.dataset.lightboxAlt = alt;
        zoomBtn.dataset.lightboxCaption = caption;
      }
      thumbs.forEach((other) => {
        other.classList.remove("border-tide", "ring-2", "ring-tide/20");
        other.classList.add("border-ink/10");
      });
      btn.classList.remove("border-ink/10");
      btn.classList.add("border-tide", "ring-2", "ring-tide/20");
    });
  });
}

const rootEl = document.getElementById("product-root");
if (rootEl) {
  const slug = resolveSlug();
  const product = getProductBySlug(slug);
  if (product) {
    renderProductPage(rootEl, product);
  } else {
    renderNotFound(rootEl);
  }
}
