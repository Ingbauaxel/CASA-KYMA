import type { NextConfig } from "next";

// STATIC_EXPORT=1 genera una versión estática (carpeta out/) solo para la vista previa.
const isExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isExport ? { output: "export", trailingSlash: true, images: { unoptimized: true } } : {}),
};

export default nextConfig;
