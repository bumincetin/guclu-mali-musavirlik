"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function HeaderNavLinks({ items }: { items: readonly { label: string; href: string }[] }) {
  const pathname = usePathname();
  return (
    <ul className="flex items-center gap-1">
      {items.map((it) => {
        const active = pathname === it.href || (it.href !== "/" && pathname.startsWith(it.href));
        return (
          <li key={it.href}>
            <Link
              href={it.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center whitespace-nowrap rounded-md px-3 text-[0.95rem] text-ink-2 hover:text-ink",
                "border-b-2 border-transparent",
                active && "text-ink border-brass",
              )}
            >
              {it.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
