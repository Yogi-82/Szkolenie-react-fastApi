import type { NasaPageContent } from "@/models/types";
import { ActionButton } from "@/views/components/ActionButton";
import { NasaExplorer } from "@/views/components/NasaExplorer";
import { PageShell } from "@/views/components/PageShell";
import { RouteBadgeBar } from "@/views/components/RouteBadgeBar";

interface NasaViewProps {
  readonly content: NasaPageContent;
}

export function NasaView({ content }: NasaViewProps) {
  return (
    <PageShell
      topBar={
        <RouteBadgeBar
          badgeLabel={content.badgeLabel}
          routeTag={content.routeTag}
        />
      }
      actions={<ActionButton action={content.backAction} />}
    >
      <div className="flex w-full flex-col items-center gap-10 text-center sm:items-start sm:text-left">
        <section className="flex flex-col gap-4">
          <h1 className="max-w-lg text-3xl font-semibold leading-10 tracking-tight text-slate-950 dark:text-slate-50">
            {content.heading}
          </h1>
          <p className="max-w-lg text-lg leading-8 text-slate-600 dark:text-slate-400">
            {content.description}
          </p>
        </section>

        <NasaExplorer content={content} />
      </div>
    </PageShell>
  );
}
