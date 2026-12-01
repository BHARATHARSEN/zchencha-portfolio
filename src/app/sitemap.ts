import type { MetadataRoute } from "next";
import { projects, site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...projects.map(({ href }) => href)].map((path) => ({
    url: "https://" + site.domain + path,
  }));
}
