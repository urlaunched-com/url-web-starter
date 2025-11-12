const withBundleAnalyzer = require("@next/bundle-analyzer")({
  enabled: process.env.ANALYZE === "true",
});

const createNextIntlPlugin = require("next-intl/plugin");

const withNextIntl = createNextIntlPlugin();

/** @type {import("next").NextConfig} */

const nextConfig = {
  sassOptions: {
    // includePaths: [path.join(__dirname, "src/core/styles")],
    // prependData: "@use '@styles/_helper.scss' as *;",
  },
  images: {
    formats: ["image/webp"],
  },

  turbopack: {},

  webpack(config) {
    const fileLoaderRule = config.module.rules.find(rule => rule.test?.test?.(".svg"));

    config.module.rules.push(
      {
        ...fileLoaderRule,
        test: /\.svg$/i,
        resourceQuery: /url/,
      },
      {
        test: /\.svg$/i,
        issuer: fileLoaderRule.issuer,
        resourceQuery: { not: [...fileLoaderRule.resourceQuery.not, /url/] },
        use: [
          {
            loader: "@svgr/webpack",
            options: {
              svgoConfig: {
                plugins: [
                  {
                    name: "preset-default",
                    params: {
                      overrides: {
                        cleanupIds: false,
                        removeViewBox: false,
                      },
                    },
                  },
                  "removeXMLNS",
                ],
              },
            },
          },
        ],
      }
    );
    return config;
  },
};

module.exports = withBundleAnalyzer(withNextIntl(nextConfig));
