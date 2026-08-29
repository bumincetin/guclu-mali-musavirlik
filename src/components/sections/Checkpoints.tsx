import Link from "next/link";
import { checkpoints } from "@/content/process";
import { services, serviceHref, type ServiceSlug } from "@/content/services";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";

/**
 * "Bizim işletmede bu süreç doğru yönetiliyor mu?" – curiosity via useful
 * questions, each answered with *why it matters* (no fabricated penalties).
 * Native <details> keeps it crawlable and JS-free.
 */
export function Checkpoints() {
  return (
    <Section tone="white" aria-labelledby="checkpoints-title">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Kısa bir kontrol"
              title={<span id="checkpoints-title">İşletmenizde bu altı süreç kontrol altında mı?</span>}
              lead="Bunlar korkutucu sorular değil; her işletmenin belirli aralıklarla kendine sorması gereken sorulardır. Herhangi birine “emin değilim” diyorsanız, konuşmaya değer."
            />
          </div>
          <div className="lg:col-span-8">
            <ol className="divide-y divide-line border-y border-line">
              {checkpoints.map((c, i) => {
                const s = services.find((x) => x.slug === c.serviceSlug);
                return (
                  <li key={c.area} data-reveal style={{ "--reveal-delay": `${i * 60}ms` } as React.CSSProperties}>
                    <details className="group">
                      <summary className="flex min-h-14 items-start gap-4 py-4">
                        <span className="tabular mt-0.5 w-7 shrink-0 font-serif text-lg text-brass">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="flex-1">
                          <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">{c.area}</span>
                          <span className="mt-1 block text-[1.05rem] font-medium leading-snug text-ink">{c.question}</span>
                        </span>
                        <Icon name="chevron" size={20} className="chev mt-1 shrink-0 text-ink-4" />
                      </summary>
                      <div className="pb-5 pl-11 pr-8">
                        <p className="text-ink-2">{c.why}</p>
                        {s ? (
                          <Link
                            href={serviceHref(s.slug as ServiceSlug)}
                            className="mt-3 inline-flex items-center gap-1.5 font-medium text-pine underline-offset-4 hover:underline"
                          >
                            {s.name} hizmetini inceleyin <Icon name="arrow" size={15} />
                          </Link>
                        ) : null}
                      </div>
                    </details>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </Container>
    </Section>
  );
}
