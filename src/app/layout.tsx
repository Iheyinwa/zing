import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "@/style/globals.css";
import { SuperBubble } from "@/style/fonts";

const geistMono = Geist_Mono({
  display: "swap",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zing‼️",
  description:
    "Smart fun for curious kids. Learn, play, and grow with our interactive modules.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${SuperBubble.variable} ${geistMono.className} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
