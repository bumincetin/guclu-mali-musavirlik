import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getService, serviceHref, serviceSlugs } from "@/content/services";
import { publishedGuides } from "@/content/guides";
import { cta, siteConfig } from "@/content/site";
import { Container, Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { FaqList } from "@/components/ui/FaqList";
import { RelatedServices } from "@/components/sections/RelatedServices";
import { FinalCta } from "@/components/sections/FinalCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, faqJsonLd, graph, pageMetadata, serviceJsonLd, webPageJsonLd } from "@/lib/seo";

interface Params {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMetadata({
    title: `${s.title} – Ankara`,
    description: s.metaDescription,
    path: serviceHref(s.slug),
  });
}

export default async function ServicePage({ params }: Params) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const path = serviceHref(s.slug);
  const crumbs = [
    { name: "Ana sayfa", path: "/" },
    { name: "Hizmetler", path: "/hizmetler" },
    { name: s.name, path },
  ];
  const guides = publishedGuides.filter((g) => g.relatedServices.includes(s.slug)).slice(0, 2);
  const consultHref = `${cta.primaryHref}?konu=${encodeURIComponent(s.slug)}`;

  return (
    <main id="icerik" className="flex-1" data-view="service_view" data-view-label={s.slug}>
      <Section tone="paper" className="border-b border-line pb-10 sm:pb-12">
        <Container>
          <Breadcrumbs items={crumbs} />
          <div className="mt-8 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="eyebrow">{s.intent}</p>
              <h1 className="mt-4 text-[2.2rem] leading-tight sm:text-[2.75rem] lg:text-[3rem]">{s.title}</h1>
              <p className="mt-5 text-xl leading-relaxed text-ink-2">{s.takeaway}</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={consultHref} size="lg" arrow data-track="cta_consultation_click" data-track-location={`service:${s.slug}`}>
                  Bu konuda görüşme talep edin
                </ButtonLink>
                <a
                  href={`tel:${siteConfig.contact.phoneE164}`}
                  data-track="phone_click"
                  data-track-location={`service:${s.slug}`}
                  className="inline-flex min-h-11 items-center justify-center gap-2 px-2 font-medium text-ink underline-offset-4 hover:underline"
                >
                  <Icon name="phone" size={18} className="text-pine" />
                  <span className="tabular">{siteConfig.contact.phoneDisplay}</span>
                </a>
              </div>
            </div>
            <aside className="lg:col-span-4" aria-labelledby="first-contact-title">
              <div className="rounded-lg border border-line bg-white p-6">
                <h2 id="first-contact-title" className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">
                  İlk görüşmede bilmemiz yeterli
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {s.firstContact.map((x) => (
                    <li key={x} className="flex gap-2 text-[0.95rem] text-ink-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brass" aria-hidden="true" />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-ink-3">Belge göndermeniz gerekmez.</p>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <article className="lg:col-span-8">
              <div className="prose-gmm">
                {s.intro.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <h2 className="mt-12 text-2xl sm:text-3xl">Bu süreçte neler yapıyoruz</h2>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {s.scope.map((x, i) => (
                  <li key={x} className="flex gap-4 py-3.5">
                    <span className="tabular w-7 shrink-0 font-serif text-lg text-brass">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-ink-2">{x}</span>
                  </li>
                ))}
              </ul>

              {s.sections.map((sec) => (
                <section key={sec.heading} className="mt-12">
                  <h2 className="text-2xl sm:text-3xl">{sec.heading}</h2>
                  <div className="prose-gmm mt-4">
                    {sec.body.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </section>
              ))}

              <section className="mt-12" aria-labelledby="checkpoints-heading">
                <h2 id="checkpoints-heading" className="text-2xl sm:text-3xl">
                  İşletmenizde bu sorular cevaplanmış mı?
                </h2>
                <ul className="mt-5 space-y-3">
                  {s.checkpoints.map((c) => (
                    <li key={c} className="flex gap-3 rounded-md border border-line bg-paper px-4 py-3 text-ink-2">
                      <Icon name="info" size={18} className="mt-1 shrink-0 text-brass" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-ink-3">
                  Herhangi birine “emin değilim” diyorsanız, konuşmaya değer.{" "}
                  <Link href={consultHref} className="text-pine underline underline-offset-4" data-track="cta_consultation_click" data-track-location={`service_checkpoints:${s.slug}`}>
                    Görüşme talep edin
                  </Link>
                  .
                </p>
              </section>

              {s.faq.length > 0 ? (
                <section className="mt-12" aria-labelledby="service-faq-heading">
                  <h2 id="service-faq-heading" className="text-2xl sm:text-3xl">
                    {s.name} hakkında sık sorulanlar
                  </h2>
                  <FaqList items={s.faq} className="mt-6" />
                </section>
              ) : null}
            </article>

            <aside className="space-y-8 lg:col-span-4" aria-label="Ek bilgiler">
              <div className="rounded-lg border border-line bg-paper p-6">
                <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">Kimler için</h2>
                <ul className="mt-4 space-y-2.5">
                  {s.audience.map((a) => (
                    <li key={a} className="flex gap-2 text-[0.95rem] text-ink-2">
                      <Icon name="check" size={16} className="mt-1 shrink-0 text-pine" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {guides.length > 0 ? (
                <div className="rounded-lg border border-line bg-paper p-6">
                  <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">İlgili rehber yazıları</h2>
                  <ul className="mt-4 space-y-3">
                    {guides.map((g) => (
                      <li key={g.slug}>
                        <Link href={`/rehber/${g.slug}`} className="font-medium text-pine underline-offset-4 hover:underline">
                          {g.title}
                        </Link>
                        <p className="mt-1 text-sm text-ink-3">{g.insight}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="rounded-lg border border-pine/30 bg-pine-soft/50 p-6">
                <h2 className="text-xl">Sorunuz mu var?</h2>
                <p className="mt-2 text-sm text-ink-2">
                  Kısa bir açıklama bırakın; nasıl ilerlenebileceğini açıkça söyleyelim.
                </p>
                <ButtonLink href={consultHref} className="mt-4 w-full" data-track="cta_consultation_click" data-track-location={`service_aside:${s.slug}`}>
                  {cta.primaryLabel}
                </ButtonLink>
              </div>
            </aside>
          </div>

          <div className="mt-16">
            <RelatedServices slugs={s.related} />
          </div>
        </Container>
      </Section>

      <FinalCta topic={s.slug} location={`service_final:${s.slug}`} />

      <JsonLd
        data={graph(
          webPageJsonLd({ path, name: `${s.title} | ${siteConfig.name}`, description: s.metaDescription }),
          serviceJsonLd({ name: s.name, description: s.takeaway, path }),
          breadcrumbJsonLd(crumbs),
          ...(s.faq.length ? [faqJsonLd(s.faq)] : []),
        )}
      />
    </main>
  );
}
