import { mkdir, readFile, writeFile } from "node:fs/promises";
import React from "react";
import { renderToString } from "react-dom/server";
import sharp from "sharp";
import App, { pages } from "../src/App.jsx";

const template = await readFile("dist/index.html", "utf8");
const landscape = await sharp("public/images/day.webp").resize(1200,480).png().toBuffer();
for (const [path, { title }] of Object.entries(pages)) {
  const missing = path === "/404";
  const dir = path === "/" || missing ? "dist" : "dist" + path;
  await mkdir(dir, { recursive: true });
  const content = renderToString(<App path={path} />);
  let metadata = '<meta name="robots" content="noindex">';
  if (!missing) {
    const preview = path === "/" ? "/share.jpg" : path + "/share.jpg";
    const heading = Buffer.from(`<svg width="1200" height="300" xmlns="http://www.w3.org/2000/svg">
      <g font-family="DejaVu Sans" fill="#11213a">
        <text x="68" y="140" font-size="${path === "/" ? 94 : 58}" font-weight="bold">${title}</text>
        <text x="72" y="214" font-size="40">${path === "/" ? "I build and break stuff." : "denv.it"}</text>
      </g></svg>`);
    await sharp({create:{width:1200,height:630,channels:3,background:"#80c5ff"}})
      .composite([{input:landscape,top:150,left:0},{input:heading,top:0,left:0}])
      .jpeg({quality:90}).toFile("dist" + preview);
    metadata = `<meta property="og:title" content="${title}">
    <meta property="og:type" content="website">
    <meta property="og:url" content="https://denv.it${path === "/" ? "/" : path + "/"}">
    <meta property="og:image" content="https://denv.it${preview}">
    <meta name="twitter:card" content="summary_large_image">`;
  }
  const html = template
    .replace("</head>", `  <title>${title}</title>\n    ${metadata}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${content}</div>`);
  await writeFile(dir + (missing ? "/404.html" : "/index.html"), html);
}
