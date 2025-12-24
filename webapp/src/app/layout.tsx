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
  title: "StorySpark · Free AI bedtime story maker",
  description:
    "StorySpark is a 100% free alternative to StoryHero. Craft unlimited kid-friendly adventures with custom heroes, tones, and morals—no paywalls, no sign-in.",
  metadataBase: new URL("https://agentic-7234baf6.vercel.app"),
  openGraph: {
    title: "StorySpark · Free AI bedtime story maker",
    description:
      "Turn your ideas into share-worthy bedtime stories with multiple chapters, narration notes, and illustration prompts.",
    url: "https://agentic-7234baf6.vercel.app",
    siteName: "StorySpark",
    images: [
      {
        url: "https://agentic-7234baf6.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "StorySpark hero artwork",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "StorySpark · Free AI bedtime story maker",
    description:
      "Craft unlimited custom bedtime stories where your child is the hero. Free, private, and built for families.",
    images: ["https://agentic-7234baf6.vercel.app/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
