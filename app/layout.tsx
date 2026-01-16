import type { Metadata } from "next";
import { Poppins, Playfair_Display } from "next/font/google";
import "./globals.css";

const body = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const head = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-head",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PowerHouse Gym",
  description: "Modern one-page gym website",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${body.variable} ${head.variable}`}>{children}</body>
    </html>
  );
}
