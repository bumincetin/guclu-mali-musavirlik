import Link from "next/link";
import { getService, serviceHref, type ServiceSlug } from "@/content/services";
import { Icon } from "@/components/ui/Icon";

export function RelatedServices({ slugs, heading = "Bu konuyla birlikte sık ele alınan hizmetler" }: { slugs: readonly string[]; heading?: string }) {
  const items = slugs.map((s) => getService(s)).filter((s): s is NonNullable<typeof s> => Boolean(s));
  if (items.length === 0) return null;
  return (
    <aside aria-labelledby="related-title" className="border-t border-line pt-8">
      <h2 id="related-title" className="text-xl">
        {heading}
      </h2>
      <ul className="mt-5 grid gap-4 sm:grid-cols-3">
        {items.map((s) => (
          <li key={s.slug} className="rounded-lg border border-line bg-white p-5">
            <Icon name={s.icon} size={22} className="text-pine" />
            <h3 className="mt-3 text-lg">
              <Link href={serviceHref(s.slug as ServiceSlug)} className="hover:text-pine">
                {s.name}
              </Link>
            </h3>
            <p className="mt-2 text-sm text-ink-2">{s.takeaway}</p>
          </li>
        ))}
      </ul>
    </aside>
  );
}
