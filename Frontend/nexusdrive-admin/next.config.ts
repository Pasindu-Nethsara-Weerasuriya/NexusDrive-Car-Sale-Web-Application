import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  
  async rewrites() {

    return [

      {

        source: "/api/:path*", // Catches all request starting with /api from frontend

        destination: 'http://localhost:8080/api/:path*', // Forwards to Spring Boot

      },

      {

        source: "/uploads/:path*", // Catches all request starting with /api from frontend

        destination: 'http://localhost:8080/uploads/:path*', // Forwards to Spring Boot

      },

    ];

  },
  
};

export default nextConfig;
