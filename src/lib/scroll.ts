import type { MouseEvent } from "react";

/**
 * Clicking a link to the page you are already on does nothing in Next.js. For the home
 * link that feels broken, so when we are already on "/" scroll back to the top instead.
 */
export function scrollTopIfCurrent(e: MouseEvent, href: string, pathname: string) {
  if (href !== "/" || pathname !== "/") return;
  e.preventDefault();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
}
