import type { Metadata } from "next";
import "./globals.css";
import NavShell from "../components/NavShell";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "A FOR ART — Contemporary Art & Creative Expression",
  description:
    "A contemporary art space and curatorial sanctuary for contemporary art, bespoke spatial commissions, and fine art acquisition. Prabakaran Swaminathan, Sutharth SPrabakaran, Suweesh SPrabakaran.",
  keywords: [
    "A FOR ART",
    "Prabakaran Swaminathan",
    "Sutharth SPrabakaran",
    "Suweesh SPrabakaran",
    "Contemporary Art",
    "Belgian Linen",
    "Murals",
    "Curatorial Platform",
    "Spatial Commissions",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400..700;1,400..700&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@300;400;500;600&family=Space+Grotesk:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-surface text-on-surface antialiased selection:bg-on-surface selection:text-surface font-body min-h-screen flex flex-col">
        <NavShell />
        <div className="relative z-10 flex flex-col flex-grow">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
