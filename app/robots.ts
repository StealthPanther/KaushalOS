import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = "https://kaushalos.com"; // Change to production URL later

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/private/", // Example of disallowed route
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
