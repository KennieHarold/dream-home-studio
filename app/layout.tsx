import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dream Home Studio — Your home, imagined",
  description:
    "A cozy quiz that turns your answers into a custom AI-rendered dream home. Instant results, downloadable, shareable.",
  openGraph: {
    title: "Dream Home Studio",
    description:
      "Answer a few cozy questions. Get your dream home, rendered instantly.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,500&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="relative min-h-screen bg-canvas text-ink">
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
