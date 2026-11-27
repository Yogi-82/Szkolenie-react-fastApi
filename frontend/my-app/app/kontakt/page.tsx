import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Skontaktuj się z naszym studiem gier mobilnych w sprawie współpracy lub wsparcia dla graczy.",
};

const contactDetails = [
  {
    label: "Wsparcie dla graczy",
    value: "support@pixelplaystudio.pl",
    href: "mailto:support@pixelplaystudio.pl",
  },
  {
    label: "Współpraca i prasa",
    value: "kontakt@pixelplaystudio.pl",
    href: "mailto:kontakt@pixelplaystudio.pl",
  },
  {
    label: "Studio",
    value: "ul. Mokotowska 49, 00-542 Warszawa",
  },
  {
    label: "Godziny pracy",
    value: "Poniedziałek – Piątek, 9:00 – 17:00",
  },
];

export default function ContactPage() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between gap-12 py-20 px-8 bg-white/95 dark:bg-slate-950/95 sm:items-start sm:py-28 sm:px-16 border-x border-indigo-500/10 dark:border-indigo-400/10">
        <div className="flex w-full items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 font-mono text-xs font-medium text-indigo-700 dark:border-indigo-400/20 dark:bg-indigo-400/15 dark:text-indigo-300">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400" />
            Wsparcie & Kontakt
          </span>
          <code className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
            /kontakt
          </code>
        </div>

        <div className="flex w-full flex-col items-center gap-10 text-center sm:items-start sm:text-left">
          <section className="flex flex-col gap-4">
            <h1 className="max-w-md text-3xl font-semibold leading-10 tracking-tight text-slate-950 dark:text-slate-50">
              Skontaktuj się z naszym studiem.
            </h1>
            <p className="max-w-lg text-lg leading-8 text-slate-600 dark:text-slate-400">
              Masz pomysł na współpracę, pytanie o nasze tytuły lub potrzebujesz
              pomocy w grze? Zajrzyj do sekcji{" "}
              <Link
                href="/o-nas"
                className="font-medium text-indigo-600 transition-colors hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
              >
                O nas
              </Link>{" "}
              albo skorzystaj z poniższych danych kontaktowych.
            </p>
          </section>

          <section
            aria-label="Dane kontaktowe"
            className="grid w-full grid-cols-1 gap-4 text-left sm:grid-cols-2"
          >
            {contactDetails.map((item) => (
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

        <div className="flex w-full flex-col gap-4 text-base font-medium sm:w-auto sm:flex-row">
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
