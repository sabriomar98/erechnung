import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { localeRedirects, localeRewrites } from "./src/i18n/url-rules";
import { ALLOW_INDEXING } from "./src/config/site";

const isDev = process.env.NODE_ENV === "development";

// Static pages are a priority (LCP), so no nonce-based CSP (it forces dynamic rendering).
// 'unsafe-inline' is needed for Next's inline bootstrap scripts; mitigations: no third-party
// scripts, user files are never rendered as HTML (React escapes all extracted values).
// 'wasm-unsafe-eval' + worker-src are for the in-browser validator (libxml2 WASM in a Web Worker).
const csp = [
  "default-src 'self'",
  // In dev, Vercel Analytics loads debug scripts from its CDN; in production they are same-origin.
  // HBAgency (header bidding) loader script, hosted on CloudFront. Only the script host is allowed here;
  // the bidder requests it makes (connect-src, img-src, frame-src) are NOT opened yet.
  `script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' https://d3u598arehftfk.cloudfront.net${isDev ? " 'unsafe-eval' https://va.vercel-scripts.com" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  "connect-src 'self'",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return localeRewrites();
  },
  async redirects() {
    return localeRedirects();
  },
  async headers() {
    // Until indexing is switched on, also mark non-HTML responses (sitemap, OG images, samples).
    const noindex = ALLOW_INDEXING ? [] : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
    return [{ source: "/(.*)", headers: [...securityHeaders, ...noindex] }];
  },
};

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");
export default withNextIntl(nextConfig);
