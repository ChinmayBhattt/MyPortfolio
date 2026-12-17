import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chinmay Bhatt — Developer Community, AI & Web Builder",
  description:
    "Portfolio of Chinmay Bhatt — B.Tech AI & Data Science student with 1.5 years of practical experience in developer community building, hackathon management, technical event operations, AI agents, and Next.js web development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;450;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
