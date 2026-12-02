interface RouteBadgeBarProps {
  readonly badgeLabel: string;
  readonly routeTag: string;
}

export function RouteBadgeBar({ badgeLabel, routeTag }: RouteBadgeBarProps) {
  return (
    <>
      <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 font-mono text-xs font-medium text-indigo-700 dark:border-indigo-400/20 dark:bg-indigo-400/15 dark:text-indigo-300">
        <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400" />
        {badgeLabel}
      </span>
      <code className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
        {routeTag}
      </code>
    </>
  );
}
