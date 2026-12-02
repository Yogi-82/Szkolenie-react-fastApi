import type { AboutPageContent } from "@/models/types";
import { ActionButton } from "@/views/components/ActionButton";
import { PageShell } from "@/views/components/PageShell";
import { RouteBadgeBar } from "@/views/components/RouteBadgeBar";

interface AboutViewProps {
  readonly content: AboutPageContent;
}

export function AboutView({ content }: AboutViewProps) {
  return (
    <PageShell
      topBar={
        <RouteBadgeBar
          badgeLabel={content.badgeLabel}
          routeTag={content.routeTag}
        />
      }
      actions={
        <>
          {content.actions.map((action) => (
            <ActionButton key={action.href} action={action} />
          ))}
        </>
      }
    >
      <div className="flex w-full flex-col items-center gap-10 text-center sm:items-start sm:text-left">
        <section className="flex flex-col gap-4">
          <h1 className="max-w-lg text-3xl font-semibold leading-10 tracking-tight text-slate-950 dark:text-slate-50">
            {content.heading}
          </h1>
          <p className="max-w-lg text-lg leading-8 text-slate-600 dark:text-slate-400">
            {content.descriptionStart}{" "}
            <span className="font-medium text-indigo-600 dark:text-indigo-400">
              {content.firstPlatform}
            </span>{" "}
            {content.descriptionConnector}{" "}
            <span className="font-medium text-indigo-600 dark:text-indigo-400">
              {content.secondPlatform}
            </span>
            {content.descriptionEnd}
          </p>
        </section>

        <section
          aria-label={content.statsAriaLabel}
          className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {content.stats.map((item) => (
            <div
              key={item.label}
              className="flex flex-col gap-1 rounded-2xl border border-solid border-slate-200/80 bg-slate-50/70 p-5 text-left transition-all hover:-translate-y-0.5 hover:border-indigo-500/35 hover:shadow-sm hover:shadow-indigo-500/10 dark:border-slate-800/80 dark:bg-slate-900/60 dark:hover:border-indigo-400/35"
            >
              <span className="text-2xl font-semibold tracking-tight text-indigo-600 dark:text-indigo-400">
                {item.value}
              </span>
              <span className="text-sm text-slate-600 dark:text-slate-400">
                {item.label}
              </span>
            </div>
          ))}
        </section>
      </div>
    </PageShell>
  );
}
