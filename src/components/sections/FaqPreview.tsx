import { featuredFaq } from "@/content/faq";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { FaqList } from "@/components/ui/FaqList";
import { ArrowLink } from "@/components/ui/Button";

export function FaqPreview() {
  return (
    <Section tone="white" aria-labelledby="faq-title">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Karar vermeden önce"
              title={<span id="faq-title">Sık sorulan sorular</span>}
              lead="İlk görüşmeden önce çoğu işletme sahibinin merak ettiği konular. Cevaplar kısa ve nettir; bilmediğimiz bir şeyi biliyormuş gibi yazmadık."
            />
            <div className="mt-6">
              <ArrowLink href="/sss">Tüm soruları görün</ArrowLink>
            </div>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={featuredFaq} />
          </div>
        </div>
      </Container>
    </Section>
  );
}
