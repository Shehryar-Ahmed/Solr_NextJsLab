import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Solr Research Search",
  description: "Next.js search interface powered by Apache Solr"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
