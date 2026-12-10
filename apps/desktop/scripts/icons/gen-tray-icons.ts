import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { Resvg } from "@resvg/resvg-js";
import { placed, readLogoSource } from "./logo-source.ts";

const logo = readLogoSource();
const directory = fileURLToPath(new URL("../../resources/", import.meta.url));
mkdirSync(directory, { recursive: true });
function renderColor(name: string, size: number) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${size}" height="${size}">${placed(logo.robot, 1.14)}</svg>`;
  writeFileSync(join(directory, name), new Resvg(svg).render().asPng());
}
function render(name: string, size: number, ink: string) {
  // Luminance masks remove the eye and mouth pixels entirely, including on a dark menu bar.
  const mask = `<mask id="face" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100"><rect width="100" height="100" fill="#ffffff"/>${logo.cutout}</mask>`;
  const robot = `<g fill="${ink}" stroke="${ink}" mask="url(#face)">${logo.solid}</g>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${size}" height="${size}"><defs>${mask}</defs>${placed(robot, 1.14)}</svg>`;
  writeFileSync(join(directory, name), new Resvg(svg).render().asPng());
}
// Electron loads the matching @2x file automatically for macOS template images.
render("trayTemplate.png", 16, "#000000");
render("trayTemplate@2x.png", 32, "#000000");
for (const size of [16, 18, 22]) {
  render(`trayTemplate-${size}.png`, size, "#000000");
  render(`trayTemplate-${size}@2x.png`, size * 2, "#000000");
}
for (const theme of ["light", "dark"]) {
  for (const size of [16, 18, 22, 24, 32]) {
    const ink = theme === "dark" ? "#ffffff" : "#000000";
    render(`tray-${theme}-${size}.png`, size, ink);
    render(`tray-${theme}-${size}@2x.png`, size * 2, ink);
  }
}
// Windows shows the full-colour logo (maintainers 2026-11-11); the red reads on light and dark taskbars.
for (const size of [16, 24, 32]) renderColor(`tray-color-${size}.png`, size);
