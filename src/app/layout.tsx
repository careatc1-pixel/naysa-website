import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar"; 
import Footer from "./components/Footer"; 
// Clean integration of the dynamic notification container
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: "Naysa Excursion & Hospitality",
  description: "One-stop solution for all your hospitality and travel management needs.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-lightBg text-brandSlate antialiased">
        {/* Toast Container added with top-center alignment for premium look */}
        <Toaster position="top-center" reverseOrder={false} />
        
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}