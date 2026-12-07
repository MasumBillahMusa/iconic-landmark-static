import type { NextConfig } from "next";

// Static export: `npm run build` writes plain HTML/CSS/JS files to `out/`.
// No server, no API routes. Upload the contents of `out/` to cPanel public_html.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: false, // pages are written as admin.html, property-dhaka.html, ...
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
