import { defineConfig } from "astro/config";

// The site was bilingual until December 2026. These send every published
// Persian address to its English page. New pages do not need an entry.
const retiredPersianPages = [
  "/",
  "/about/",
  "/experience/",
  "/research/",
  "/blog/",
  "/cv/",
  "/contact/",
  "/blog/ai-in-primary-care-patient-safety/",
  "/blog/evidence-for-ai-healthcare-startups/",
  "/blog/patient-portal-test-results/",
  "/blog/reading-a-clinical-trial/",
  "/blog/turning-a-clinical-observation-into-a-question/",
  "/blog/where-a-medical-ai-model-is-tested/",
];

export default defineConfig({
  site: "https://iamdrtnt.github.io",
  base: "/",
  output: "static",
  trailingSlash: "always",
  devToolbar: { enabled: false },
  redirects: Object.fromEntries(
    retiredPersianPages.map((path) => ["/fa" + path, path]),
  ),
});
