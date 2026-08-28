import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Vertical rhythm + optional tone. Always a real <section>. */
export function Section({
  tone = "paper",
  className,
  children,
  ...rest
}: { tone?: "paper" | "white" | "pine" | "paper-2"; children: ReactNode } & ComponentProps<"section">) {
  const tones = {
    paper: "bg-paper",
    "paper-2": "bg-paper-2",
    white: "bg-white",
    pine: "bg-pine text-white",
  } as const;
  return (
    <section className={cn("py-16 sm:py-20 lg:py-24", tones[tone], className)} {...rest}>
      {children}
    </section>
  );
}

export function Container({ className, children, ...rest }: ComponentProps<"div">) {
  return (
    <div className={cn("container-x", className)} {...rest}>
      {children}
    </div>
  );
}

export function Eyebrow({ className, children, ...rest }: ComponentProps<"p">) {
  return (
    <p className={cn("eyebrow", className)} {...rest}>
      {children}
    </p>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  className?: string;
  /** Slightly smaller title, e.g. for sub-sections */
  size?: "lg" | "md";
  invert?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  as: Tag = "h2",
  align = "left",
  className,
  size = "lg",
  invert,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? (
        <Eyebrow className={cn("mb-4", align === "center" && "justify-center", invert && "text-brass-2")}>
          {eyebrow}
        </Eyebrow>
      ) : null}
      <Tag
        className={cn(
          size === "lg" ? "text-[2rem] sm:text-[2.5rem] lg:text-[2.85rem]" : "text-2xl sm:text-3xl",
          invert && "text-white",
        )}
      >
        {title}
      </Tag>
      {lead ? (
        <div className={cn("mt-4 text-lg leading-relaxed", invert ? "text-white/80" : "text-ink-2")}>{lead}</div>
      ) : null}
    </div>
  );
}
