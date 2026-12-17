import { createRoot, hydrateRoot } from "react-dom/client";
import App, { pages } from "./App";
import "./styles.css";

const root = document.getElementById("root");
const path = location.pathname.replace(/\/(index\.html)?$/, "") || "/";
if (pages[path]) {
  document.title = pages[path].title;
  const app = <App path={path} />;
  if (root.hasChildNodes()) hydrateRoot(root, app);
  else createRoot(root).render(app);
} else {
  location.replace("/");
}
