import type { MetadataRoute } from "next";
import { platformLinks, topicLinks } from "@/lib/navigation";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...platformLinks.map((l) => l.href), ...topicLinks.map((l) => l.href)];
  return paths.map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
