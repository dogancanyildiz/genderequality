import type { NextConfig } from "next";

// GitHub Pages proje sitesi bir alt dizinden yayınlanır (ör. /genderequality).
// Yerelde boş bırakılır; CI'da NEXT_PUBLIC_BASE_PATH ile verilir.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
