import { build } from "esbuild";
import { readFileSync } from "node:fs";

const pages = JSON.parse(readFileSync("../Pages.json", "utf8"));
const registry = pages.map(
  ({ Path }) =>
    JSON.stringify(Path) +
    ": () => import('./src/pages/" +
    Path.replace(/\.html$/, ".jsx") +
    "')",
);
await build({
  stdin: {
    contents:
      "import { mount } from './src/mount.jsx';\nmount({" +
      registry.join(",\n") +
      "});",
    resolveDir: process.cwd(),
  },
  bundle: true,
  format: "esm",
  splitting: true,
  jsx: "automatic",
  outdir: "../wwwroot/dist",
  entryNames: "main",
  chunkNames: "chunks/[name]-[hash]",
  minify: true,
  target: "es2022",
});
