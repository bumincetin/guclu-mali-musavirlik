import { differentiators } from "@/content/process";
import { Container, Section, SectionHeading } from "@/components/ui/Section";

export function WhyGuclu() {
  return (
    <Section tone="paper" aria-labelledby="why-title">
      <Container>
        <SectionHeading
          eyebrow="Neden bu çalışma biçimi"
          title={<span id="why-title">Sıfatlar değil, çalışma biçimi</span>}
          lead="“Kaliteli hizmet” gibi ifadeler her sitede var. Aşağıdakiler ise Güçlü Mali Müşavirlik'te işlerin fiilen nasıl yürüdüğünü anlatır."
        />
        <ul className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {differentiators.map((d, i) => (
            <li
              key={d.title}
              data-reveal
              style={{ "--reveal-delay": `${(i % 3) * 80}ms` } as React.CSSProperties}
              className="border-t border-line-2 pt-5"
            >
              <h3 className="text-xl">{d.title}</h3>
              <p className="mt-3 text-ink-2">{d.body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
