import{S as d,e as t,i as l,r as L,c as P,s as C,a as j,b as A,d as X}from"./shell-C2VJle2k.js";const M="https://justusback.onrender.com",T=`${M}/api/contact`;function H(s={}){const e=s.formId??"contact-form",o=s.defaultService??d[0],r=d.map(n=>{const a=n===o?"selected":"";return`<option value="${t(n)}" ${a}>${t(n)}</option>`}).join(""),i=s.productLabel?`
    <div class="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-tide/30 bg-white px-3.5 py-2.5 text-xs">
      <span class="font-semibold text-ink">Selected System: ${t(s.productLabel)}</span>
      ${s.productCode?`<span class="font-mono font-semibold text-tide">${t(s.productCode)}</span>`:""}
    </div>`:"";return`
  <form
    id="${t(e)}"
    class="space-y-4 rounded-xl border border-ink/15 bg-white p-5 sm:p-8"
    data-product-label="${t(s.productLabel??"")}"
    data-product-code="${t(s.productCode??"")}"
    novalidate
  >
    ${i}
    <div class="grid gap-4 sm:grid-cols-2">
      <div>
        <label for="${t(e)}-name" class="mb-1.5 block text-sm font-semibold text-ink">Full name</label>
        <input
          id="${t(e)}-name"
          name="name"
          class="field"
          placeholder="Your full name"
          required
          minlength="2"
          maxlength="100"
          autocomplete="name"
        />
      </div>
      <div>
        <label for="${t(e)}-phone" class="mb-1.5 block text-sm font-semibold text-ink">Phone (optional)</label>
        <input
          id="${t(e)}-phone"
          name="phone"
          type="tel"
          class="field"
          placeholder="+254 7XX XXX XXX"
          maxlength="30"
          autocomplete="tel"
        />
      </div>
    </div>

    <div>
      <label for="${t(e)}-email" class="mb-1.5 block text-sm font-semibold text-ink">Email address</label>
      <input
        id="${t(e)}-email"
        name="email"
        type="email"
        class="field"
        placeholder="name@company.co.ke"
        required
        autocomplete="email"
      />
    </div>

    <div>
      <label for="${t(e)}-service" class="mb-1.5 block text-sm font-semibold text-ink">Service or system required</label>
      <select id="${t(e)}-service" name="service" class="field">
        ${r}
      </select>
    </div>

    <div>
      <label for="${t(e)}-message" class="mb-1.5 block text-sm font-semibold text-ink">Project requirements</label>
      <textarea
        id="${t(e)}-message"
        name="message"
        rows="4"
        class="field"
        placeholder="Share capacity (L/hr or KLD), site location/county, feed water details, or panel scope..."
        required
        minlength="10"
        maxlength="2000"
      ></textarea>
    </div>

    <!-- Honeypot: hidden from visitors -->
    <input type="text" name="website" tabindex="-1" autocomplete="off" class="hidden" aria-hidden="true" />

    <div class="rounded-lg border border-tide/35 bg-white p-4 text-xs leading-relaxed text-slate2 sm:text-sm" role="note">
      <p>
        <strong class="text-ink">How we use your details:</strong> The information you send here, including your name, email, and phone number, may be used by Mettito Automaton Ltd to contact you about your enquiry.
      </p>
      <label class="mt-3 flex cursor-pointer items-start gap-3">
        <input id="${t(e)}-consent" name="consent" type="checkbox" class="mt-0.5 h-4 w-4 shrink-0 accent-tide" required />
        <span class="text-ink">I understand and agree that Mettito Automaton Ltd may contact me using these details.</span>
      </label>
    </div>

    <p data-form-status class="min-h-[1.5rem] text-sm font-medium" role="status" aria-live="polite"></p>
    <button
      data-submit-btn
      type="submit"
      class="btn w-full gap-2 bg-ink text-white hover:bg-tide disabled:opacity-60 sm:w-auto"
    >
      <span>Send technical enquiry</span>
      ${l("arrowRight","h-4 w-4")}
    </button>
  </form>`}function O(s="contact-form"){const e=document.getElementById(s);if(!e)return;const o=e.querySelector("[data-form-status]"),r=e.querySelector("[data-submit-btn]");if(!o||!r)return;const i=(n,a)=>{o.textContent=n,o.className="min-h-[1.5rem] text-sm font-medium "+(a?"text-tide":"text-red-700")};e.addEventListener("submit",async n=>{var x,h;n.preventDefault();const a=new FormData(e),m=String(a.get("message")??"").trim(),u=String(a.get("name")??"").trim(),p=String(a.get("email")??"").trim(),q=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;if(u.length<2||!q.test(p)||m.length<10){i("Enter your name, a valid email address, and project details of at least 10 characters.",!1);return}const g=a.get("consent")==="on";if(!g){i("Tick the consent box to confirm we may contact you regarding your enquiry.",!1);return}const f=((x=e.dataset.productLabel)==null?void 0:x.trim())??"",b=((h=e.dataset.productCode)==null?void 0:h.trim())??"",E=((f?`[Product Enquiry: ${f}${b?` (${b})`:""}]
`:"")+m).slice(0,2e3),I={name:u,email:p,phone:String(a.get("phone")??"").trim().slice(0,30),service:String(a.get("service")??"").slice(0,100),message:E,consent:g,website:String(a.get("website")??"")};r.disabled=!0,i("Sending enquiry...",!0);try{const y=await fetch(T,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(I)});if(!y.ok)throw new Error(String(y.status));e.reset(),i("Enquiry received. Our engineering desk will contact you shortly.",!0)}catch{i("Your enquiry could not be sent right now. Please try again or call +254 184 651 075.",!1)}finally{r.disabled=!1}})}const c=new URLSearchParams(window.location.search);var k;const R=((k=c.get("product"))==null?void 0:k.trim())??"";var $;const B=(($=c.get("code"))==null?void 0:$.trim())??"";var S;const v=((S=c.get("service"))==null?void 0:S.trim())??"",F=d.includes(v)?v:d[0],w=document.getElementById("contact-root");w&&(w.innerHTML=`
    ${j("contact","/contact/")}
    <main id="main">
      <section class="border-b border-ink/10 bg-mist/60">
        <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <p class="font-mono text-xs font-semibold uppercase tracking-widest text-tide">Engineering Enquiry</p>
          <h1 class="mt-3 font-display text-3xl font-extrabold text-ink sm:text-5xl">Contact Mettito Automaton Ltd</h1>
          <p class="mt-4 max-w-2xl leading-relaxed text-slate2">
            Tell us about your site, system capacity, equipment requirements, or maintenance needs.
          </p>
        </div>
      </section>

      <section class="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div class="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          <aside>
            <h2 class="font-display text-xl font-bold text-ink">Engineering Desk</h2>
            <dl class="mt-6 space-y-5">
              <div class="flex items-start gap-3.5">
                ${l("phone","mt-0.5 h-5 w-5 shrink-0 text-tide")}
                <div>
                  <dt class="text-xs font-semibold uppercase tracking-wider text-slate2">Phone</dt>
                  <dd class="mt-1"><a href="tel:+254184651075" class="font-semibold text-ink hover:text-tide">+254 184 651 075</a></dd>
                </div>
              </div>
              <div class="flex items-start gap-3.5">
                ${l("mail","mt-0.5 h-5 w-5 shrink-0 text-tide")}
                <div>
                  <dt class="text-xs font-semibold uppercase tracking-wider text-slate2">Email</dt>
                  <dd class="mt-1"><a href="mailto:auxylimited02@gmail.com" class="break-all font-semibold text-ink hover:text-tide">auxylimited02@gmail.com</a></dd>
                </div>
              </div>
              <div class="flex items-start gap-3.5">
                ${l("mapPin","mt-0.5 h-5 w-5 shrink-0 text-tide")}
                <div>
                  <dt class="text-xs font-semibold uppercase tracking-wider text-slate2">Coverage</dt>
                  <dd class="mt-1 font-semibold text-ink">Kenya — all 47 counties and East Africa</dd>
                </div>
              </div>
            </dl>
            <div class="mt-7 grid grid-cols-2 gap-3" aria-label="Mettito engineering projects">
              <figure class="col-span-2 overflow-hidden rounded-lg border border-ink/10">
                <img src="${L}" alt="Installed reverse osmosis water treatment plant" class="aspect-[16/9] w-full object-cover" loading="lazy" />
                <figcaption class="bg-mist px-3 py-2 text-xs font-medium text-slate2">Water treatment systems</figcaption>
              </figure>
              <figure class="overflow-hidden rounded-lg border border-ink/10">
                <img src="${P}" alt="Industrial treatment plant control panel" class="aspect-[4/3] w-full object-cover" loading="lazy" />
                <figcaption class="bg-mist px-3 py-2 text-xs font-medium text-slate2">Automation</figcaption>
              </figure>
              <figure class="overflow-hidden rounded-lg border border-ink/10">
                <img src="${C}" alt="Packaged sewage treatment plant" class="aspect-[4/3] w-full object-cover" loading="lazy" />
                <figcaption class="bg-mist px-3 py-2 text-xs font-medium text-slate2">Effluent systems</figcaption>
              </figure>
            </div>
          </aside>

          <div>
            ${H({formId:"contact-form",defaultService:F,productLabel:R,productCode:B})}
          </div>
        </div>
      </section>
    </main>
    ${A()}
  `,X(),O("contact-form"));
