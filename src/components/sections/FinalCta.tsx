import { cta, siteConfig } from "@/content/site";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

interface Props {
  /** Optional topic slug to pre-select on the contact page */
  topic?: string;
  title?: string;
  lead?: string;
  location?: string;
}

export function FinalCta({
  topic,
  title = "Durumunuzu anlatın; nasıl ilerleyebileceğimizi açıkça söyleyelim.",
  lead = "Kısa bir açıklama yeterli. Belge göndermeniz gerekmez, talep göndermek yükümlülük doğurmaz.",
  location = "final_cta",
}: Props) {
  const href = topic ? `${cta.primaryHref}?konu=${encodeURIComponent(topic)}` : cta.primaryHref;
  return (
    <Section tone="paper-2" className="border-t border-line" aria-labelledby="final-cta-title">
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SectionHeading eyebrow="Sonraki adım" title={<span id="final-cta-title">{title}</span>} lead={lead} />
          </div>
          <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
            <ButtonLink href={href} size="lg" arrow data-track="cta_consultation_click" data-track-location={location} className="w-full sm:w-auto">
              {cta.primaryLabel}
            </ButtonLink>
            <a
              href={`tel:${siteConfig.contact.phoneE164}`}
              data-track="phone_click"
              data-track-location={location}
              className="inline-flex min-h-11 items-center justify-center gap-2 font-medium text-ink underline-offset-4 hover:underline"
            >
              <Icon name="phone" size={18} className="text-pine" />
              <span className="tabular">{siteConfig.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </Container>
    </Section>
  );
}
