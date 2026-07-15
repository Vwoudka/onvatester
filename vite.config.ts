import { defineConfig } from "vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { tanstackRouter } from "@tanstack/router-plugin/vite";

// Static SPA build for GitHub Pages (no server, no Nitro, no SSR).
//
// IMPORTANT: `base` must match your repo name for a GitHub Pages *project* site
// (https://<user>.github.io/<repo>/). If this becomes a user/org page
// (repo named <user>.github.io), change base back to "/".
const REPO_NAME = "jesaispas";

export default defineConfig({
  base: `/${REPO_NAME}/`,
  plugins: [
    tanstackRouter({ target: "react", autoCodeSplitting: true }),
    viteReact(),
    tailwindcss(),
    tsConfigPaths(),
  ],
  build: {
    outDir: "dist",
  },
});
