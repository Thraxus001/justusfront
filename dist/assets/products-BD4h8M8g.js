import{P as l,f as u,a as f,e as b,i as h,b as y,d as v,n as w}from"./shell-VE4R07g5.js";const m=document.getElementById("catalog-root");if(m){let s="all",o="";const x=[{id:"all",label:`All Equipment (${l.length})`},...u.map(t=>({id:t.id,label:`${t.label} (${l.filter(e=>e.category===t.id).length})`}))];m.innerHTML=`
    <a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
    ${f("products","/contact/")}

    <main id="main">
      <!-- Catalog Header -->
      <section class="relative overflow-hidden bg-[#071A2F] py-14 text-white sm:py-20">
        <div class="bg-grid-blueprint pointer-events-none absolute inset-0 opacity-25"></div>
        <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p class="font-mono text-xs font-semibold uppercase tracking-widest text-sun">
            Equipment &amp; System Directory
          </p>
          <h1 class="mt-3 max-w-3xl font-display text-3xl font-extrabold leading-[1.08] text-white sm:text-5xl">
            Engineered water plants, panels, dosing skids &amp; HVAC units.
          </h1>
          <p class="mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            Select any system below to open its individual engineering datasheet, technical specifications, installation photography, and direct quotation request.
          </p>
        </div>
      </section>

      <!-- Filter Bar & Grid -->
      <section class="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div class="flex flex-col gap-4 border-b border-ink/10 pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div class="flex flex-wrap gap-2" role="group" aria-label="Filter products by category">
            ${x.map(t=>`
              <button
                type="button"
                data-filter-cat="${t.id}"
                class="rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition-colors sm:text-sm ${t.id==="all"?"border-ink bg-ink text-white":"border-ink/15 bg-white text-ink hover:border-tide hover:text-tide"}"
              >
                ${b(t.label)}
              </button>`).join("")}
          </div>

          <div class="relative w-full lg:w-72">
            <label for="catalog-search" class="sr-only">Filter equipment by name or code</label>
            <input
              id="catalog-search"
              type="search"
              placeholder="Filter RO, STP, PLC, fan, chemicals..."
              class="field py-2 pl-9 text-sm"
            />
            <span class="pointer-events-none absolute left-3 top-2.5 text-slate2">
              ${h("filter","h-4 w-4")}
            </span>
          </div>
        </div>

        <p id="catalog-count" class="mt-6 font-mono text-xs uppercase tracking-wider text-slate2"></p>

        <div id="catalog-grid" class="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3"></div>
      </section>

      <section class="border-t border-ink/10 bg-mist/70 py-10 sm:py-12">
        <div class="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p class="font-mono text-xs font-semibold uppercase tracking-widest text-tide">Custom Fabrication</p>
            <h2 class="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">Need a custom capacity or combined plant package?</h2>
          </div>
          <a href="/contact/" class="btn shrink-0 bg-ink text-white hover:bg-tide">Request technical quote</a>
        </div>
      </section>
    </main>

    ${y()}
  `,v();const r=document.getElementById("catalog-grid"),g=document.getElementById("catalog-count"),n=document.getElementById("catalog-search"),c=document.querySelectorAll("[data-filter-cat]"),i=()=>{var p;const t=o.trim().toLowerCase(),e=l.filter(a=>s==="all"||a.category===s?t?`${a.name} ${a.shortName} ${a.code} ${a.categoryLabel} ${a.summary}`.toLowerCase().includes(t):!0:!1);if(g.textContent=`Showing ${e.length} of ${l.length} product systems`,e.length===0){r.innerHTML=`
        <div class="col-span-full rounded-xl border border-ink/15 bg-white p-10 text-center">
          <p class="font-display text-xl font-bold text-ink">No matching equipment found</p>
          <p class="mt-2 text-sm text-slate2">Try clearing your search filter or viewing all product categories.</p>
          <button id="reset-catalog-filters" type="button" class="btn mt-5 bg-ink text-white hover:bg-tide">
            Reset filters
          </button>
        </div>`,(p=document.getElementById("reset-catalog-filters"))==null||p.addEventListener("click",()=>{s="all",o="",n.value="",d(),i()});return}r.innerHTML=e.map(w).join("")},d=()=>{c.forEach(t=>{const e=t.dataset.filterCat===s;t.className=`rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition-colors sm:text-sm ${e?"border-ink bg-ink text-white":"border-ink/15 bg-white text-ink hover:border-tide hover:text-tide"}`})};c.forEach(t=>{t.addEventListener("click",()=>{s=t.dataset.filterCat??"all",d(),i()})}),n.addEventListener("input",()=>{o=n.value,i()}),i()}
