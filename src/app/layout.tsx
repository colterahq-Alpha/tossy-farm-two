import type { Metadata, Viewport } from "next";
import { Fraunces, Montserrat, Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "react-hot-toast";

import { cn } from "@/lib/utils";
import { ReactQueryProvider } from "@/providers/react-query-provider";

import "./globals.css";

// Editorial serif for headlines and statements
const editorial = Fraunces({
  variable: "--font-editorial",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const body = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

// Only for the TOSSY FARMS wordmark, to match the logo
const wordmark = Montserrat({
  variable: "--font-wordmark",
  subsets: ["latin"],
  weight: ["700", "800"],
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
    <html lang="en" className={cn(editorial.variable, body.variable, wordmark.variable)}>
      <body className="min-h-dvh antialiased">
        <ReactQueryProvider>
          <Toaster position="top-center" toastOptions={{ duration: 3000 }} />
          {children}
        </ReactQueryProvider>
      </body>
    </html>
  );
}
