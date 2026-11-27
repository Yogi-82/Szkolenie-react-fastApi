import type { ReactNode } from "react";

interface PageShellProps {
  readonly topBar: ReactNode;
  readonly children: ReactNode;
  readonly actions: ReactNode;
}

export function PageShell({ topBar, children, actions }: PageShellProps) {
  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between gap-12 py-20 px-8 bg-white/95 dark:bg-slate-950/95 sm:items-start sm:py-28 sm:px-16 border-x border-indigo-500/10 dark:border-indigo-400/10">
        <div className="flex w-full items-center justify-between">{topBar}</div>
        {children}
        <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
          {actions}
        </div>
      </main>
    </div>
  );
}
