import { processSteps } from "@/content/process";
import { cta } from "@/content/site";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";

export function ProcessSteps({ compact = false }: { compact?: boolean }) {
  return (
    <Section tone="pine" aria-labelledby="process-title">
      <Container>
        <SectionHeading
          invert
          eyebrow="Birlikte çalışmaya nasıl başlanır"
          title={<span id="process-title">Dört adımda belirsizlik ortadan kalkar</span>}
          lead={
            compact
              ? undefined
              : "Talep göndermek yükümlülük doğurmaz. Süreç, sizin ne kadar ilerlemek istediğinize göre şekillenir."
          }
        />
        <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((s, i) => (
            <li
              key={s.n}
              data-reveal
              style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
              className="relative border-t border-white/20 pt-5"
            >
              <span className="tabular font-serif text-3xl text-brass-2">{String(s.n).padStart(2, "0")}</span>
              <h3 className="mt-2 text-xl text-white">{s.title}</h3>
              <p className="mt-2 text-white/80">{s.body}</p>
              {!compact && s.you && s.us ? (
                <dl className="mt-4 space-y-1 text-sm">
                  <div className="flex gap-2">
                    <dt className="w-10 shrink-0 text-white/50">Siz</dt>
                    <dd className="text-white/85">{s.you}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="w-10 shrink-0 text-white/50">Biz</dt>
                    <dd className="text-white/85">{s.us}</dd>
                  </div>
                </dl>
              ) : null}
            </li>
          ))}
        </ol>
        <div className="mt-12">
          <ButtonLink
            href={cta.primaryHref}
            variant="brass"
            size="lg"
            arrow
            data-track="cta_consultation_click"
            data-track-location="process"
          >
            İlk adımı atın: {cta.primaryLabel.toLocaleLowerCase("tr")}
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
