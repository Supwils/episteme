import { isLocalRouteChange, NAVIGATION_START_EVENT } from "./lib/navigation-progress";

export function onRouterTransitionStart(
  href: string,
  navigationType: "push" | "replace" | "traverse"
) {
  if (navigationType === "traverse" || !isLocalRouteChange(href)) return;
  window.dispatchEvent(new Event(NAVIGATION_START_EVENT));
}
