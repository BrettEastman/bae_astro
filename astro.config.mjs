import tailwind from "@astrojs/tailwind";
import vercel from "@astrojs/vercel";
import icon from "astro-icon";
import { defineConfig, envField } from "astro/config";

// https://astro.build/config
export default defineConfig({
  integrations: [tailwind(), icon()],
  output: "server",
  adapter: vercel({
    webAnalytics: { enabled: true },
  }),
  env: {
    schema: {
      STRIPE_SECRET_KEY: envField.string({ context: "server", access: "secret" }),
      STRIPE_WEBHOOK_SECRET: envField.string({
        context: "server",
        access: "secret",
        optional: true,
      }),
    },
  },
  security: {
    allowedDomains: [
      { protocol: "https", hostname: "www.brettaustineastman.com" },
      { protocol: "https", hostname: "brettaustineastman.com" },
      { protocol: "https", hostname: "*.vercel.app" },
    ],
  },
});
