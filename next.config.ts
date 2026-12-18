import type { NextConfig } from "next";

/** Earlier addresses of the site; each redirects to the same page at `site.url` (https://thapsus.org). */
const formerHosts = ["tech.thapsus.uk", "app.thapsus.uk", "www.thapsus.org"];

const nextConfig: NextConfig = {
  images: {
    // AVIF first, then WebP, at the sizes each image asks for (next/image)
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // The site moved from tech.thapsus.uk to app.thapsus.uk, then to thapsus.org; www goes to the bare domain. Old
    // links and search results land on the same page at the new address.
    return formerHosts.map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: "https://thapsus.org/:path*",
      permanent: true,
    }));
  },
};

export default nextConfig;
