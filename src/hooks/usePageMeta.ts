import { useEffect } from "react";

interface PageMeta {
  title: string;
  description: string;
  twitterCard?: "summary" | "summary_large_image";
  noindex?: boolean;
}

function setMeta(selector: string, content: string) {
  document.head.querySelector(selector)?.setAttribute("content", content);
}

/** Points the metadata tags in index.html at the current page. */
export function usePageMeta({
  title,
  description,
  twitterCard = "summary",
  noindex = false,
}: PageMeta) {
  useEffect(() => {
    document.title = title;
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[name="twitter:card"]', twitterCard);
  }, [title, description, twitterCard]);

  useEffect(() => {
    if (!noindex) return;
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.append(robots);
    return () => robots.remove();
  }, [noindex]);
}
