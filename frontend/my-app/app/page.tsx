import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-24 px-8 bg-white/95 dark:bg-slate-950/95 sm:items-start sm:py-32 sm:px-16 border-x border-indigo-500/10 dark:border-indigo-400/10">
        <Image
          className="dark:invert h-5 w-[100px]"
          src="/next.svg"
          alt="Logo Next.js"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-slate-950 dark:text-slate-50">
            Aby zacząć, edytuj plik{" "}
            <code className="rounded-md border border-indigo-500/20 bg-indigo-500/10 px-1.5 py-0.5 font-mono text-[0.9em] text-indigo-700 dark:bg-indigo-400/15 dark:text-indigo-300">
              page.tsx
            </code>
            .
          </h1>
          <p className="max-w-md text-lg leading-8 text-slate-600 dark:text-slate-400">
            Szukasz punktu wyjścia lub dalszych instrukcji? Zajrzyj do sekcji{" "}
            <a
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-indigo-600 transition-colors hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
            >
              Szablony
            </a>{" "}
            lub odwiedź{" "}
            <a
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-indigo-600 transition-colors hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
            >
              Centrum nauki
            </a>
            .
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-indigo-600 px-5 text-white shadow-sm shadow-indigo-500/25 transition-all hover:bg-indigo-500 active:scale-[0.98] dark:bg-indigo-500 dark:hover:bg-indigo-400 whitespace-nowrap md:w-auto md:min-w-[158px]"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="h-[14px] w-4"
              src="/vercel.svg"
              alt="Logo Vercel"
              width={16}
              height={14}
            />
            Wdróż teraz
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-slate-200 px-5 text-slate-900 transition-all hover:border-indigo-500/40 hover:bg-indigo-500/5 active:scale-[0.98] dark:border-slate-800 dark:text-slate-100 dark:hover:border-indigo-400/40 dark:hover:bg-indigo-400/10 whitespace-nowrap md:w-auto md:min-w-[158px]"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Dokumentacja
          </a>
        </div>
      </main>
    </div>
  );
}
