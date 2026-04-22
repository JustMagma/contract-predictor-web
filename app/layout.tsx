import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Egg Contract Predictor",
  description: "Community contract predictions for Egg, Inc."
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
