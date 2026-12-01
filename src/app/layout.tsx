import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { IntroScreen } from "@/components/intro-screen";
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], display: "swap" });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], display: "swap" });
export const metadata: Metadata = { title: { default: "Grubs & Giggles | Food made for good moments", template: "%s | Grubs & Giggles" }, description: "A fresh home for Grubs & Giggles. Explore the food experience and discover catering for the moments worth gathering for.", metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://grubs-and-giggles.vercel.app"), openGraph: { title: "Grubs & Giggles", description: "Good food. Great moments. Always worth sharing.", type: "website" } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body className={`${dmSans.variable} ${playfair.variable}`}><IntroScreen />{children}</body></html>; }
