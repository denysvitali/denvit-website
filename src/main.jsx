import { createRoot, hydrateRoot } from "react-dom/client";
import App, { pages } from "./App";
import "./panorama.css";
import "./styles.css";

const root = document.getElementById("root");
const route = location.pathname.replace(/\/(index\.html)?$/, "") || "/";
const path = Object.hasOwn(pages, route) ? route : "/404";
document.title = pages[path].title;
const app = <App path={path} />;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);

const icon = document.querySelector('link[rel="icon"]');
const motion = matchMedia("(prefers-reduced-motion: no-preference)");
const openEyes = icon.href;
setInterval(() => {
  if (document.hidden || !motion.matches) return;
  icon.href = "/images/blink.svg";
  setTimeout(() => { icon.href = openEyes; }, 240);
}, 6500);
