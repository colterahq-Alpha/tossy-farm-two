import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Toaster } from "react-hot-toast";

import { cn } from "@/lib/utils";
import { ReactQueryProvider } from "@/providers/react-query-provider";

import "./globals.css";

// Fonts are stored in app/fonts (latin subsets from Google Fonts), so dev and builds work without reaching Google

// Archivo, for headlines: the width axis lets us set it slightly wide, like the logo lettering
const heading = localFont({
  src: "./fonts/archivo.woff2",
  variable: "--font-heading",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

// Figtree
const body = localFont({
  src: "./fonts/figtree.woff2",
  variable: "--font-body",
  weight: "300 900",
});

// Montserrat, only for the TOSSY FARMS wordmark, to match the logo
const wordmark = localFont({
  src: "./fonts/montserrat.woff2",
  variable: "--font-wordmark",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: {
    default: "Tossy Farms | Rooted in Nature. Growing for Tomorrow.",
    template: "%s | Tossy Farms",
  },
  description:
    "Tossy Farms is a diversified, integrated agribusiness: piggery, poultry, fish, goats, grasscutters, snails, crops, vegetables and organic manure, plus agricultural training and partnerships.",
};

// themeColor lives in `viewport` (deprecated in `metadata`)
export const viewport: Viewport = {
  themeColor: "#086b4f",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-scroll-behavior: lets Next switch off smooth scrolling while it jumps to the top of a new page
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={cn(heading.variable, body.variable, wordmark.variable)}
    >
      <body className="min-h-dvh antialiased">
        <ReactQueryProvider>
          <Toaster position="top-center" toastOptions={{ duration: 3000 }} />
          {children}
        </ReactQueryProvider>
      </body>
    </html>
  );
}
// okay
