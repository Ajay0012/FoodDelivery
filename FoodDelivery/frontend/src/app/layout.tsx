'use client';

import { useEffect } from "react";
import type { Metadata } from "next";
import { Inter, Roboto, Poppins } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { LoadingProvider, useLoading } from "@/context/LoadingContext";
import Navbar from "@/components/Navbar";
import LoadingSpinner from "@/components/LoadingSpinner";
import { setLoadingCallbacks } from "@/lib/api";

const roboto = Roboto({ subsets: ["latin"], weight: ['400', '700'], variable: '--font-roboto' });
const poppins = Poppins({ subsets: ["latin"], weight: ['400', '700', '600'], variable: '--font-poppins' });

function AppContent({ children }: { children: React.ReactNode }) {
  const { startLoading, stopLoading } = useLoading();

  useEffect(() => {
    setLoadingCallbacks(startLoading, stopLoading);
  }, [startLoading, stopLoading]);

  return (
    <>
      <Navbar />
      {children}
      <LoadingSpinner />
    </>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${roboto.variable} ${poppins.variable}`}>
      <body className="font-sans">
        <CartProvider>
          <LoadingProvider>
            <AppContent>{children}</AppContent>
          </LoadingProvider>
        </CartProvider>
      </body>
    </html>
  );
}

