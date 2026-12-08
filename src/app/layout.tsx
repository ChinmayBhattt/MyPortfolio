import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chinmay Bhatt — Agentic AI Engineer & Product Builder",
  description:
    "Portfolio of Chinmay Bhatt — Agentic AI Engineer, Product Manager, and Co-Founder of Hacker's Unity. Building autonomous AI systems, developer platforms, and production client products.",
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
