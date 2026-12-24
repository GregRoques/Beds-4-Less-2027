import { StrictMode } from "react";
import { prerender } from "react-dom/static";
import { StaticRouter } from "react-router";
import { App } from "./App";
import { absoluteUrl, ALL_ROUTES, NOT_FOUND, type RouteMeta } from "./config/routes";
import { renderHead } from "./utils/head";

const renderPage = async (meta: RouteMeta) => {
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={meta.path}><App /></StaticRouter>
    </StrictMode>,
  );
  return { path: meta.path, head: renderHead(meta), body: await new Response(prelude).text() };
};

export const renderAllPages = () => Promise.all([...ALL_ROUTES, NOT_FOUND].map(renderPage));

export const sitemapUrls = (): string[] =>
  ALL_ROUTES.filter((route) => !route.noindex).map((route) => absoluteUrl(route.path));
