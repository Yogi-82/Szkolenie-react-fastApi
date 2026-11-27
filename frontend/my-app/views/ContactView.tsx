import Link from "next/link";
import type { ContactPageContent } from "@/models/types";
import { ActionButton } from "@/views/components/ActionButton";
import { PageShell } from "@/views/components/PageShell";

interface ContactViewProps {
  readonly content: ContactPageContent;
}

export function ContactView({ content }: ContactViewProps) {
  return (
    <PageShell
      topBar={
        <>
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 font-mono text-xs font-medium text-indigo-700 dark:border-indigo-400/20 dark:bg-indigo-400/15 dark:text-indigo-300">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400" />
            {content.badgeLabel}
          </span>
          <code className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
            {content.routeTag}
          </code>
        </>
      }
      actions={<ActionButton action={content.backAction} />}
    >
      <div className="flex w-full flex-col items-center gap-10 text-center sm:items-start sm:text-left">
        <section className="flex flex-col gap-4">
          <h1 className="max-w-md text-3xl font-semibold leading-10 tracking-tight text-slate-950 dark:text-slate-50">
            {content.heading}
          </h1>
          <p className="max-w-lg text-lg leading-8 text-slate-600 dark:text-slate-400">
            {content.descriptionStart}{" "}
            <Link
              href={content.aboutLinkHref}
              className="font-medium text-indigo-600 transition-colors hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
            >
              {content.aboutLinkLabel}
            </Link>{" "}
            {content.descriptionEnd}
          </p>
        </section>

        <section
          aria-label={content.detailsAriaLabel}
          className="grid w-full grid-cols-1 gap-4 text-left sm:grid-cols-2"
        >
          {content.details.map((item) => (
            <div
              key={item.label}
              className="flex flex-col gap-1 rounded-2xl border border-solid border-slate-200/80 bg-slate-50/70 p-5 transition-all hover:-translate-y-0.5 hover:border-indigo-500/35 hover:shadow-sm hover:shadow-indigo-500/10 dark:border-slate-800/80 dark:bg-slate-900/60 dark:hover:border-indigo-400/35"
            >
              <span className="font-mono text-xs text-indigo-600/80 dark:text-indigo-400/90">
                {item.label}
              </span>
              {item.href ? (
                <a
                  href={item.href}
                  className="text-sm font-medium text-slate-950 transition-colors hover:text-indigo-600 dark:text-slate-50 dark:hover:text-indigo-400"
                >
                  {item.value}
                </a>
              ) : (
                <span className="text-sm font-medium text-slate-950 dark:text-slate-50">
                  {item.value}
                </span>
              )}
            </div>
          ))}
        </section>
      </div>
    </PageShell>
  );
}
