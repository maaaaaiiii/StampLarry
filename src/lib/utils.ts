import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * カスタム fontSize クラス（text-display, text-h1 … text-btn）を
 * tailwind-merge の font-size グループとして登録することで、
 * text-white などのテキストカラークラスと誤って競合しないようにする。
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        "text-display",
        "text-h1",
        "text-h2",
        "text-body",
        "text-body-strong",
        "text-caption",
        "text-btn",
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
