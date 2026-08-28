import Link from "next/link";
import { Icon } from "./Icon";

export interface Crumb {
  name: string;
  path: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Sayfa yolu" className="text-sm text-ink-3">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return (
            <li key={it.path} className="flex items-center gap-1.5">
              {i > 0 ? <Icon name="chevron" size={14} className="-rotate-90 text-ink-4" /> : null}
              {last ? (
                <span aria-current="page" className="text-ink-2">
                  {it.name}
                </span>
              ) : (
                <Link href={it.path} className="hover:text-pine underline-offset-4 hover:underline">
                  {it.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
