import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getGuide, publishedGuides, type GuideBlock } from "@/content/guides";
import { getService, serviceHref, type ServiceSlug } from "@/content/services";
import { Container, Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { RelatedServices } from "@/components/sections/RelatedServices";
import { FinalCta } from "@/components/sections/FinalCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { articleJsonLd, breadcrumbJsonLd, graph, pageMetadata } from "@/lib/seo";
import { formatDateTr } from "@/lib/utils";

interface Params {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return publishedGuides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  return pageMetadata({
    title: g.title,
    description: g.metaDescription,
    path: `/rehber/${g.slug}`,
    noIndex: g.status !== "published",
    type: "article",
    publishedTime: g.publishedAt,
    modifiedTime: g.reviewedAt,
    authors: [g.author],
  });
}

function Block({ b }: { b: GuideBlock }) {
  switch (b.type) {
    case "h2":
      return <h2>{b.text}</h2>;
    case "p":
      return <p>{b.text}</p>;
    case "ul":
      return (
        <ul>
          {b.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol>
          {b.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ol>
      );
    case "note":
      return (
        <p className="rounded-md border border-line bg-paper px-4 py-3 text-[0.95rem] text-ink-3">{b.text}</p>
      );
  }
}

export default async function GuidePage({ params }: Params) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();
  // Drafts render only outside production so the owner can review them.
  if (g.status !== "published" && process.env.NODE_ENV === "production") notFound();

  const path = `/rehber/${g.slug}`;
  const crumbs = [
    { name: "Ana sayfa", path: "/" },
    { name: "Rehber", path: "/rehber" },
    { name: g.title, path },
  ];
  const primaryService = g.relatedServices.map((s) => getService(s)).find(Boolean);

  return (
    <main id="icerik" className="flex-1" data-view="guide_view" data-view-label={g.slug}>
      <Section tone="paper" className="border-b border-line pb-10 sm:pb-12">
        <Container className="max-w-4xl">
          <Breadcrumbs items={crumbs} />
          <p className="eyebrow mt-8">Rehber</p>
          <h1 className="mt-4 text-[2.2rem] leading-tight sm:text-[2.75rem]">{g.title}</h1>
          <p className="mt-5 text-xl text-ink-2">{g.summary}</p>
          <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm text-ink-3">
            <div className="flex gap-2">
              <dt>Yazar:</dt>
              <dd className="text-ink">{g.author}</dd>
            </div>
            <div className="flex gap-2">
              <dt>Yayın:</dt>
              <dd>
                <time dateTime={g.publishedAt}>{formatDateTr(g.publishedAt)}</time>
              </dd>
            </div>
            <div className="flex gap-2">
              <dt>Son gözden geçirme:</dt>
              <dd>
                <time dateTime={g.reviewedAt}>{formatDateTr(g.reviewedAt)}</time>
              </dd>
            </div>
          </dl>
          {g.status !== "published" ? (
            <p className="mt-4 rounded-md border border-brass/40 bg-brass-soft px-4 py-2 text-sm text-ink">
              Taslak – yalnızca önizleme. Yayımlamak için içerik dosyasında status: &quot;published&quot; yapın.
            </p>
          ) : null}
        </Container>
      </Section>

      <Section tone="white">
        <Container className="max-w-4xl">
          <article className="prose-gmm">
            {g.body.map((b, i) => (
              <Block key={i} b={b} />
            ))}
          </article>

          {primaryService ? (
            <p className="mt-10 rounded-lg border border-pine/30 bg-pine-soft/50 p-6 text-ink-2">
              Bu yazıdaki süreç, büromuzun{" "}
              <Link href={serviceHref(primaryService.slug as ServiceSlug)} className="font-medium text-pine underline underline-offset-4">
                {primaryService.name.toLocaleLowerCase("tr")}
              </Link>{" "}
              hizmeti kapsamında yürütülür.
            </p>
          ) : null}

          <div className="mt-14">
            <RelatedServices slugs={g.relatedServices} heading="İlgili hizmetler" />
          </div>
        </Container>
      </Section>

      <FinalCta topic={g.relatedServices[0]} location={`guide:${g.slug}`} />

      <JsonLd
        data={graph(
          articleJsonLd({
            path,
            headline: g.title,
            description: g.metaDescription,
            publishedAt: g.publishedAt,
            reviewedAt: g.reviewedAt,
          }),
          breadcrumbJsonLd(crumbs),
        )}
      />
    </main>
  );
}
