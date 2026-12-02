"use client";

import { type FormEvent, useEffect, useState } from "react";
import Image from "next/image";
import { NasaController } from "@/controllers/NasaController";
import type { NasaModalContent } from "@/models/NasaModalContent";
import type { NasaPageContent, NasaSearchResult } from "@/models/types";
import { NasaModal } from "@/views/components/NasaModal";

const EMPTY_RESULT: NasaSearchResult = {
  totalHits: 0,
  page: 1,
  hasPrev: false,
  hasNext: false,
  articles: [],
};

interface NasaExplorerProps {
  readonly content: NasaPageContent;
}

export function NasaExplorer({ content }: NasaExplorerProps) {
  const [queryInput, setQueryInput] = useState(content.defaultQuery);
  const [activeQuery, setActiveQuery] = useState(content.defaultQuery);
  const [result, setResult] = useState<NasaSearchResult>(EMPTY_RESULT);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [activeModal, setActiveModal] = useState<NasaModalContent | null>(null);

  useEffect(() => {
    let cancelled = false;
    NasaController.getInstance()
      .searchArticles(content.defaultQuery, 1)
      .then((data) => {
        if (!cancelled) {
          setResult(data);
          setHasError(data.articles.length === 0);
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setResult(EMPTY_RESULT);
          setHasError(true);
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [content.defaultQuery]);

  const executeSearch = async (targetQuery: string, targetPage: number) => {
    setIsLoading(true);
    setHasError(false);
    setActiveQuery(targetQuery);

    try {
      const data = await NasaController.getInstance().searchArticles(
        targetQuery,
        targetPage
      );
      setResult(data);
      setHasError(data.articles.length === 0);
    } catch {
      setResult(EMPTY_RESULT);
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await executeSearch(queryInput, 1);
  };

  const handleTagClick = async (tag: string) => {
    setQueryInput(tag);
    await executeSearch(tag, 1);
  };

  const controller = NasaController.getInstance();

  return (
    <div className="flex w-full flex-col gap-6 text-left">
      <form
        onSubmit={handleSubmit}
        className="flex w-full flex-col gap-3 sm:flex-row"
      >
        <input
          type="search"
          aria-label={content.searchInputLabel}
          placeholder={content.searchPlaceholder}
          value={queryInput}
          onChange={(event) => setQueryInput(event.target.value)}
          className="h-12 flex-1 rounded-full border border-slate-200 bg-slate-50/80 px-5 text-sm text-slate-950 outline-none transition-colors focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-50 dark:focus:border-indigo-400"
        />
        <button
          type="submit"
          className="flex h-12 items-center justify-center rounded-full bg-indigo-600 px-6 text-sm font-medium text-white shadow-sm shadow-indigo-500/25 transition-all hover:bg-indigo-500 active:scale-[0.98] dark:bg-indigo-500 dark:hover:bg-indigo-400"
        >
          {content.searchButtonLabel}
        </button>
      </form>

      {isLoading ? (
        <p className="font-mono text-xs text-indigo-600 dark:text-indigo-400">
          {content.loadingMessage}
        </p>
      ) : hasError ? (
        <p className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 text-sm text-slate-600 dark:border-slate-800/80 dark:bg-slate-900/60 dark:text-slate-400">
          {content.emptyErrorMessage}
        </p>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/70 px-4 py-2.5 font-mono text-xs text-slate-600 dark:border-slate-800/80 dark:bg-slate-900/60 dark:text-slate-400">
            <span>
              {content.totalHitsLabel}:{" "}
              <strong className="text-indigo-600 dark:text-indigo-400">
                {result.totalHits}
              </strong>
            </span>
            <span>
              {content.pageLabel} {result.page}
            </span>
          </div>

          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
            {result.articles.map((item) => (
              <article
                key={item.nasaId || item.imageUrl}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-solid border-slate-200/80 bg-slate-50/70 p-5 transition-all hover:-translate-y-0.5 hover:border-indigo-500/35 hover:shadow-sm hover:shadow-indigo-500/10 dark:border-slate-800/80 dark:bg-slate-900/60 dark:hover:border-indigo-400/35"
              >
                <div className="flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveModal(
                        controller.createPhotoModal(item, content.modalLabels)
                      )
                    }
                    className="group flex h-56 w-full items-center justify-center rounded-xl border border-slate-200/60 bg-slate-950 p-2 dark:border-slate-800"
                  >
                    <Image
                      unoptimized
                      src={item.imageUrl}
                      alt={item.title}
                      width={640}
                      height={480}
                      className="h-auto max-h-full w-auto max-w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>

                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span className="text-indigo-600/80 dark:text-indigo-400/90">
                      {item.dateCreated}
                    </span>
                    {item.center ? (
                      <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
                        {item.center}
                      </span>
                    ) : null}
                  </div>

                  <h2 className="text-base font-semibold tracking-tight text-slate-950 dark:text-slate-50">
                    {item.title}
                  </h2>

                  <p className="line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>

                  {item.keywords.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {item.keywords.slice(0, 4).map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => void handleTagClick(tag)}
                          className="rounded-full border border-indigo-500/20 bg-indigo-500/5 px-2.5 py-0.5 font-mono text-[11px] text-indigo-700 transition-colors hover:bg-indigo-500/15 dark:border-indigo-400/20 dark:bg-indigo-400/10 dark:text-indigo-300 dark:hover:bg-indigo-400/20"
                        >
                          #{tag}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveModal(
                        controller.createArticleModal(item, content.modalLabels)
                      )
                    }
                    className="rounded-full bg-indigo-600 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400"
                  >
                    {content.readArticleButtonLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveModal(
                        controller.createPhotoModal(item, content.modalLabels)
                      )
                    }
                    className="rounded-full border border-slate-200 px-4 py-2 text-xs font-medium text-slate-900 transition-colors hover:border-indigo-500/40 hover:bg-indigo-500/5 dark:border-slate-700 dark:text-slate-100 dark:hover:border-indigo-400/40"
                  >
                    {content.viewPhotoButtonLabel}
                  </button>
                </div>
              </article>
            ))}
          </div>

          {result.hasPrev || result.hasNext ? (
            <div className="flex items-center justify-between gap-4 pt-2">
              <button
                type="button"
                disabled={!result.hasPrev}
                onClick={() => void executeSearch(activeQuery, result.page - 1)}
                className="rounded-full border border-slate-200 px-4 py-2 text-xs font-medium text-slate-900 transition-colors hover:border-indigo-500/40 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-800 dark:text-slate-100"
              >
                {content.prevPageLabel}
              </button>
              <button
                type="button"
                disabled={!result.hasNext}
                onClick={() => void executeSearch(activeQuery, result.page + 1)}
                className="rounded-full border border-slate-200 px-4 py-2 text-xs font-medium text-slate-900 transition-colors hover:border-indigo-500/40 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-800 dark:text-slate-100"
              >
                {content.nextPageLabel}
              </button>
            </div>
          ) : null}
        </>
      )}

      {activeModal ? (
        <NasaModal
          modal={activeModal}
          closeLabel={content.modalLabels.closeLabel}
          manifestLinkLabel={content.modalLabels.manifestLinkLabel}
          onClose={() => setActiveModal(null)}
        />
      ) : null}
    </div>
  );
}
