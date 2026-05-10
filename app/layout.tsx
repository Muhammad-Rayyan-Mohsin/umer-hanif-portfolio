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
  title: "Muhammad Umer Hanif - Bookkeeping & Accounting Professional | Remote for US & Canadian Businesses",
  description: "7+ years of bookkeeping, payroll, and financial reporting for US, Canadian, UK and AU businesses. QuickBooks, Xero, Sage Intacct certified. Available remotely with EST & PST overlap.",
  openGraph: {
    title: "Muhammad Umer Hanif - Bookkeeping & Accounting Professional",
    description: "Remote bookkeeping, payroll, and month-end close. 7+ years across The Ijaz Group, ABL Asset Management and EY. QuickBooks, Xero, Sage Intacct.",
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
