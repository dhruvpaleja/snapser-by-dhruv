// Renders the page to HTML at build time, so crawlers that don't run JavaScript get every word.
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { pathToFileURL } from "node:url";
const { render } = await import(pathToFileURL("./dist-ssr/entry-server.js").href);
const file = "dist/index.html";
const html = readFileSync(file, "utf8").replace('<div id="root"></div>', `<div id="root">${render()}</div>`);
writeFileSync(file, html);
rmSync("dist-ssr", { recursive: true, force: true });
console.log("prerendered", file, Buffer.byteLength(html), "bytes");
