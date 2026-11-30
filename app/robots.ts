import { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // /t/ (creator links) and /q/ (QR posters) are tracking redirects.
        disallow: ["/api/", "/t/", "/q/"],
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
