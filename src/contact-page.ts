import "./style.css";
import { bindContactForm, renderContactForm } from "./components/contact-form";
import { icon } from "./components/icons";
import { bindShellInteractions, renderFooter, renderHeader } from "./components/shell";
import { SERVICE_OPTIONS } from "./data/products";
import roPlantRoomImg from "./assets/ro-plant-room.jpg";
import controlPanelImg from "./assets/control-panel-150kld.jpg";
import stpUnitImg from "./assets/stp-unit.jpg";

const params = new URLSearchParams(window.location.search);
const product = params.get("product")?.trim() ?? "";
const code = params.get("code")?.trim() ?? "";
const requestedService = params.get("service")?.trim() ?? "";
const defaultService = SERVICE_OPTIONS.includes(requestedService as (typeof SERVICE_OPTIONS)[number])
  ? requestedService
  : SERVICE_OPTIONS[0];

const root = document.getElementById("contact-root");
if (root) {
  root.innerHTML = `
    ${renderHeader("contact", "/contact/")}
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
                ${icon("phone", "mt-0.5 h-5 w-5 shrink-0 text-tide")}
                <div>
                  <dt class="text-xs font-semibold uppercase tracking-wider text-slate2">Phone</dt>
                  <dd class="mt-1"><a href="tel:+254184651075" class="font-semibold text-ink hover:text-tide">+254 184 651 075</a></dd>
                </div>
              </div>
              <div class="flex items-start gap-3.5">
                ${icon("mail", "mt-0.5 h-5 w-5 shrink-0 text-tide")}
                <div>
                  <dt class="text-xs font-semibold uppercase tracking-wider text-slate2">Email</dt>
                  <dd class="mt-1"><a href="mailto:auxylimited02@gmail.com" class="break-all font-semibold text-ink hover:text-tide">auxylimited02@gmail.com</a></dd>
                </div>
              </div>
              <div class="flex items-start gap-3.5">
                ${icon("mapPin", "mt-0.5 h-5 w-5 shrink-0 text-tide")}
                <div>
                  <dt class="text-xs font-semibold uppercase tracking-wider text-slate2">Coverage</dt>
                  <dd class="mt-1 font-semibold text-ink">Kenya — all 47 counties and East Africa</dd>
                </div>
              </div>
            </dl>
            <div class="mt-7 grid grid-cols-2 gap-3" aria-label="Mettito engineering projects">
              <figure class="col-span-2 overflow-hidden rounded-lg border border-ink/10">
                <img src="${roPlantRoomImg}" alt="Installed reverse osmosis water treatment plant" class="aspect-[16/9] w-full object-cover" loading="lazy" />
                <figcaption class="bg-mist px-3 py-2 text-xs font-medium text-slate2">Water treatment systems</figcaption>
              </figure>
              <figure class="overflow-hidden rounded-lg border border-ink/10">
                <img src="${controlPanelImg}" alt="Industrial treatment plant control panel" class="aspect-[4/3] w-full object-cover" loading="lazy" />
                <figcaption class="bg-mist px-3 py-2 text-xs font-medium text-slate2">Automation</figcaption>
              </figure>
              <figure class="overflow-hidden rounded-lg border border-ink/10">
                <img src="${stpUnitImg}" alt="Packaged sewage treatment plant" class="aspect-[4/3] w-full object-cover" loading="lazy" />
                <figcaption class="bg-mist px-3 py-2 text-xs font-medium text-slate2">Effluent systems</figcaption>
              </figure>
            </div>
          </aside>

          <div>
            ${renderContactForm({
              formId: "contact-form",
              defaultService,
              productLabel: product,
              productCode: code,
            })}
          </div>
        </div>
      </section>
    </main>
    ${renderFooter()}
  `;

  bindShellInteractions();
  bindContactForm("contact-form");
}
