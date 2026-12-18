import type { NextConfig } from "next";
import { SHORT_LINK_REDIRECTS } from "./config/short-links";
import { buildTemplatePreviewRewrites } from "./config/templates";

const nextConfig: NextConfig = {
  allowedDevOrigins: ['192.168.1.4'],
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    localPatterns: [
      {
        pathname: "/**",
        search: "",
      },
      {
        pathname: "/api/uploads/brand/view",
      },
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.youtube.com",
        pathname: "/vi/**",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/preview/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/google",
        destination: "/services/google-business",
        permanent: true,
      },
      ...SHORT_LINK_REDIRECTS,
      {
        source: "/demo/:category/:id",
        destination: "/templates/:category/:id",
        permanent: true,
      },
      {
        source: "/services/social-media/funnel",
        destination: "/services/social-media/dont-lose-turnover",
        permanent: true,
      },
      // Blog posts removed in c74d7f9; still reported as 404 in Search Console.
      ...[
        "zashto-krasivata-ti-vitrina-gubi-pari-sled-19-chasa",
        "kak-realno-raboti-onlain-magazinat-i-zashto-upravlenieto-mu-e-po-lesno",
        "zashto-mi-e-onlain-magazin-prez-2026",
      ].map((slug) => ({
        source: `/blog/${slug}`,
        destination: "/services/online-store",
        permanent: true,
      })),
      {
        source: "/services/online-store/mashina-za-prodazhbi",
        destination: "/services/online-store/mashina-za-prodazhbi-iskam-da-prodavam",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/услуги/онлайн-магазин",
        destination: "/services/online-store",
      },
      {
        source: "/услуги/ai-automation",
        destination: "/services/ai-automation",
      },
      {
        source: "/услуги/google-business",
        destination: "/services/google-business",
      },
      {
        source: "/услуги/социални-мрежи",
        destination: "/services/social-media",
      },
      {
        source: "/услуги/реклами",
        destination: "/services/ads",
      },
      ...buildTemplatePreviewRewrites(),
    ];
  },
};

export default nextConfig;
