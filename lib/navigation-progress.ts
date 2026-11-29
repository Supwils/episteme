export const NAVIGATION_START_EVENT = "episteme:navigation-start";

export function isLocalRouteChange(href: string): boolean {
  const current = window.location;
  try {
    const destination = new URL(href, current.href);
    return (
      destination.origin === current.origin &&
      (destination.pathname !== current.pathname || destination.search !== current.search)
    );
  } catch {
    return false;
  }
}
