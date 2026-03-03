import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "APS — Security Dashboard",
  description:
    "Expert level Cybersecurity in hours not weeks. B2B SaaS Security Platform.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}