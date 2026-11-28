import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Shell } from "@/components/layout/Shell";
import { SplashScreen } from "@/components/ui/splash-screen";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.dennisme.xyz"),
  title: "Dennis Nyaaba — AI Engineer & Full-Stack Developer",
  description:
    "Dennis Nyaaba is an AI engineer and full-stack developer in Ghana, building CampusStay (live student platform), Amount (money transfers), CA (offline e-receipts), VocalBridge (on-device speech), and Agent-guard (AI safety).",
  keywords: [
    "Dennis Nyaaba",
    "BuiltByDennis",
    "AI Engineer",
    "Full-Stack Developer",
    "Ghana",
    "CampusStay",
    "Amount",
    "Flutter",
    "Next.js",
    "AI Safety",
  ],
  authors: [{ name: "Dennis Nyaaba", url: "https://github.com/BuiltByDennis" }],
  openGraph: {
    title: "Dennis Nyaaba — AI Engineer & Full-Stack Developer",
    description:
      "Building CampusStay, Amount, CA, VocalBridge, and Agent-guard — live products from Ghana: student platforms, fintech, offline-first mobile, accessible speech, and AI safety.",
    url: "https://www.dennisme.xyz",
    siteName: "Dennis Nyaaba",
    locale: "en_GH",
    type: "website",
    images: [{ url: "/profile.jpg", width: 1200, height: 630, alt: "Dennis Nyaaba" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dennis Nyaaba — AI Engineer & Full-Stack Developer",
    description:
      "Building CampusStay, Amount, CA, VocalBridge, and Agent-guard — live products from Ghana.",
    creator: "@_Dennyspark",
    images: ["/profile.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${inter.variable} antialiased`}>
      <body className="bg-background text-foreground min-h-screen flex flex-col selection:bg-primary/30 selection:text-white">
        <SplashScreen />
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
