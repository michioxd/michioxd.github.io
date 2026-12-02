/// <reference types="node" />

import { cp, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { renderToString } from "react-dom/server";
import App from "./App";

const output = "dist";
const index = join(output, "index.html");
const template = await readFile(index, "utf8");
const root = '<div id="root"></div>';
const stylesheet = /<link rel="stylesheet"[^>]* href="(\/assets\/[^"\s]+\.css)">/;
const css = template.match(stylesheet)?.[1];
if (!template.includes(root) || !css) throw new Error("Missing landing page root or stylesheet in Vite output");

await cp(join(import.meta.dirname, "assets"), join(output, "assets"), { recursive: true });
const styles = await readFile(join(output, css), "utf8");
const markup = renderToString(<App />);
const preload = /<link rel="preload" as="image"[^>]*\/>/;
const heroPreload = markup.match(preload)?.[0];
if (!heroPreload) throw new Error("Missing hero image preload in rendered landing page");
const html = template
    .replace("</title>", `</title>${heroPreload}`)
    .replace(stylesheet, () => `<style>${styles}</style>`)
    .replace(root, () => `<div id="root">${markup.replace(preload, "")}</div>`);
await writeFile(index, html);
