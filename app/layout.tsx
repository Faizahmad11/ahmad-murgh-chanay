
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Elite Restaurant | Gourmet Experience",
  description: "Experience the finest culinary arts with our interactive 3D platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen bg-black text-white font-[family-name:var(--font-geist-sans)] overflow-x-hidden">
        {/* The main wrapper ensures the layout flows correctly */}
        <main className="relative w-full h-full">
          {children}
        </main>
      </body>
    </html>
  );
}