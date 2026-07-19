import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Esta configuração autoriza o Next.js a otimizar imagens de qualquer domínio HTTPS
  // Isso impede que imagens do seu WordPress ou de sites como Unsplash sejam bloqueadas.
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
};

export default nextConfig;
