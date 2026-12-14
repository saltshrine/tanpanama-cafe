// src/app/layout.tsx
import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "TanPanama — Cafe & Eatery Sukorejo",
  description:
    "Ruang singgah nyaman di Sukorejo untuk menikmati seduhan kopi pilihan, minuman segar, dan sajian pendamping.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={jakarta.variable}>
      <body className="font-sans antialiased bg-cream text-espresso">
        {children}
      </body>
    </html>
  );
}