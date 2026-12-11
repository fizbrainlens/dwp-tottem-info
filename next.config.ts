import type { NextConfig } from "next";

// `npm run build:static` sets STATIC_EXPORT=true to emit plain HTML into `out/`
// for offline kiosk use. Normal dev / Vercel builds are unaffected.
const isStatic = process.env.STATIC_EXPORT === "true";

const nextConfig: NextConfig = {
	allowedDevOrigins: ["192.168.1.10"],
	// Inlined at build time so client code knows it is the offline kiosk build.
	env: { NEXT_PUBLIC_OFFLINE: String(isStatic) },
	...(isStatic && {
		output: "export",
		trailingSlash: true,
		images: { unoptimized: true },
	}),
};

export default nextConfig;
