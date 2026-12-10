import{g as $,o as k,e as s,a as h,i as l,n as S,b as u,d as v,m as j}from"./shell-VE4R07g5.js";function I(){var o;const i=document.getElementById("product-root"),t=(o=i==null?void 0:i.dataset.product)==null?void 0:o.trim();if(t)return t;const n=window.location.pathname.split("/").filter(Boolean);return n[n.length-1]??""}function B(i){i.innerHTML=`
    ${h("products","/contact/")}
    <main class="mx-auto max-w-4xl px-4 py-24 text-center sm:px-6">
      <p class="font-mono text-xs font-semibold uppercase tracking-widest text-tide">404 — Product Not Found</p>
      <h1 class="mt-3 font-display text-3xl font-extrabold text-ink sm:text-4xl">The requested system page could not be found.</h1>
      <p class="mt-4 text-slate2">Browse our complete lineup of water treatment plants, control panels, ventilation fans, and dosing equipment.</p>
      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <a href="/products/" class="btn bg-ink text-white hover:bg-tide">Browse All Products</a>
        <a href="/" class="btn border border-ink/20 text-ink hover:bg-mist">Return Home</a>
      </div>
    </main>
    ${u()}
  `,v()}function C(i,t){const n=t.images[0],o=k(t);document.title=`${t.name} | Mettito Automaton Ltd`;const m=document.querySelector('meta[name="description"]');m&&m.setAttribute("content",t.summary);const w=t.images.length>1?`
      <div class="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4" role="tablist" aria-label="Product gallery views">
        ${t.images.map((e,a)=>`
          <button
            type="button"
            class="group relative aspect-[4/3] overflow-hidden rounded-lg border-2 bg-mist text-left transition-all ${a===0?"border-tide ring-2 ring-tide/20":"border-ink/10 hover:border-ink/35"}"
            data-gallery-thumb
            data-index="${a}"
            data-src="${e.src}"
            data-alt="${s(e.alt)}"
            data-caption="${s(e.caption)}"
            aria-label="View image ${a+1}: ${s(e.caption)}"
          >
            <img src="${e.src}" alt="${s(e.alt)}" class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
          </button>`).join("")}
      </div>`:"",y=t.stages.length===4?"lg:grid-cols-4 sm:grid-cols-2":"lg:grid-cols-3";i.innerHTML=`
    <a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
    ${h("products","/contact/")}

    <main id="main">
      <!-- Breadcrumb -->
      <div class="border-b border-ink/10 bg-mist/60">
        <nav class="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-3 text-xs font-medium text-slate2 sm:px-6 lg:px-8" aria-label="Breadcrumb">
          <a href="/" class="transition-colors hover:text-ink">Home</a>
          <span aria-hidden="true">/</span>
          <a href="/products/" class="transition-colors hover:text-ink">Products</a>
          <span aria-hidden="true">/</span>
          <span class="text-slate2">${s(t.categoryLabel)}</span>
          <span aria-hidden="true">/</span>
          <span class="font-semibold text-ink">${s(t.shortName)}</span>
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
                  src="${n.src}"
                  alt="${s(n.alt)}"
                  class="h-full w-full object-cover"
                />
              </div>
              <button
                id="gallery-zoom-btn"
                type="button"
                class="absolute bottom-3.5 right-3.5 inline-flex items-center gap-2 rounded-lg border border-white/25 bg-[#071A2F]/85 px-3.5 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-sm transition-colors hover:bg-tide"
                data-lightbox-src="${n.src}"
                data-lightbox-alt="${s(n.alt)}"
                data-lightbox-caption="${s(n.caption)}"
              >
                ${l("expand","h-4 w-4")}
                <span>Inspect image</span>
              </button>
            </div>
            <p id="gallery-caption" class="mt-3 text-xs leading-relaxed text-slate2 sm:text-sm">
              ${s(n.caption)}
            </p>
            ${w}
          </div>

          <!-- Specification Summary Column -->
          <div>
            <div class="flex flex-wrap items-center gap-3">
              <span class="rounded-full bg-tide/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-tide">
                ${s(t.categoryLabel)}
              </span>
              <span class="rounded border border-ink/15 bg-mist px-2.5 py-1 font-mono text-xs font-semibold text-ink">
                ${s(t.code)}
              </span>
            </div>

            <h1 class="mt-4 font-display text-3xl font-extrabold leading-[1.08] text-ink sm:text-4xl lg:text-[2.65rem]">
              ${s(t.name)}
            </h1>
            <p class="mt-4 text-base leading-relaxed text-slate2 sm:text-lg">
              ${s(t.description)}
            </p>

            <dl class="mt-7 grid grid-cols-2 gap-3 sm:gap-4">
              ${t.highlights.map(e=>`
                <div class="rounded-lg border border-ink/15 bg-mist/60 p-3.5">
                  <dt class="text-[11px] font-semibold uppercase tracking-wider text-slate2">${s(e.label)}</dt>
                  <dd class="mt-1 font-mono text-sm font-bold text-ink sm:text-base">${s(e.value)}</dd>
                </div>`).join("")}
            </dl>

            <div class="mt-8 flex flex-wrap gap-3">
              <a href="/contact/?product=${encodeURIComponent(t.name)}&code=${encodeURIComponent(t.code)}&service=${encodeURIComponent(t.serviceOption)}" class="btn gap-2 bg-ink text-white hover:bg-tide">
                <span>Request technical quote</span>
                ${l("arrowRight","h-4 w-4")}
              </a>
              <a href="tel:+254184651075" class="btn gap-2 border border-ink/20 bg-white text-ink hover:bg-mist">
                ${l("phone","h-4 w-4 text-tide")}
                <span>+254 184 651 075</span>
              </a>
            </div>

            <div class="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-5 text-xs text-slate2 sm:text-sm">
              <span class="flex items-center gap-2 font-medium text-ink">
                ${l("shield","h-4 w-4 text-tide")}
                <span>Installed &amp; serviced across all 47 counties in Kenya</span>
              </span>
              <a href="/products/" class="inline-flex items-center gap-1.5 font-semibold text-tide hover:text-ink">
                ${l("arrowLeft","h-3.5 w-3.5")}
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
                <span class="font-mono text-xs text-white/70">${s(t.code)}</span>
              </div>
              <div class="overflow-x-auto">
                <table class="w-full border-collapse text-left text-sm">
                  <tbody class="divide-y divide-ink/10">
                    ${t.specs.map((e,a)=>`
                      <tr class="${a%2===1?"bg-mist/45":"bg-white"}">
                        <th scope="row" class="w-2/5 px-5 py-3.5 font-semibold text-ink sm:px-6">${s(e.parameter)}</th>
                        <td class="px-5 py-3.5 leading-relaxed text-slate2 sm:px-6">${s(e.detail)}</td>
                      </tr>`).join("")}
                  </tbody>
                </table>
              </div>
            </div>

            <!-- Features & Applications -->
            <div class="space-y-6">
              <div class="rounded-xl border border-ink/15 bg-white p-6 shadow-sm">
                <div class="flex items-center gap-2.5">
                  <span class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-tide/10 text-tide">
                    ${l("wrench","h-4 w-4")}
                  </span>
                  <h2 class="font-display text-xl font-bold text-ink">Key Engineering Features</h2>
                </div>
                <ul class="mt-5 space-y-3.5">
                  ${t.features.map(e=>`
                    <li class="flex items-start gap-3 text-sm leading-relaxed text-slate2">
                      <span class="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-tide/15 text-tide">
                        ${l("check","h-3.5 w-3.5")}
                      </span>
                      <span>${s(e)}</span>
                    </li>`).join("")}
                </ul>
              </div>

              <div class="rounded-xl border border-ink/15 bg-white p-6 shadow-sm">
                <div class="flex items-center gap-2.5">
                  <span class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-sun/20 text-ink">
                    ${l("layers","h-4 w-4")}
                  </span>
                  <h2 class="font-display text-xl font-bold text-ink">Target Sectors &amp; Applications</h2>
                </div>
                <ul class="mt-5 space-y-2.5">
                  ${t.applications.map(e=>`
                    <li class="border-l-2 border-tide pl-3.5 text-sm leading-relaxed text-slate2">
                      ${s(e)}
                    </li>`).join("")}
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
          <h2 class="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">${s(t.stagesTitle)}</h2>
        </div>

        <div class="mt-8 grid gap-5 ${y}">
          ${t.stages.map(e=>`
            <div class="flex flex-col rounded-xl border border-ink/15 bg-white p-6 transition-colors hover:border-tide/45">
              <span class="font-mono text-2xl font-bold text-tide">${s(e.step)}</span>
              <h3 class="mt-3 font-display text-lg font-bold text-ink">${s(e.title)}</h3>
              <p class="mt-2 text-sm leading-relaxed text-slate2">${s(e.description)}</p>
            </div>`).join("")}
        </div>
      </section>

      <section class="border-t border-ink/10 bg-mist/70 py-12 sm:py-16">
        <div class="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p class="font-mono text-xs font-semibold uppercase tracking-widest text-tide">Request Sizing &amp; Pricing</p>
            <h2 class="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">Enquire about ${s(t.shortName)}</h2>
          </div>
          <a href="/contact/?product=${encodeURIComponent(t.name)}&code=${encodeURIComponent(t.code)}&service=${encodeURIComponent(t.serviceOption)}" class="btn shrink-0 bg-ink text-white hover:bg-tide">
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
            ${l("arrowRight","h-4 w-4")}
          </a>
        </div>

        <div class="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          ${o.map(S).join("")}
        </div>
      </section>
    </main>

    ${u()}
  `,v(),j();const d=document.getElementById("gallery-main-img"),p=document.getElementById("gallery-caption"),r=document.getElementById("gallery-zoom-btn"),x=document.querySelectorAll("[data-gallery-thumb]");x.forEach(e=>{e.addEventListener("click",()=>{const a=e.dataset.src??"",g=e.dataset.alt??"",b=e.dataset.caption??"";d&&a&&(d.src=a,d.alt=g),p&&(p.textContent=b),r&&a&&(r.dataset.lightboxSrc=a,r.dataset.lightboxAlt=g,r.dataset.lightboxCaption=b),x.forEach(f=>{f.classList.remove("border-tide","ring-2","ring-tide/20"),f.classList.add("border-ink/10")}),e.classList.remove("border-ink/10"),e.classList.add("border-tide","ring-2","ring-tide/20")})})}const c=document.getElementById("product-root");if(c){const i=I(),t=$(i);t?C(c,t):B(c)}
