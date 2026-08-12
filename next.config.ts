import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  // Pins the workspace root to this project directory. Without this,
  // Next.js walks up from cwd looking for lockfiles and can land on
  // C:\Users\notes\Downloads (an unrelated Vite project — "life-log-x" —
  // that happens to have its own package-lock.json one level up), which
  // makes Turbopack try to resolve `next` from that project's
  // node_modules instead of this one and crash with "Next.js package not
  // found". Setting this explicitly removes the guesswork entirely.
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
