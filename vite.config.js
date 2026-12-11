import { defineConfig } from "vite";
export default defineConfig({
  base: "./",
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  plugins: [
    {
      name: "react-development-entry",
      apply: "serve",
      transformIndexHtml(html) {
        return html
          .replace(
            /<link rel="stylesheet" href="\.\/assets\/site.css"\s*\/?>/,
            "",
          )
          .replace(
            '<script defer src="./assets/site.js"></script>',
            '<script type="module" src="/src/main.jsx"></script>',
          );
      },
    },
  ],
  build: {
    outDir: "assets",
    lib: {
      entry: "src/main.jsx",
      name: "Forma",
      formats: ["iife"],
      fileName: () => "site.js",
      cssFileName: "site",
    },
  },
});
