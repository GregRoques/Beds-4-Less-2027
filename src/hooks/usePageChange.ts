import { useEffect, useRef } from "react";
import { useLocation } from "react-router";
import { absoluteUrl, findRouteMeta } from "../config/routes";

const setAttribute = (selector: string, attribute: string, value: string): void =>
  document.querySelector(selector)?.setAttribute(attribute, value);

/** The first page's metadata is already in its HTML; this handles later navigation. */
export const usePageChange = (): void => {
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);
  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    const meta = findRouteMeta(pathname);
    document.title = meta.title;
    setAttribute('meta[name="description"]', "content", meta.description);
    setAttribute('meta[name="robots"]', "content", meta.noindex ? "noindex" : "index, follow, max-image-preview:large");
    setAttribute('link[rel="canonical"]', "href", absoluteUrl(meta.path));
    window.scrollTo(0, 0);
  }, [pathname]);
};
