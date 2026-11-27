import Link from "next/link";
import type { LayoutContent } from "@/models/types";

interface HeaderViewProps {
  readonly layout: LayoutContent;
}

export function HeaderView({ layout }: HeaderViewProps) {
  return (
    <>
      <div className="h-0.5 w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400" />
      <header className="flex w-full justify-center font-sans">
        <nav
          aria-label={layout.navigationLabel}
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
            <span>{layout.brandName}</span>
          </Link>
          <div className="flex items-center gap-6 sm:gap-8">
            {layout.navigationLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>
    </>
  );
}
