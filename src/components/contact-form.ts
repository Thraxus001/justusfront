import { SERVICE_OPTIONS } from "../data/products";
import { icon } from "./icons";
import { escapeHtml } from "./shell";

const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? "https://justusback.onrender.com" : "");
const API_URL: string = `${API_BASE_URL}/api/contact`;

export interface ContactFormOptions {
  formId?: string;
  defaultService?: string;
  productLabel?: string;
  productCode?: string;
}

interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  consent: boolean;
  website: string;
}

export function renderContactForm(options: ContactFormOptions = {}): string {
  const formId = options.formId ?? "contact-form";
  const selectedService = options.defaultService ?? SERVICE_OPTIONS[0];
  const serviceOptionsHtml = SERVICE_OPTIONS.map((item) => {
    const selected = item === selectedService ? "selected" : "";
    return `<option value="${escapeHtml(item)}" ${selected}>${escapeHtml(item)}</option>`;
  }).join("");

  const referenceBadge = options.productLabel
    ? `
    <div class="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-tide/30 bg-white px-3.5 py-2.5 text-xs">
      <span class="font-semibold text-ink">Selected System: ${escapeHtml(options.productLabel)}</span>
      ${
        options.productCode
          ? `<span class="font-mono font-semibold text-tide">${escapeHtml(options.productCode)}</span>`
          : ""
      }
    </div>`
    : "";

  return `
  <form
    id="${escapeHtml(formId)}"
    class="space-y-4 rounded-xl border border-ink/15 bg-white p-5 sm:p-8"
    data-product-label="${escapeHtml(options.productLabel ?? "")}"
    data-product-code="${escapeHtml(options.productCode ?? "")}"
    novalidate
  >
    ${referenceBadge}
    <div class="grid gap-4 sm:grid-cols-2">
      <div>
        <label for="${escapeHtml(formId)}-name" class="mb-1.5 block text-sm font-semibold text-ink">Full name</label>
        <input
          id="${escapeHtml(formId)}-name"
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
        <label for="${escapeHtml(formId)}-phone" class="mb-1.5 block text-sm font-semibold text-ink">Phone (optional)</label>
        <input
          id="${escapeHtml(formId)}-phone"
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
      <label for="${escapeHtml(formId)}-email" class="mb-1.5 block text-sm font-semibold text-ink">Email address</label>
      <input
        id="${escapeHtml(formId)}-email"
        name="email"
        type="email"
        class="field"
        placeholder="name@company.co.ke"
        required
        autocomplete="email"
      />
    </div>

    <div>
      <label for="${escapeHtml(formId)}-service" class="mb-1.5 block text-sm font-semibold text-ink">Service or system required</label>
      <select id="${escapeHtml(formId)}-service" name="service" class="field">
        ${serviceOptionsHtml}
      </select>
    </div>

    <div>
      <label for="${escapeHtml(formId)}-message" class="mb-1.5 block text-sm font-semibold text-ink">Project requirements</label>
      <textarea
        id="${escapeHtml(formId)}-message"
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
        <input id="${escapeHtml(formId)}-consent" name="consent" type="checkbox" class="mt-0.5 h-4 w-4 shrink-0 accent-tide" required />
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
      ${icon("arrowRight", "h-4 w-4")}
    </button>
  </form>`;
}

export function bindContactForm(formId = "contact-form"): void {
  const form = document.getElementById(formId) as HTMLFormElement | null;
  if (!form) return;

  const statusEl = form.querySelector<HTMLElement>("[data-form-status]");
  const submitBtn = form.querySelector<HTMLButtonElement>("[data-submit-btn]");
  if (!statusEl || !submitBtn) return;

  const setStatus = (text: string, ok: boolean): void => {
    statusEl.textContent = text;
    statusEl.className = "min-h-[1.5rem] text-sm font-medium " + (ok ? "text-tide" : "text-red-700");
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const rawMessage = String(data.get("message") ?? "").trim();
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (name.length < 2 || !emailPattern.test(email) || rawMessage.length < 10) {
      setStatus("Enter your name, a valid email address, and project details of at least 10 characters.", false);
      return;
    }

    const consent = data.get("consent") === "on";
    if (!consent) {
      setStatus("Tick the consent box to confirm we may contact you regarding your enquiry.", false);
      return;
    }

    const productLabel = form.dataset.productLabel?.trim() ?? "";
    const productCode = form.dataset.productCode?.trim() ?? "";
    const prefix = productLabel
      ? `[Product Enquiry: ${productLabel}${productCode ? ` (${productCode})` : ""}]\n`
      : "";
    const combinedMessage = (prefix + rawMessage).slice(0, 2000);

    const payload: ContactPayload = {
      name,
      email,
      phone: String(data.get("phone") ?? "").trim().slice(0, 30),
      service: String(data.get("service") ?? "").slice(0, 100),
      message: combinedMessage,
      consent,
      website: String(data.get("website") ?? ""),
    };

    submitBtn.disabled = true;
    setStatus("Sending enquiry...", true);
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("Enquiry received. Our engineering desk will contact you shortly.", true);
    } catch {
      setStatus("Your enquiry could not be sent right now. Please try again or call +254 184 651 075.", false);
    } finally {
      submitBtn.disabled = false;
    }
  });
}
