// The production alias. `episteme.vercel.app` belongs to an unrelated project,
// so a wrong default here hands our canonical URLs to someone else's site.
export const PRODUCTION_SITE_URL = "https://episteme-self.vercel.app";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || PRODUCTION_SITE_URL).replace(
  /\/+$/,
  ""
);
