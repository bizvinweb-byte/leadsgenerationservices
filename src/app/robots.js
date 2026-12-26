export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: "https://leadsgenerationservices.in/sitemap.xml",
    host: "https://leadsgenerationservices.in",
  };
}
