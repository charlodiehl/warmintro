import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WarmIntro — LinkedIn Warm Introductions",
  description: "Mapea tu red, encontrá el camino más corto y llegá a cualquier persona con una warm intro.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
