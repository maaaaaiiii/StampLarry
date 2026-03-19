/* ============================================================
   Atoms — 共通 union 型定義
   ============================================================ */

/** Button の表示スタイル */
export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

/** Button のサイズ */
export type ButtonSize = "sm" | "md" | "lg";

/** Input の type 属性 */
export type InputType =
  | "text"
  | "email"
  | "password"
  | "search"
  | "tel"
  | "url"
  | "number";

/** StampCircle の取得状態 */
export type StampState = "acquired" | "empty" | "next";

/** StampCircle のサイズ */
export type StampSize = "sm" | "md" | "lg";

/** Badge の表示スタイル */
export type BadgeVariant =
  | "primary"
  | "accent"
  | "success"
  | "warning"
  | "danger"
  | "outline";

/** StatusText の意味付き状態 */
export type StatusVariant = "success" | "error" | "info" | "warning";
