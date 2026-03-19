import * as React from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import type { StampState, StampSize } from "@/types/atoms";

export type { StampState, StampSize };

/* ------------------------------------------------------------------
   Size map
   ------------------------------------------------------------------ */
const SIZE_CLASS: Record<StampSize, string> = {
  sm: "h-8  w-8",
  md: "h-11 w-11",
  lg: "h-14 w-14",
};

const ICON_SIZE: Record<StampSize, number> = { sm: 13, md: 18, lg: 22 };
const TEXT_SIZE: Record<StampSize, string> = {
  sm: "text-[10px]",
  md: "text-[13px]",
  lg: "text-base",
};

/* ------------------------------------------------------------------
   Pencil-matching inline styles per state
   acquired: radial gradient #FF8A80 → #E8553D, white border 3px
   next:     same gradient + gold border #FFD700 + glow shadow
   empty:    plain — handled via Tailwind classes
   ------------------------------------------------------------------ */
const STATE_STYLE: Record<StampState, React.CSSProperties> = {
  acquired: {
    background: "radial-gradient(circle, #FF8A80 0%, #E8553D 100%)",
    border: "3px solid #FFFFFF",
    boxShadow: "0 2px 8px rgba(232,85,61,0.30)",
  },
  next: {
    background: "radial-gradient(circle, #FF8A80 0%, #E8553D 100%)",
    border: "3px solid #FFD700",
    boxShadow: "0 0 12px rgba(255,215,0,0.35)",
  },
  empty: {},
};

/* ------------------------------------------------------------------
   Props
   ------------------------------------------------------------------ */
export interface StampCircleProps extends React.HTMLAttributes<HTMLDivElement> {
  state?: StampState;
  size?: StampSize;
  /** 未取得時に表示するスタンプ番号 */
  number?: number;
  /** 取得済み時のカスタムアイコン（省略時は星アイコン） */
  icon?: React.ReactNode;
}

/* ------------------------------------------------------------------
   Component
   ------------------------------------------------------------------ */
export const StampCircle = React.forwardRef<HTMLDivElement, StampCircleProps>(
  ({ className, state = "empty", size = "md", number, icon, style, ...props }, ref) => {
    const isAcquired = state === "acquired";
    const isNext = state === "next";

    const label = isAcquired
      ? `スタンプ${number ? ` ${number}` : ""} 取得済み`
      : isNext
      ? `スタンプ${number ? ` ${number}` : ""} 次の目標`
      : `スタンプ${number ? ` ${number}` : ""} 未取得`;

    return (
      <div
        ref={ref}
        role="img"
        aria-label={label}
        style={{ ...STATE_STYLE[state], ...style }}
        className={cn(
          "inline-flex items-center justify-center rounded-full select-none transition-all duration-200",
          SIZE_CLASS[size],
          /* empty のみ Tailwind クラスで色指定 */
          state === "empty" && "bg-[#FFF1F2] border-2 border-[#F9A8D4] text-[#E879A0] font-semibold",
          /* acquired / next はテキスト白（グラデ背景なので） */
          (isAcquired || isNext) && "text-white",
          className
        )}
        {...props}
      >
        {isAcquired || isNext ? (
          icon ?? (
            <Star
              className="fill-white stroke-none"
              size={ICON_SIZE[size]}
              aria-hidden="true"
            />
          )
        ) : (
          <span aria-hidden="true" className={TEXT_SIZE[size]}>
            {number}
          </span>
        )}
      </div>
    );
  }
);
StampCircle.displayName = "StampCircle";
