import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RIFFSTORE | Tienda de Instrumentos Musicales",
  description: "Catálogo interactivo de instrumentos musicales y accesorios.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
