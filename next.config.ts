import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const isProd = process.env.NODE_ENV === "production";

// Content-Security-Policy. Extra hosts are route-scoped (see headers()):
//   • `molstar`: 'unsafe-eval' + RCSB connect, only /medicine /chemistry /molecules.
// Everything else stays eval-free and third-party-script-free. A policy belongs
// to the document and survives soft navigation, so a route-scoped allowance only
// works for readers who load that route directly; prefer self-hosting.
function csp(options: { molstar?: boolean }): string {
  const allowMolstar = options.molstar === true;
  // Turbopack dev needs eval everywhere; in prod only molecule routes get it.
  const evalSrc = !isProd || allowMolstar ? " 'unsafe-eval'" : "";
  const molstarConnect = allowMolstar
    ? " data: https://models.rcsb.org https://files.rcsb.org"
    : "";
  return [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "frame-ancestors 'none'",
    "form-action 'self'",
    `script-src 'self'${evalSrc} 'unsafe-inline'`,
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "img-src 'self' data: blob:",
    "font-src 'self' data: https://fonts.gstatic.com",
    `connect-src 'self' https://vitals.vercel-insights.com${molstarConnect}`,
    // blob: workers are required in prod too: Turbopack dev workers use blob:, and
    // the self-hosted Mol* viewer spins up its compute workers from blob: URLs.
    "worker-src 'self' blob:",
    "manifest-src 'self'",
  ].join("; ");
}

function securityHeaders(options: { molstar?: boolean }) {
  return [
    { key: "Content-Security-Policy", value: csp(options) },
    // Own the HSTS policy at the app layer so it stays strong and consistent across
    // *.vercel.app and any future custom domain (Vercel's default weakens on custom
    // domains). `preload` is intentionally omitted until every subdomain is HTTPS —
    // it is a hard-to-reverse commitment.
    { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    {
      key: "Permissions-Policy",
      value:
        "camera=(), microphone=(), geolocation=(), interest-cohort=(), browsing-topics=(), payment=()",
    },
    { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
    { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  ];
}

const nextConfig: NextConfig = {
  // Lets a production build run beside a live `next dev` (both default to
  // `.next` and corrupt each other): `NEXT_DIST_DIR=.next-prod pnpm build`.
  // Unset in CI/Vercel, so the deployed layout is unchanged.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Keep the unfiltered directory static. A native GET or a shared search
  // needs HTML for its query before the client-side chapter matcher loads.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/read", has: [{ type: "query", key: "q" }], destination: "/read/find" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  poweredByHeader: false,
  // HarfBuzz resolves its WASM relative to the installed Satori dependency.
  // Native Node resolution preserves that path through production bundling.
  serverExternalPackages: ["satori"],
  reactStrictMode: true,
  pageExtensions: ["ts", "tsx", "js", "jsx", "md", "mdx"],
  // The body-phrase tier reads its corpus from disk at runtime via process.cwd().
  // Nothing imports those files, so tracing cannot infer them and the deployed
  // function would fall back to an empty corpus — search would quietly return no
  // prose matches in production while working perfectly in dev.
  outputFileTracingIncludes: {
    // Articles and section lists read their drawings at render time.
    "/**": ["./content-assets/figures/*.svg"],
    "/api/og": [
      "./assets/og/**/*",
      "./node_modules/@resvg/resvg-wasm/index_bg.wasm",
      "./node_modules/harfbuzzjs/hb.wasm",
      "./node_modules/harfbuzzjs/LICENSE",
    ],
    "/world-cuisine/**": ["./content/world-cuisine/guides/*.mdx", "./public/images/manifest.json"],
    "/api/search": ["./generated/corpus.txt", "./generated/corpus-meta.json"],
    "/new/book": ["./generated/corpus.txt", "./generated/corpus-meta.json"],
    "/search": [
      "./generated/corpus.txt",
      "./generated/corpus-meta.json",
      "./public/search-index.json",
      "./public/link-previews/*.json",
    ],
  },
  // The phrase-corpus fallback walks process.cwd(), so NFT also packs content/
  // and source images. Production only reads generated/corpus.*; the extra ~210 MB
  // trips Vercel's 250 MB uncompressed function limit.
  outputFileTracingExcludes: {
    // Readers use the rights JSON and manifest; image bytes are served as static
    // files. Reference source never participates in the deployed application.
    "/**": ["./content-assets/images/*.src.*", "./public/images/*.webp", "./reference/**/*"],
    "/api/search": ["./content/**/*", "./content-assets/**/*", "./public/**/*", "./reference/**/*"],
    "/new/book": ["./content/**/*", "./content-assets/**/*", "./public/**/*", "./reference/**/*"],
    "/search": ["./content/**/*", "./content-assets/**/*", "./reference/**/*"],
  },
  experimental: {
    optimizePackageImports: ["three", "@react-three/drei", "framer-motion", "gsap", "katex"],
  },
  async headers() {
    return [
      // Molecule-bearing routes get the Mol*-enabled (eval + RCSB) policy.
      { source: "/medicine/:path*", headers: securityHeaders({ molstar: true }) },
      { source: "/chemistry/:path*", headers: securityHeaders({ molstar: true }) },
      { source: "/molecules/:path*", headers: securityHeaders({ molstar: true }) },
      // Exclude whole route segments: similar prefixes such as /medicine-extra
      // still need the default headers. The policies must not overlap because a
      // second, stricter CSP would re-block eval on the molecule routes.
      {
        source: "/((?!(?:medicine|chemistry|molecules)(?:/|$)).*)",
        headers: securityHeaders({}),
      },
    ];
  },
};

const withMDX = createMDX({ options: {} });

export default withMDX(nextConfig);
