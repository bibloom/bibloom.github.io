import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
export { site } from "./data/site";
export { notFound, routes } from "./lib/seo";
export const render = (url: string) => renderToString(<StaticRouter location={url}><App /></StaticRouter>);
