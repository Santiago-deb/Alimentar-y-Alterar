import type { NextConfig } from "next";

/*
 * Content-Security-Policy: el sitio es estático y solo carga recursos propios
 * (las fuentes de next/font se sirven desde el mismo dominio). Los formularios
 * de Google se abren como links externos, no embebidos.
 * 'unsafe-inline' en scripts lo requiere Next para hidratar sin nonces.
 * 'unsafe-eval' solo en desarrollo: React lo usa para depurar y nunca en producción.
 * vercel.live: barra de comentarios de Vercel en los deploys de preview.
 */
const isDev = process.env.NODE_ENV === "development";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://vercel.live`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self' https://vercel.live wss://ws-us3.pusher.com",
  "frame-src https://vercel.live",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

/*
 * EXPORT_ESTATICO=1 arma la versión estática (carpeta out/) que se publica en
 * Firebase Hosting (alimentar-y-alterar.web.app). Ahí los headers de seguridad
 * los pone firebase.json; Vercel sigue usando la configuración normal.
 */
const exportEstatico = process.env.EXPORT_ESTATICO === "1";

const nextConfig: NextConfig = exportEstatico
  ? {
      output: "export",
      poweredByHeader: false,
      images: { unoptimized: true },
    }
  : {
      poweredByHeader: false,
      images: {
        formats: ["image/avif", "image/webp"],
      },
      async headers() {
        return [{ source: "/:path*", headers: securityHeaders }];
      },
    };

export default nextConfig;
