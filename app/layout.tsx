import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import { TanstackProvider } from "@/components/tanstack-provider";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Skycast: weather  on demand",
  description: "created by Ankit Kharel",
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <>
      <html lang="en" suppressHydrationWarning>
        <head />
        <body>
          <TanstackProvider>
            <ThemeProvider
              attribute="class"
              defaultTheme="system"
              enableSystem
              disableTransitionOnChange
            >
              <Header />
              <main className="min-h-screen container mx-auto px-4 py-8">
                {children}
              </main>
              <Footer />
              <div className="bg-gradient-to-br from-background to-muted"></div>
            </ThemeProvider>
            <ReactQueryDevtools initialIsOpen={false} />
          </TanstackProvider>
        </body>
      </html>
    </>
  );
}
