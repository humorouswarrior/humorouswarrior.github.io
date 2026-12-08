// Static export for GitHub Pages. The site is served from /Portfolio (a project
// page), so every route and asset is prefixed with that base path in production.
const basePath = process.env.NODE_ENV === "production" ? "/Portfolio" : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
