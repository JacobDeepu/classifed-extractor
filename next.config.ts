import type { NextConfig } from "next";
import withPWAInit from "@ducanh2912/next-pwa";

const withPWA = withPWAInit({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
});

const allowedOrigins = process.env.ALLOWED_DEV_ORIGINS 
  ? process.env.ALLOWED_DEV_ORIGINS.split(",").map(origin => origin.trim()).filter(Boolean)
  : [];

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Allow development access from your mobile device IP
  allowedDevOrigins: allowedOrigins,
  // Silence Turbopack/Webpack conflict (Next.js 16+)
  // @ts-expect-error - turbopack is a top-level option in Next.js 16
  turbopack: {},
};

export default withPWA(nextConfig);
