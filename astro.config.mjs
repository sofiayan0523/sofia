// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  site: "https://sofiayan.cc",
  base: "/",
  trailingSlash: "ignore",
  output: "static",
  integrations: [
    mdx(),
    react(),
    sitemap({ filter: (url) => !/^\/(?:career\/?$|posts\/|404(?:\.html)?\/?$)/.test(new URL(url).pathname) }),
    tailwind({
      applyBaseStyles: false,
    }),
  ],
  build: {
    assets: "_assets",
  },
  vite: {
    build: {
      sourcemap: false,
    },
  },
});
