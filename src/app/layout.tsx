import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Gramin Swasthya — PHC Field & Triage System",
  description: "Offline-first rural health triage and ASHA worker coordination application.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#F7F6F2] text-[#1C1E1C] antialiased`}>
        {children}
      </body>
    </html>
  );
}
