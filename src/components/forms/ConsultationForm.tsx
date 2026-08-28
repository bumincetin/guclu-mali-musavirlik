"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { submitLead, type LeadFormState } from "@/lib/lead/action";
import { topicOptions } from "@/content/services";
import { cta, siteConfig } from "@/content/site";
import { TextInput, TextArea, Select } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { track } from "@/lib/analytics";

const initial: LeadFormState = { status: "idle" };

interface Props {
  /** Pre-select a topic (e.g. from a service page) */
  defaultTopic?: string;
  /** Where the form is embedded – for analytics only */
  location?: string;
}

export function ConsultationForm({ defaultTopic = "", location = "iletisim" }: Props) {
  const [state, action, pending] = useActionState(submitLead, initial);
  // Set after mount so server and client HTML match (no Date.now() during render).
  const [startedAt, setStartedAt] = useState(0);
  const startedTracking = useRef(false);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setStartedAt(Date.now());
  }, []);

  useEffect(() => {
    if (state.status === "success") {
      track("form_submit_success", { location, label: state.code });
      successRef.current?.focus();
    } else if (state.status === "error") {
      track("form_submit_error", { location, label: state.code });
    }
  }, [state, location]);

  function onFirstInteraction() {
    if (!startedTracking.current) {
      startedTracking.current = true;
      track("form_start", { location });
    }
  }

  if (state.status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="rounded-lg border border-success/30 bg-success-soft p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-success text-white">
            <Icon name="check" size={18} />
          </span>
          <div>
            <h3 className="font-serif text-2xl text-ink">Talebiniz büromuza ulaştı.</h3>
            <p className="mt-2 text-ink-2">
              Bıraktığınız iletişim bilgisi üzerinden sizinle iletişime geçeceğiz. Görüşmede durumunuz kısaca dinlenir
              ve nasıl ilerlenebileceği açıkça anlatılır; talep göndermek herhangi bir yükümlülük doğurmaz.
            </p>
            <p className="mt-4 text-sm text-ink-3">
              Acil bir konu varsa bizi doğrudan arayabilirsiniz:{" "}
              <a href={`tel:${siteConfig.contact.phoneE164}`} className="font-medium text-pine underline underline-offset-4" data-track="phone_click" data-track-location="form_success">
                {siteConfig.contact.phoneDisplay}
              </a>
            </p>
            <p className="mt-4">
              <Link href="/rehber/ilk-gorusmeye-nasil-hazirlanmali" className="text-pine underline underline-offset-4">
                Bu arada: ilk görüşmeye nasıl hazırlanmalı?
              </Link>
            </p>
          </div>
        </div>
      </div>
    );
  }

  const v = state.values ?? {};
  const err = state.errors ?? {};

  return (
    <form action={action} noValidate className="space-y-5" onFocus={onFirstInteraction} aria-describedby="form-intro">
      <p id="form-intro" className="text-sm text-ink-3">
        Yalnızca ad, bir iletişim yolu ve konunuz yeterli. Belge, vergi numarası ya da şifre paylaşmayın.
      </p>

      {state.status === "error" && state.message ? (
        <div role="alert" className="rounded-md border border-danger/30 bg-danger-soft px-4 py-3 text-sm text-danger">
          {state.message}
        </div>
      ) : null}

      {/* Anti-spam: honeypot + timing. Never shown to humans. */}
      <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Web sitesi</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <input type="hidden" name="startedAt" value={startedAt} />
      <input type="hidden" name="page" value={location} />

      <TextInput
        id="name"
        label="Ad Soyad"
        autoComplete="name"
        required
        defaultValue={v.name ?? ""}
        error={err.name}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <TextInput
          id="phone"
          label="Telefon"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="05xx xxx xx xx"
          defaultValue={v.phone ?? ""}
          error={err.phone}
          hint="Telefon veya e-postadan biri yeterli."
        />
        <TextInput
          id="email"
          label="E-posta"
          type="email"
          inputMode="email"
          autoComplete="email"
          defaultValue={v.email ?? ""}
          error={err.email}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Select
          id="topic"
          label="Konu"
          required
          options={topicOptions}
          placeholder="Bir konu seçin"
          defaultValue={v.topic || defaultTopic}
          error={err.topic}
        />
        <TextInput
          id="business"
          label="İşletme türü"
          optional
          autoComplete="organization"
          placeholder="Örn. limited şirket, şahıs işletmesi, yeni kuruluş"
          defaultValue={v.business ?? ""}
          error={err.business}
        />
      </div>

      <TextArea
        id="message"
        label="Kısa açıklama"
        required
        rows={5}
        placeholder="Durumunuzu birkaç cümleyle anlatın: işletmeniz, şu anki muhasebe düzeniniz ve çözmek istediğiniz konu."
        defaultValue={v.message ?? ""}
        error={err.message}
      />

      <fieldset className="space-y-2">
        <legend className="text-sm font-medium text-ink">Size nasıl ulaşalım?</legend>
        <div className="flex flex-wrap gap-4">
          {[
            { value: "telefon", label: "Telefonla" },
            { value: "eposta", label: "E-posta ile" },
          ].map((o) => (
            <label key={o.value} className="inline-flex min-h-11 items-center gap-2 text-ink-2">
              <input
                type="radio"
                name="preferredContact"
                value={o.value}
                defaultChecked={v.preferredContact === o.value}
                className="h-4 w-4 accent-pine"
              />
              {o.label}
            </label>
          ))}
          <span className="text-xs text-ink-4 self-center">isteğe bağlı</span>
        </div>
      </fieldset>

      <p className="text-sm text-ink-3">
        Formu göndererek paylaştığınız bilgilerin yalnızca talebinize dönüş yapmak amacıyla işleneceğini kabul etmiş
        olursunuz. Ayrıntılar:{" "}
        <Link href="/kvkk-aydinlatma-metni" className="underline underline-offset-4 text-pine">
          KVKK Aydınlatma Metni
        </Link>
        .
      </p>

      <Button type="submit" size="lg" disabled={pending} className="w-full sm:w-auto" aria-busy={pending}>
        {pending ? "Gönderiliyor…" : cta.formSubmitLabel}
      </Button>
    </form>
  );
}
