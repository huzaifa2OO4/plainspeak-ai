import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PlainSpeak AI",
  description:
    "Paste complex jargon below to translate it into plain 6th-grade English.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
