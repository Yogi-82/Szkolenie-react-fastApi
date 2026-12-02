"use client";

import { useEffect } from "react";
import Image from "next/image";
import type { NasaModalContent } from "@/models/NasaModalContent";

interface NasaModalProps {
  readonly modal: NasaModalContent;
  readonly closeLabel: string;
  readonly manifestLinkLabel: string;
  readonly onClose: () => void;
}

export function NasaModal({
  modal,
  closeLabel,
  manifestLinkLabel,
  onClose,
}: NasaModalProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const badgeLabel = modal.getBadgeLabel();
  const nasaId = modal.getNasaId();
  const title = modal.getTitle();
  const dateCreated = modal.getDateCreated();
  const bodyText = modal.getBodyText();
  const imageUrl = modal.getImageUrl();
  const metadataItems = modal.getMetadataItems();
  const keywords = modal.getKeywords();
  const manifestUrl = modal.getAssetManifestUrl();

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-3xl flex-col gap-5 overflow-y-auto rounded-2xl border border-indigo-500/25 bg-white p-6 text-left shadow-xl dark:border-indigo-400/25 dark:bg-slate-950 sm:p-8"
      >
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 font-mono text-xs font-medium text-indigo-700 dark:border-indigo-400/20 dark:bg-indigo-400/15 dark:text-indigo-300">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400" />
              {badgeLabel}
            </span>
            {dateCreated ? (
              <code className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                {dateCreated}
              </code>
            ) : null}
            {nasaId ? (
              <code className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-xs text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-indigo-400">
                {nasaId}
              </code>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-slate-200 px-4 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-indigo-500/40 hover:bg-indigo-500/10 dark:border-slate-800 dark:text-slate-200 dark:hover:border-indigo-400/40"
          >
            {closeLabel}
          </button>
        </div>

        <h2 className="shrink-0 text-2xl font-semibold tracking-tight text-slate-950 dark:text-slate-50">
          {title}
        </h2>

        {imageUrl ? (
          <div className="flex shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-950 p-2 dark:border-slate-800">
            <Image
              unoptimized
              src={imageUrl}
              alt={title}
              width={1200}
              height={900}
              className="h-auto max-h-[65vh] w-auto max-w-full rounded-lg object-contain"
            />
          </div>
        ) : null}

        {metadataItems.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {metadataItems.map((entry) => (
              <div
                key={entry.label}
                className="flex flex-col gap-0.5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-800/80 dark:bg-slate-900/60"
              >
                <span className="font-mono text-[11px] text-indigo-600/80 dark:text-indigo-400/90">
                  {entry.label}
                </span>
                <span className="text-xs font-medium text-slate-900 dark:text-slate-100">
                  {entry.value}
                </span>
              </div>
            ))}
          </div>
        ) : null}

        <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">
          {bodyText}
        </p>

        {keywords.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {keywords.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-indigo-500/20 bg-indigo-500/5 px-2.5 py-0.5 font-mono text-[11px] text-indigo-700 dark:border-indigo-400/20 dark:bg-indigo-400/10 dark:text-indigo-300"
              >
                #{tag}
              </span>
            ))}
          </div>
        ) : null}

        {manifestUrl ? (
          <div className="pt-1">
            <a
              href={manifestUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs font-medium text-indigo-600 transition-colors hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
            >
              {manifestLinkLabel}
            </a>
          </div>
        ) : null}
      </div>
    </div>
  );
}
