import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "VirtuSync – Your Personal Virtual Assistant Agency",
  description:
    "VirtuSync provides professional virtual assistant services 24/7. Administrative support, technical help, data research and more. Hire your VA today!",
  keywords: "virtual assistant, VA agency, administrative support, VirtuSync",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
