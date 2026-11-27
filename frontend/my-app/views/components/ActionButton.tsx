import Image from "next/image";
import Link from "next/link";
import type { ActionItem } from "@/models/types";

const BASE_BUTTON_CLASS =
  "flex h-12 w-full items-center justify-center rounded-full px-5 text-base font-medium transition-all active:scale-[0.98] whitespace-nowrap sm:w-auto sm:min-w-[158px]";

const PRIMARY_BUTTON_CLASS =
  "gap-2 bg-indigo-600 text-white shadow-sm shadow-indigo-500/25 hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400";

const SECONDARY_BUTTON_CLASS =
  "border border-solid border-slate-200 text-slate-900 hover:border-indigo-500/40 hover:bg-indigo-500/5 dark:border-slate-800 dark:text-slate-100 dark:hover:border-indigo-400/40 dark:hover:bg-indigo-400/10";

interface ActionButtonProps {
  readonly action: ActionItem;
}

export function ActionButton({ action }: ActionButtonProps) {
  const variantClass =
    action.variant === "primary"
      ? PRIMARY_BUTTON_CLASS
      : SECONDARY_BUTTON_CLASS;
  const className = `${BASE_BUTTON_CLASS} ${variantClass}`;

  const content = (
    <>
      {action.iconSrc && action.iconAlt ? (
        <Image
          className="h-[14px] w-4"
          src={action.iconSrc}
          alt={action.iconAlt}
          width={16}
          height={14}
        />
      ) : null}
      {action.label}
    </>
  );

  if (action.external) {
    return (
      <a
        className={className}
        href={action.href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {content}
      </a>
    );
  }

  return (
    <Link className={className} href={action.href}>
      {content}
    </Link>
  );
}
