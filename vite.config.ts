import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(async ({ command }) => ({
  css: { transformer: "lightningcss" },

  resolve: {
    // Vite 8 resolves tsconfig `paths` (the `@/*` alias) natively.
    tsconfigPaths: true,
    // A second copy of React or the query client breaks hooks and cache identity
    // across the client/SSR graphs.
    dedupe: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "@tanstack/react-query",
      "@tanstack/query-core",
    ],
  },

  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "react-dom/client",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
    ],
  },

  server: { host: "::", port: 8080 },

  plugins: [
    tailwindcss(),
    tanstackStart({
      // Route SSR through src/server.ts, our error-normalising wrapper.
      server: { entry: "server" },
      // Keep server-only modules out of the client bundle.
      importProtection: {
        behavior: "error",
        client: { files: ["**/server/**"], specifiers: ["server-only"] },
      },
    }),
    // Nitro packages the SSR output for deploy. Imported lazily and only for
    // builds — loading it in dev pulls a heavy tree that isn't needed to serve.
    // `defaultPreset`, not `preset`: nitro auto-detects the host it is building
    // on (Vercel, Netlify, …) and only falls back to Cloudflare when it finds
    // nothing. A hard `preset` would emit a Cloudflare worker on every host and
    // fail the deploy everywhere else.
    ...(command === "build"
      ? [(await import("nitro/vite")).nitro({ defaultPreset: "cloudflare-module" })]
      : []),
    viteReact(),
  ],
}));
