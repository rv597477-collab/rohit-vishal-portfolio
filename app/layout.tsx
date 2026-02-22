import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import CustomCursor from "@/components/CustomCursor";
import BackgroundOrbs from "@/components/BackgroundOrbs";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Rohit Vishal | Digital Systems. Engineered at Scale.",
  description: "Elite Web Architect | Automation Developer | Digital Systems Engineer. Building production-grade digital infrastructure from scratch.",
  keywords: ["Rohit Vishal", "Web Architect", "Digital Systems Engineer", "Full Stack Developer"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <CustomCursor />
        <BackgroundOrbs />
        <Navbar />
        <main className="relative z-10">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
