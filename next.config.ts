import withPWAInit from "@ducanh2912/next-pwa";

const withPWA = withPWAInit({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
});

export default withPWA({
  reactCompiler: true,
  // Disable Turbopack for this build since next-pwa requires Webpack hooks
  // OR provide an empty config to acknowledge the plugin's Webpack usage.
  // We use the empty object to silence the error as per Next.js 16 guidance.
  turbopack: {},
} as any);
