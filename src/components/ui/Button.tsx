import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";

type Variant = "primary" | "secondary" | "ghost" | "brass";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-md font-medium tracking-[0.005em] transition-colors " +
  "disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine-3 " +
  "min-h-11 select-none";

const variants: Record<Variant, string> = {
  primary: "bg-pine text-white hover:bg-pine-2 border border-pine",
  secondary: "bg-transparent text-pine border border-pine/50 hover:border-pine hover:bg-pine-soft/60",
  ghost: "bg-transparent text-ink hover:bg-paper-2 border border-transparent",
  brass: "bg-brass text-white hover:bg-brass-2 border border-brass",
};

const sizes: Record<Size, string> = {
  md: "px-4 py-2.5 text-[0.95rem]",
  lg: "px-5 py-3 text-base",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  arrow,
  className,
  children,
  ...rest
}: CommonProps & Omit<ComponentProps<"button">, "children">) {
  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...rest}>
      {children}
      {arrow ? <Icon name="arrow" size={18} /> : null}
    </button>
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  arrow,
  className,
  children,
  href,
  ...rest
}: CommonProps & Omit<ComponentProps<typeof Link>, "children" | "className">) {
  return (
    <Link href={href} className={cn(base, variants[variant], sizes[size], className)} {...rest}>
      {children}
      {arrow ? <Icon name="arrow" size={18} /> : null}
    </Link>
  );
}

/** Inline text link with an arrow – for "explore deeper" moments. */
export function ArrowLink({
  href,
  children,
  className,
  ...rest
}: { href: string; children: ReactNode; className?: string } & Omit<ComponentProps<typeof Link>, "href" | "children" | "className">) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-1.5 font-medium text-pine-2 underline-offset-4 hover:underline decoration-brass-2",
        className,
      )}
      {...rest}
    >
      <span>{children}</span>
      <Icon name="arrow" size={16} className="transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
