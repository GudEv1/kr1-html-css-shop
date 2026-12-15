import { readFile, writeFile, mkdir, cp } from "node:fs/promises";
import { titles } from "../src/routes.js";
const page = (title) => `<!doctype html>
<html lang="ru"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<script>
  try {
    const theme = localStorage.getItem("forma-theme");
    if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
  } catch {}
</script>
<style>
  :root { background: #f8f7f2 }
  :root[data-theme="dark"] { background: #191b19 }
  @media (prefers-color-scheme: dark) {
    :root:not([data-theme]) { background: #191b19 }
  }
</style>
<title>${title} — Форма</title>
<link rel="stylesheet" href="./assets/site.css">
<script defer src="./assets/site.js"></script>
</head><body><div id="root"></div></body></html>\n`;
await mkdir("dist", { recursive: true });
for (const [name, title] of Object.entries(titles)) {
  await writeFile(name + ".html", page(title));
  await writeFile("dist/" + name + ".html", page(title));
}
await cp("assets", "dist/assets", { recursive: true });
const css = await readFile("assets/site.css", "utf8"),
  js = await readFile("assets/site.js", "utf8");
await writeFile(
  "demo.html",
  page(titles.index)
    .replace(
      '<link rel="stylesheet" href="./assets/site.css">',
      () => "<style>" + css + "</style>",
    )
    .replace('<script defer src="./assets/site.js"></script>', "")
    .replace(
      "</body>",
      () =>
        "<script>" +
        js.replace(/<\/script/gi, "<\\/script") +
        "</script></body>",
    ),
);
