import type { MetadataRoute } from "next";
import { getContent } from "@/content/cms";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { site, works } = await getContent();
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    ...works.map((w) => ({ url: `${site.url}/works/${w.slug}`, changeFrequency: "yearly" as const, priority: 0.7 })),
  ];
}
