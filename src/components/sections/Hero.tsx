import Image from "next/image";
import Link from "next/link";
import { cta, siteConfig, FOUNDED_YEAR } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-paper" aria-labelledby="hero-title">
      <div className="paper-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-x relative grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
        <div className="lg:col-span-7">
          <p className="eyebrow">Ankara · {FOUNDED_YEAR}&apos;ten beri</p>
          <h1 id="hero-title" className="mt-5 text-[2.4rem] leading-[1.06] sm:text-[3.2rem] lg:text-[3.6rem]">
            İşletmenizin muhasebesi, beyannameleri ve personel işlemleri{" "}
            <span className="text-pine">tek bir düzende</span> yürüsün.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2 sm:text-xl">
            Güçlü Mali Müşavirlik, {FOUNDED_YEAR}&apos;ten beri Ankara&apos;da SMMM Selma Çetin&apos;in sorumluluğunda
            çalışan bir mali müşavirlik bürosudur. Şirket kuruluşundan beyannamelere, bordrodan resmî kurum
            işlemlerine kadar işletmenizin mali yükümlülüklerini düzenli biçimde takip ederiz.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink
              href={cta.primaryHref}
              size="lg"
              arrow
              data-track="cta_consultation_click"
              data-track-location="hero"
            >
              {cta.primaryLabel}
            </ButtonLink>
            <ButtonLink href="#konular" variant="secondary" size="lg">
              {cta.secondaryLabel}
            </ButtonLink>
          </div>

          <p className="mt-5 text-sm text-ink-3">
            Ya da doğrudan arayın:{" "}
            <a
              href={`tel:${siteConfig.contact.phoneE164}`}
              data-track="phone_click"
              data-track-location="hero"
              className="tabular font-medium text-ink underline underline-offset-4 decoration-brass-2"
            >
              {siteConfig.contact.phoneDisplay}
            </a>
          </p>
        </div>

        <div className="lg:col-span-5">
          <figure className="relative mx-auto max-w-sm lg:max-w-none">
            <div className="absolute -inset-3 -z-10 rounded-lg border border-brass/30" aria-hidden="true" />
            <Image
              src={siteConfig.practitioner.photo.src}
              alt={siteConfig.practitioner.photo.alt}
              width={siteConfig.practitioner.photo.width}
              height={siteConfig.practitioner.photo.height}
              priority
              sizes="(min-width: 1024px) 420px, (min-width: 640px) 384px, 90vw"
              className="aspect-[4/5] w-full rounded-lg object-cover object-[35%_center] shadow-soft"
            />
            <figcaption className="mt-3 flex items-center justify-between gap-3 text-sm text-ink-3">
              <span>
                <span className="font-medium text-ink">{siteConfig.practitioner.displayName}</span> · Sorumlu meslek
                mensubu
              </span>
              <Link href="/hakkimizda" className="inline-flex items-center gap-1 text-pine underline-offset-4 hover:underline">
                Tanıyın <Icon name="arrow" size={14} />
              </Link>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
