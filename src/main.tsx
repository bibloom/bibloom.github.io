import "@fontsource-variable/gabarito";
import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/syne";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource/italiana/latin-400.css";
import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { AppRouter } from "./lib/router";

const root = document.getElementById("root")!;
const app = <StrictMode><AppRouter><App /></AppRouter></StrictMode>;
if (root.firstElementChild) hydrateRoot(root, app); else createRoot(root).render(app);
