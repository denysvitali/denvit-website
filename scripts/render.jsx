import { mkdir, readFile, writeFile } from "node:fs/promises";
import React from "react";
import { renderToString } from "react-dom/server";
import App, { pages } from "../src/App.jsx";

const template = await readFile("dist/index.html", "utf8");
for (const [path, { title }] of Object.entries(pages)) {
  const dir = path === "/" ? "dist" : "dist" + path;
  await mkdir(dir, { recursive: true });
  const content = renderToString(<App path={path} />);
  const html = template
    .replace("</head>", `  <title>${title}</title>\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${content}</div>`);
  await writeFile(dir + "/index.html", html);
}
