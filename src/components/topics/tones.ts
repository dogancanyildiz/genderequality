import type { Tone } from "@/content/topics";

/** Tailwind sınıfları derleme anında taranabilsin diye tam yazılır. */
export const toneText: Record<Tone, string> = {
  purple: "text-purple-500",
  blue: "text-blue-500",
  amber: "text-amber-500",
  rose: "text-rose-500",
  green: "text-green-500",
  orange: "text-orange-500",
  teal: "text-teal-500",
};

export const toneTitle: Record<Tone, string> = {
  purple: "text-purple-700 dark:text-purple-400",
  blue: "text-blue-700 dark:text-blue-400",
  amber: "text-amber-700 dark:text-amber-400",
  rose: "text-rose-700 dark:text-rose-400",
  green: "text-green-700 dark:text-green-400",
  orange: "text-orange-700 dark:text-orange-400",
  teal: "text-teal-700 dark:text-teal-400",
};

export const toneBorder: Record<Tone, string> = {
  purple: "border-purple-200 dark:border-purple-900",
  blue: "border-blue-200 dark:border-blue-900",
  amber: "border-amber-200 dark:border-amber-900",
  rose: "border-rose-200 dark:border-rose-900",
  green: "border-green-200 dark:border-green-900",
  orange: "border-orange-200 dark:border-orange-900",
  teal: "border-teal-200 dark:border-teal-900",
};

export const toneDot: Record<Tone, string> = {
  purple: "bg-purple-400",
  blue: "bg-blue-400",
  amber: "bg-amber-400",
  rose: "bg-rose-400",
  green: "bg-green-400",
  orange: "bg-orange-400",
  teal: "bg-teal-400",
};

export const toneBadge: Record<Tone, string> = {
  purple: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  blue: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  amber: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
  rose: "bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-200",
  green: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  orange: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  teal: "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200",
};

export const toneCycle: Tone[] = ["amber", "blue", "rose", "purple", "green", "orange", "teal"];
