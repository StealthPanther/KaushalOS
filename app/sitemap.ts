import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://kaushalos.com"; // Change to production URL later

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    // In the future, if you add a blog or dynamic project routes, 
    // map over them here and return them in the array.
  ];
}
