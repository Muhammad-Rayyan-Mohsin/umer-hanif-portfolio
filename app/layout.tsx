import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Umer Hanif - Senior Finance Associate | Sage Intacct Specialist | Ex-EY",
  description: "Senior Finance Associate at The Ijaz Group. Financial modeling, valuation, due diligence and Sage Intacct implementations. Ex-EY consultant based in Lahore.",
  openGraph: {
    title: "Umer Hanif - Senior Finance Associate",
    description: "Financial advisory, modeling, and Sage Intacct implementations. 6+ years across The Ijaz Group, ABL Asset Management and EY.",
    type: "website",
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
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
