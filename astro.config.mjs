import tailwind from "@astrojs/tailwind";
import vercel from "@astrojs/vercel";
import icon from "astro-icon";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  integrations: [tailwind(), icon()],
  output: "server",
  adapter: vercel({
    webAnalytics: { enabled: true },
  }),
  security: {
    allowedDomains: [
      { protocol: "https", hostname: "www.brettaustineastman.com" },
      { protocol: "https", hostname: "brettaustineastman.com" },
      { protocol: "https", hostname: "*.vercel.app" },
    ],
  },
});
