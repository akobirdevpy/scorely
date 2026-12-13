import { Link } from "@tanstack/react-router";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const styles = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/90",
  brand: "bg-brand text-primary-foreground hover:bg-brand/90",
  outline: "border border-input bg-background text-foreground hover:bg-muted",
  ghost: "text-foreground hover:bg-muted",
};
export type BtnVariant = keyof typeof styles;
export const btnClass = (v: BtnVariant = "primary", extra?: string) =>
  cn("inline-flex items-center justify-center gap-2 rounded-md px-4 h-10 text-sm font-medium transition-colors disabled:opacity-50", styles[v], extra);

export function BtnLink({ variant, className, ...p }: ComponentProps<typeof Link> & { variant?: BtnVariant; className?: string }) {
  return <Link {...p} className={btnClass(variant, className)} />;
}
