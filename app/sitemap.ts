import type { MetadataRoute } from "next";
import { siteUrl } from "../constants/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // About is excluded until its copy is approved for indexing.
  return [{ url: `${siteUrl}/` }];
}
