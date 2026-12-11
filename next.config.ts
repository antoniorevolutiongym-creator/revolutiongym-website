import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Programmi Hyrox online: le pagine e la vendita stanno nel gestionale (Revolution-desk),
  // ma si aprono qui con l'indirizzo del sito: revolutiongymbacoli.it/programmi
  async rewrites() {
    return [
      { source: "/programmi", destination: "https://revolution-desk.vercel.app/programmi.html" },
      { source: "/programmi-grazie", destination: "https://revolution-desk.vercel.app/programmi-grazie.html" },
      { source: "/api/programmi", destination: "https://revolution-desk.vercel.app/api/programmi" },
    ];
  },
};

export default nextConfig;
