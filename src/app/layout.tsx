import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mauro Renzetti | Atmospheric Landscape & Lifestyle Photography — Edinburgh",
  description:
    "Edinburgh photographer with 30K+ followers, cinema-influenced visual storytelling, featured in Edinburgh Life Magazine with licensing via Stills.com.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,500;1,400&family=Inter:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#C48F47] selection:text-[#0D1112]">{children}</body>
    </html>
  );
}
