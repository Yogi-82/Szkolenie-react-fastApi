import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "PixelPlay Studio",
    template: "%s | PixelPlay Studio",
  },
  description: "Niezależne studio tworzące gry mobilne na iOS i Androida.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-pixel-grid">
        <div className="h-0.5 w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400" />
        <header className="flex w-full justify-center font-sans">
          <nav
            aria-label="Główna nawigacja"
            className="flex h-16 w-full max-w-3xl items-center justify-between border-b border-indigo-500/15 bg-white/90 px-8 text-sm font-medium text-slate-600 backdrop-blur-sm sm:px-16 dark:border-indigo-400/15 dark:bg-slate-950/90 dark:text-slate-400"
          >
            <Link
              href="/"
              className="flex items-center gap-2.5 font-semibold tracking-tight text-slate-950 transition-opacity hover:opacity-80 dark:text-slate-50"
            >
              <span
                aria-hidden="true"
                className="grid grid-cols-2 gap-0.5 rounded-md bg-indigo-600 p-1.5 shadow-sm shadow-indigo-500/30 dark:bg-indigo-500"
              >
                <span className="h-1.5 w-1.5 rounded-[1px] bg-white" />
                <span className="h-1.5 w-1.5 rounded-[1px] bg-cyan-200" />
                <span className="h-1.5 w-1.5 rounded-[1px] bg-indigo-200" />
                <span className="h-1.5 w-1.5 rounded-[1px] bg-white" />
              </span>
              <span>PixelPlay</span>
            </Link>
            <div className="flex items-center gap-6 sm:gap-8">
              <Link
                href="/"
                className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                Start
              </Link>
              <Link
                href="/o-nas"
                className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                O nas
              </Link>
              <Link
                href="/kontakt"
                className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                Kontakt
              </Link>
            </div>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
