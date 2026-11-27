import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "O nas",
  description: "Niezależne studio tworzące gry mobilne na iOS i Androida.",
};

const stats = [
  { label: "Pobrań naszych gier", value: "2,5 mln+" },
  { label: "Wydanych tytułów", value: "6" },
  { label: "Średnia ocena graczy", value: "4,8 ★" },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between gap-12 py-20 px-8 bg-white/95 dark:bg-slate-950/95 sm:items-start sm:py-28 sm:px-16 border-x border-indigo-500/10 dark:border-indigo-400/10">
        <div className="flex w-full items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 font-mono text-xs font-medium text-indigo-700 dark:border-indigo-400/20 dark:bg-indigo-400/15 dark:text-indigo-300">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400" />
            Indie Mobile Studio
          </span>
          <code className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
            /o-nas
          </code>
        </div>

        <div className="flex w-full flex-col items-center gap-10 text-center sm:items-start sm:text-left">
          <section className="flex flex-col gap-4">
            <h1 className="max-w-lg text-3xl font-semibold leading-10 tracking-tight text-slate-950 dark:text-slate-50">
              Tworzymy gry mobilne, do których chce się wracać.
            </h1>
            <p className="max-w-lg text-lg leading-8 text-slate-600 dark:text-slate-400">
              Jesteśmy niezależnym studiem gamedev, które projektuje gry
              logiczne i zręcznościowe na{" "}
              <span className="font-medium text-indigo-600 dark:text-indigo-400">
                iOS
              </span>{" "}
              oraz{" "}
              <span className="font-medium text-indigo-600 dark:text-indigo-400">
                Androida
              </span>
              . Stawiamy na dopracowaną rozgrywkę, krótkie sesje idealne w
              podróży i brak nachalnych reklam.
            </p>
          </section>

          <section
            aria-label="Nasze liczby"
            className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3"
          >
            {stats.map((item) => (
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

        <div className="flex w-full flex-col gap-4 text-base font-medium sm:w-auto sm:flex-row">
          <Link
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-indigo-600 px-5 text-white shadow-sm shadow-indigo-500/25 transition-all hover:bg-indigo-500 active:scale-[0.98] dark:bg-indigo-500 dark:hover:bg-indigo-400 whitespace-nowrap sm:w-auto sm:min-w-[158px]"
            href="/kontakt"
          >
            Skontaktuj się
          </Link>
          <Link
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-slate-200 px-5 text-slate-900 transition-all hover:border-indigo-500/40 hover:bg-indigo-500/5 active:scale-[0.98] dark:border-slate-800 dark:text-slate-100 dark:hover:border-indigo-400/40 dark:hover:bg-indigo-400/10 whitespace-nowrap sm:w-auto sm:min-w-[158px]"
            href="/"
          >
            Strona główna
          </Link>
        </div>
      </main>
    </div>
  );
}
