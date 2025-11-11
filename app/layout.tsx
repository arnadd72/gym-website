// File: app/layout.tsx

import type { Metadata } from "next";
import { Oswald, Roboto } from 'next/font/google'; // Import font
import "./globals.css"; // Impor CSS global

// Setup Font Kustom
const oswald = Oswald({
  subsets: ['latin'],
  weight: ['500', '700'], // Berat font untuk judul
  variable: '--font-oswald',
});

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '700'], // Berat font untuk teks body
  variable: '--font-roboto',
});

export const metadata: Metadata = {
  title: "KN Fitness",
  description: "Find Your Fire at KN Fitness",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* Terapkan variabel font ke tag <body>
        dan juga font-roboto sebagai default
      */}
      <body className={`${roboto.variable} ${oswald.variable} font-roboto bg-white text-gray-900`}>
        {children}
      </body>
    </html>
  );
}