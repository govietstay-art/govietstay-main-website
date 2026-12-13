// Run with node --import tsx scripts/ru-home-qr.ts after changing the destinations.
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { QRCodeSVG } from "qrcode.react";
import { writeFileSync } from "node:fs";
import { ruTelegram } from "../lib/russia/channels";

for (const [name, value, size, includeMargin] of [
  ["esim", "https://www.govietstay.com/ru/free-vietnam-esim", 104, false],
  ["assistant", ruTelegram("ru_home_assistant"), 112, true],
] as const) {
  const svg = renderToStaticMarkup(createElement(QRCodeSVG, {
    xmlns: "http://www.w3.org/2000/svg", value, size, includeMargin, bgColor: "#ffffff", fgColor: "#0f3d30",
  }));
  writeFileSync(`public/ru/qr/${name}.svg`, svg + "\n");
}
