import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Emil M. Betana | Software Developer & Automation Specialist",
  description:
    "Personal portfolio of Emil M. Betana — Software Developer, Automation Specialist, and IT Systems Engineer based in Valenzuela City.",
  keywords: ["Software Developer", "Automation", "Python", "VB.NET", "SQL", "IT Support", "Portfolio"],
  openGraph: {
    title: "Emil M. Betana | Software Developer",
    description: "Portfolio of Emil M. Betana — Software Developer & Automation Specialist",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
