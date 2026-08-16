import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeScript } from "@/components/theme-script";
import "../globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Wonjin Park | Cloud Engineer",
  description: "Cloud Engineer building toward Forward Deployed Engineering.",
};

export default function RedirectRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body className={`${sans.variable} ${mono.variable}`}>
        <ThemeScript />
        {children}
      </body>
    </html>
  );
}
