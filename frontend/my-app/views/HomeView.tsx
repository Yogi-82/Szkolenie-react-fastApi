import Image from "next/image";
import type { HomePageContent } from "@/models/types";
import { ActionButton } from "@/views/components/ActionButton";
import { PageShell } from "@/views/components/PageShell";

interface HomeViewProps {
  readonly content: HomePageContent;
}

export function HomeView({ content }: HomeViewProps) {
  return (
    <PageShell
      topBar={
        <Image
          className="dark:invert h-5 w-[100px]"
          src={content.logoSrc}
          alt={content.logoAlt}
          width={100}
          height={20}
          priority
        />
      }
      actions={
        <>
          <ActionButton action={content.primaryAction} />
          <ActionButton action={content.secondaryAction} />
        </>
      }
    >
      <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
        <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-slate-950 dark:text-slate-50">
          {content.headingPrefix}{" "}
          <code className="rounded-md border border-indigo-500/20 bg-indigo-500/10 px-1.5 py-0.5 font-mono text-[0.9em] text-indigo-700 dark:bg-indigo-400/15 dark:text-indigo-300">
            {content.highlightedFile}
          </code>
          .
        </h1>
        <p className="max-w-md text-lg leading-8 text-slate-600 dark:text-slate-400">
          {content.descriptionStart}{" "}
          <a
            href={content.templatesLink.href}
            className="font-medium text-indigo-600 transition-colors hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            {content.templatesLink.label}
          </a>{" "}
          {content.descriptionMiddle}{" "}
          <a
            href={content.learnLink.href}
            className="font-medium text-indigo-600 transition-colors hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            {content.learnLink.label}
          </a>
          .
        </p>
      </div>
    </PageShell>
  );
}
