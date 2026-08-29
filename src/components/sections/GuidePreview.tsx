import Link from "next/link";
import { publishedGuides } from "@/content/guides";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { ArrowLink } from "@/components/ui/Button";
import { formatDateTr } from "@/lib/utils";

export function GuidePreview() {
  const items = publishedGuides.slice(0, 3);
  if (items.length === 0) return null;

  return (
    <Section tone="paper" aria-labelledby="guides-title">
      <Container>
        <SectionHeading
          eyebrow="Rehber"
          title={<span id="guides-title">Görüşmeden önce okumaya değer</span>}
          lead="Meslek mensubumuzun kaleminden, süreçleri anlatan kısa yazılar. Oran ve tarih içermez; işletme sahibinin ne bekleyeceğini anlatır."
        />
        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {items.map((g, i) => (
            <li
              key={g.slug}
              data-reveal
              style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
              className="flex flex-col border-t border-line-2 pt-5"
            >
              <p className="text-xs text-ink-3">
                {g.author} · Güncelleme: {formatDateTr(g.reviewedAt)}
              </p>
              <h3 className="mt-3 text-xl">
                <Link href={`/rehber/${g.slug}`} className="hover:text-pine">
                  {g.title}
                </Link>
              </h3>
              <p className="mt-3 flex-1 text-ink-2">{g.insight}</p>
              <div className="mt-4">
                <ArrowLink href={`/rehber/${g.slug}`}>Yazının tamamını okuyun</ArrowLink>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
