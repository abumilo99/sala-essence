import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "light";
type Size = "sm" | "md";

const base =
  "inline-flex items-center justify-center gap-2 rounded-sm font-semibold tracking-wide transition-[background-color,color,transform,box-shadow] duration-300 ease-[var(--ease-out-soft)] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-black text-cream hover:bg-brand hover:text-black hover:shadow-[0_10px_30px_-16px_rgba(0,0,0,0.7)] active:translate-y-px",
  outline:
    "border border-black/25 bg-transparent text-black hover:border-black hover:bg-black hover:text-cream",
  light: "bg-brand text-black hover:bg-cream active:translate-y-px",
};

const sizes: Record<Size, string> = {
  sm: "min-h-9 px-4 text-[0.6875rem] uppercase",
  md: "min-h-12 px-6 text-xs uppercase",
};

type StyleProps = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};

export type ButtonProps = StyleProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children">;

export function Button({ variant = "primary", size = "md", className, ...rest }: ButtonProps) {
  return <button className={cn(base, variants[variant], sizes[size], className)} {...rest} />;
}

export type ButtonLinkProps = StyleProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children">;

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  ...rest
}: ButtonLinkProps) {
  return <a className={cn(base, variants[variant], sizes[size], className)} {...rest} />;
}
