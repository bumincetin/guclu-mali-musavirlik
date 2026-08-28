import Image from "next/image";
import { siteConfig, FOUNDED_YEAR } from "@/content/site";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { ArrowLink } from "@/components/ui/Button";

export function AboutPreview() {
  return (
    <Section tone="paper-2" aria-labelledby="about-title">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Image
              src={siteConfig.team.photo.src}
              alt={siteConfig.team.photo.alt}
              width={siteConfig.team.photo.width}
              height={siteConfig.team.photo.height}
              sizes="(min-width: 1024px) 440px, 90vw"
              className="aspect-[3/4] w-full rounded-lg object-cover shadow-soft"
            />
          </div>
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Hizmetin arkasındaki kişiler"
              title={<span id="about-title">Dosyanızı bir sistem değil, sizi tanıyan insanlar takip eder</span>}
            />
            <div className="mt-6 space-y-4 text-lg text-ink-2">
              <p>
                {siteConfig.practitioner.displayName}, {FOUNDED_YEAR}&apos;ten beri Ankara&apos;da serbest muhasebeci
                mali müşavir olarak çalışıyor. Güçlü Mali Müşavirlik, onun sorumluluğunda ve küçük bir ekiple
                yürüyen bir büro; her dosyanın kimin elinde olduğu bellidir.
              </p>
              <p>
                Bu ölçek bilinçli bir tercih: sorularınızı dosyanızı bilen kişilere sorarsınız, mevzuat değişikliklerini
                işletmenize etkisiyle birlikte duyarsınız ve bir konu belirdiğinde beklemeden haber alırsınız.
              </p>
            </div>
            <div className="mt-7">
              <ArrowLink href="/hakkimizda">Selma Çetin ve büro hakkında daha fazla bilgi</ArrowLink>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
