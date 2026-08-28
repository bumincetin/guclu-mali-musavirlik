import { Icon } from "./Icon";
import { cn } from "@/lib/utils";

interface FaqListProps {
  items: { q: string; a: string; id?: string }[];
  className?: string;
  /** Heading level for the question (default h3) */
  as?: "h2" | "h3" | "h4";
}

/**
 * Native <details>/<summary> accordion: keyboard accessible, crawlable,
 * zero JavaScript. Questions are real headings so they land in the outline.
 */
export function FaqList({ items, className, as: Tag = "h3" }: FaqListProps) {
  return (
    <div className={cn("divide-y divide-line border-y border-line", className)}>
      {items.map((it, i) => (
        <details key={it.id ?? i} id={it.id} className="group">
          <summary className="flex min-h-14 cursor-pointer items-start justify-between gap-4 py-4 text-left">
            <Tag className="font-sans text-[1.05rem] font-medium leading-snug text-ink">{it.q}</Tag>
            <Icon name="chevron" size={20} className="chev mt-1 shrink-0 text-ink-4" />
          </summary>
          <p className="pb-5 pr-8 leading-relaxed text-ink-2">{it.a}</p>
        </details>
      ))}
    </div>
  );
}
