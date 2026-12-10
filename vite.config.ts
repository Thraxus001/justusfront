import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const rootDir = dirname(fileURLToPath(import.meta.url));

const productSlugs = [
  "industrial-ro-plant",
  "compact-ro-skid",
  "packaged-stp-plant",
  "multimedia-filter-vessels",
  "chemical-dosing-systems",
  "plc-control-panels",
  "axial-ventilation-fans",
  "water-treatment-chemicals",
];

const productInputs = Object.fromEntries(
  productSlugs.map((slug) => [
    `product-${slug}`,
    resolve(rootDir, `products/${slug}/index.html`),
  ])
);

// In development, /api calls are forwarded to the FastAPI backend.
export default defineConfig({
  server: { proxy: { "/api": "http://127.0.0.1:8000" } },
  build: {
    rollupOptions: {
      input: {
        main: resolve(rootDir, "index.html"),
        contact: resolve(rootDir, "contact/index.html"),
        products: resolve(rootDir, "products/index.html"),
        ...productInputs,
      },
    },
  },
});
