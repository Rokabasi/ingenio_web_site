import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // La vérification de certificat en ligne a été retirée du site.
      {
        source: "/academia/verification",
        destination: "/academia/certificats",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
