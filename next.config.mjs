// Static export for GitHub Pages, served at the root of humorouswarrior.github.io
// (a user site), so no base path is needed. Set BASE_PATH to serve it from a subfolder.
const basePath = process.env.BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
