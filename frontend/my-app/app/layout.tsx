import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { PageController } from "@/controllers/PageController";
import { HeaderView } from "@/views/components/HeaderView";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = PageController.getInstance().getRootMetadata();

export default function RootLayout({ children }: LayoutProps<"/">) {
  const layout = PageController.getInstance().getLayoutViewModel();

  return (
    <html
      lang="pl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-pixel-grid">
        <HeaderView layout={layout} />
        {children}
      </body>
    </html>
  );
}
