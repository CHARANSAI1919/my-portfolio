import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Background from "@/components/Background";
import CustomCursor from "@/components/CustomCursor";
import LoadingScreen from "@/components/LoadingScreen";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "N. Charan Sai | AI Engineer Portfolio",
  description: "Personal portfolio of N. Charan Sai - AI Engineer & Computer Science Student specializing in Machine Learning, RAG, and Agentic AI.",
  keywords: ["AI Engineer", "Computer Science", "Machine Learning", "RAG", "Agentic AI", "Deep Learning", "SRM IST"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${outfit.variable} antialiased`}>
        <LoadingScreen />
        <CustomCursor />
        <Background />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
