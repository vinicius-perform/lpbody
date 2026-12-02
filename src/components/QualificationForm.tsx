"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  INVESTMENT_OPTIONS,
  LANDING_CONTENT,
  type InvestmentOptionValue,
} from "@/data/landing-content";
import {
  formatBrazilianPhone,
  isValidBrazilianPhone,
  normalizePhoneDigits,
} from "@/lib/phone";
import {
  appendTrackingParamsToPath,
  captureTrackingParams,
  getStoredTrackingParams,
} from "@/lib/utm";
import {
  generateEventId,
  getMetaBrowserCookies,
  trackFormStart,
  trackFormSubmitConfirmed,
  trackFormView,
  trackInvestmentSelected,
  trackLeadConfirmed,
} from "@/lib/tracking";
import { ArrowRightIcon, CheckIcon, LockIcon } from "./Icons";

const DUPLICATE_STORAGE_KEY = "bodincision_submitted_phones_v1";

interface FieldErrors {
  nome?: string;
  whatsapp?: string;
  faixa_investimento?: string;
  consentimento_contato?: string;
}

export function QualificationForm() {
  const router = useRouter();
  const cardRef = useRef<HTMLDivElement>(null);
  const hasTrackedView = useRef(false);
  const hasTrackedStart = useRef(false);

  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [faixaInvestimento, setFaixaInvestimento] = useState<InvestmentOptionValue | "">("");
  const [consentimento, setConsentimento] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [privacyHref, setPrivacyHref] = useState("/politica-de-privacidade");

  useEffect(() => {
    captureTrackingParams();
    setPrivacyHref(appendTrackingParamsToPath("/politica-de-privacidade"));
  }, []);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || hasTrackedView.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasTrackedView.current) {
            hasTrackedView.current = true;
            trackFormView();
            observer.disconnect();
          }
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleFirstInteraction = () => {
    if (!hasTrackedStart.current) {
      hasTrackedStart.current = true;
      trackFormStart();
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFirstInteraction();
    const formatted = formatBrazilianPhone(e.target.value);
    setWhatsapp(formatted);
    if (errors.whatsapp) {
      setErrors((prev) => ({ ...prev, whatsapp: undefined }));
    }
  };

  const handleInvestmentChange = (value: InvestmentOptionValue) => {
    handleFirstInteraction();
    setFaixaInvestimento(value);
    trackInvestmentSelected();
    if (errors.faixa_investimento) {
      setErrors((prev) => ({ ...prev, faixa_investimento: undefined }));
    }
  };

  const validateClient = (): FieldErrors => {
    const nextErrors: FieldErrors = {};
    const trimmedName = nome.trim().replace(/\s+/g, " ");
    const nameParts = trimmedName.split(" ").filter((p) => p.length >= 2);

    if (trimmedName.length < 4 || nameParts.length < 2) {
      nextErrors.nome = "Informe seu nome e sobrenome completos.";
    }

    if (!isValidBrazilianPhone(whatsapp)) {
      nextErrors.whatsapp = "Informe um WhatsApp válido com DDD (ex: (11) 99999-9999).";
    }

    if (!faixaInvestimento) {
      nextErrors.faixa_investimento = "Selecione sua faixa prevista de investimento.";
    }

    if (!consentimento) {
      nextErrors.consentimento_contato =
        "É necessário concordar com o contato e com a Política de Privacidade.";
    }

    return nextErrors;
  };

  const isRecentlySubmittedPhone = (digits: string): boolean => {
    try {
      const raw = window.sessionStorage.getItem(DUPLICATE_STORAGE_KEY);
      if (!raw) return false;
      const list = JSON.parse(raw) as string[];
      return list.includes(digits);
    } catch {
      return false;
    }
  };

  const markPhoneSubmitted = (digits: string) => {
    try {
      const raw = window.sessionStorage.getItem(DUPLICATE_STORAGE_KEY);
      const list = raw ? (JSON.parse(raw) as string[]) : [];
      if (!list.includes(digits)) {
        list.push(digits);
        window.sessionStorage.setItem(DUPLICATE_STORAGE_KEY, JSON.stringify(list));
      }
    } catch {
      // Ignora erro de storage
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setServerError(null);
    setSuccessMessage(null);

    const validationErrors = validateClient();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const phoneDigits = normalizePhoneDigits(whatsapp);
    if (isRecentlySubmittedPhone(phoneDigits)) {
      setServerError(
        "Já recebemos uma candidatura recente com este WhatsApp nesta sessão. Caso precise atualizar algo, aguarde o contato da nossa equipe.",
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const tracking = getStoredTrackingParams();
      const eventId = generateEventId();
      const { fbp, fbc } = getMetaBrowserCookies();

      const payload = {
        nome: nome.trim().replace(/\s+/g, " "),
        whatsapp: phoneDigits,
        whatsapp_formatado: whatsapp,
        faixa_investimento: faixaInvestimento,
        consentimento_contato: consentimento,
        origem: "landing_page_paciente_modelo",
        utm_source: tracking.utm_source,
        utm_medium: tracking.utm_medium,
        utm_campaign: tracking.utm_campaign,
        utm_content: tracking.utm_content,
        utm_term: tracking.utm_term,
        fbclid: tracking.fbclid,
        gclid: tracking.gclid,
        landing_page: tracking.landing_page || window.location.href,
        data_cadastro: new Date().toISOString(),
        event_id: eventId,
        fbp,
        fbc,
        company_website: honeypot,
      };

      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        errors?: FieldErrors;
      };

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        }
        // Preserva todos os dados preenchidos pela paciente em caso de erro
        setServerError(
          data.message ||
            "Não foi possível concluir o envio neste momento. Seus dados foram mantidos; tente novamente em instantes.",
        );
        return;
      }

      markPhoneSubmitted(phoneDigits);
      trackFormSubmitConfirmed(eventId);
      trackLeadConfirmed(eventId);

      setSuccessMessage("Candidatura confirmada! Redirecionando...");
      const nextUrl = appendTrackingParamsToPath("/obrigado");
      router.push(nextUrl);
    } catch {
      setServerError(
        "Falha de conexão ao enviar sua candidatura. Seus dados continuam preenchidos para você tentar novamente.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      id="form-candidatura"
      ref={cardRef}
      className="relative rounded-2xl border border-white/15 bg-white p-6 sm:p-8 text-ink shadow-[0_28px_70px_-18px_rgba(0,0,0,0.7)]"
    >
      {/* Linha sutil superior em bordô/vermelho institucional */}
      <div
        className="absolute inset-x-6 top-0 h-[2px] rounded-full bg-gradient-to-r from-burgundy via-crimson to-burgundy"
        aria-hidden="true"
      />

      <div className="mb-5">
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-ink">
          {LANDING_CONTENT.form.title}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
          {LANDING_CONTENT.form.subtitle}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Campo honeypot anti-spam oculto */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="company_website">Website</label>
          <input
            id="company_website"
            name="company_website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        {/* 1. Nome completo */}
        <div>
          <label
            htmlFor="lead-nome"
            className="block text-[13px] font-semibold tracking-wide text-ink mb-1.5"
          >
            {LANDING_CONTENT.form.fields.nameLabel}
            <span className="text-crimson ml-0.5" aria-hidden="true">*</span>
          </label>
          <input
            id="lead-nome"
            name="nome"
            type="text"
            autoComplete="name"
            required
            value={nome}
            onFocus={handleFirstInteraction}
            onChange={(e) => {
              handleFirstInteraction();
              setNome(e.target.value);
              if (errors.nome) setErrors((prev) => ({ ...prev, nome: undefined }));
            }}
            placeholder={LANDING_CONTENT.form.fields.namePlaceholder}
            aria-invalid={Boolean(errors.nome)}
            aria-describedby={errors.nome ? "lead-nome-error" : undefined}
            className={`w-full rounded-[10px] border bg-offwhite/55 px-4 py-3 text-base text-ink placeholder:text-ink-subtle/80 transition-colors focus:bg-white focus:outline-none ${
              errors.nome
                ? "border-crimson focus:border-crimson"
                : "border-ink/15 focus:border-burgundy"
            }`}
          />
          {errors.nome && (
            <p id="lead-nome-error" className="mt-1.5 text-xs font-medium text-crimson">
              {errors.nome}
            </p>
          )}
        </div>

        {/* 2. WhatsApp com DDD */}
        <div>
          <label
            htmlFor="lead-whatsapp"
            className="block text-[13px] font-semibold tracking-wide text-ink mb-1.5"
          >
            {LANDING_CONTENT.form.fields.whatsappLabel}
            <span className="text-crimson ml-0.5" aria-hidden="true">*</span>
          </label>
          <input
            id="lead-whatsapp"
            name="whatsapp"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            required
            value={whatsapp}
            onFocus={handleFirstInteraction}
            onChange={handlePhoneChange}
            placeholder={LANDING_CONTENT.form.fields.whatsappPlaceholder}
            aria-invalid={Boolean(errors.whatsapp)}
            aria-describedby={errors.whatsapp ? "lead-whatsapp-error" : undefined}
            className={`w-full rounded-[10px] border bg-offwhite/55 px-4 py-3 text-base text-ink placeholder:text-ink-subtle/80 transition-colors focus:bg-white focus:outline-none ${
              errors.whatsapp
                ? "border-crimson focus:border-crimson"
                : "border-ink/15 focus:border-burgundy"
            }`}
          />
          {errors.whatsapp && (
            <p id="lead-whatsapp-error" className="mt-1.5 text-xs font-medium text-crimson">
              {errors.whatsapp}
            </p>
          )}
        </div>

        {/* 3. Faixa de investimento (cards selecionáveis) */}
        <fieldset>
          <legend className="block text-[13px] font-semibold tracking-wide text-ink mb-2">
            {LANDING_CONTENT.form.fields.investmentLabel}
            <span className="text-crimson ml-0.5" aria-hidden="true">*</span>
          </legend>
          <div className="grid grid-cols-1 gap-2" role="radiogroup">
            {INVESTMENT_OPTIONS.map((option) => {
              const selected = faixaInvestimento === option.value;
              return (
                <label
                  key={option.id}
                  className={`flex items-center justify-between rounded-[10px] border px-4 py-3 text-sm font-medium transition-all cursor-pointer select-none ${
                    selected
                      ? "border-burgundy bg-burgundy/[0.06] text-burgundy shadow-[inset_0_0_0_1px_#5A0F0A]"
                      : "border-ink/15 bg-offwhite/45 text-ink hover:border-ink/30 hover:bg-offwhite"
                  }`}
                >
                  <input
                    type="radio"
                    name="faixa_investimento"
                    value={option.value}
                    checked={selected}
                    onChange={() => handleInvestmentChange(option.value)}
                    className="sr-only"
                  />
                  <span>{option.label}</span>
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${
                      selected
                        ? "border-burgundy bg-burgundy text-white"
                        : "border-ink/25 bg-white"
                    }`}
                    aria-hidden="true"
                  >
                    {selected && <CheckIcon className="w-3 h-3" />}
                  </span>
                </label>
              );
            })}
          </div>
          {errors.faixa_investimento && (
            <p className="mt-1.5 text-xs font-medium text-crimson">
              {errors.faixa_investimento}
            </p>
          )}
        </fieldset>

        {/* Consentimento LGPD */}
        <div>
          <label className="flex items-start gap-2.5 cursor-pointer text-xs leading-relaxed text-ink-muted">
            <input
              type="checkbox"
              name="consentimento_contato"
              checked={consentimento}
              onChange={(e) => {
                handleFirstInteraction();
                setConsentimento(e.target.checked);
                if (errors.consentimento_contato) {
                  setErrors((prev) => ({
                    ...prev,
                    consentimento_contato: undefined,
                  }));
                }
              }}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-ink/30 accent-burgundy cursor-pointer"
            />
            <span>
              {LANDING_CONTENT.form.consentText}{" "}
              <Link
                href={privacyHref}
                className="font-semibold text-burgundy underline underline-offset-2 hover:text-crimson"
              >
                {LANDING_CONTENT.form.privacyLinkText}
              </Link>
              .
            </span>
          </label>
          {errors.consentimento_contato && (
            <p className="mt-1 text-xs font-medium text-crimson">
              {errors.consentimento_contato}
            </p>
          )}
        </div>

        {/* Feedback de erro / sucesso */}
        {serverError && (
          <div
            role="alert"
            className="rounded-[10px] border border-crimson/30 bg-crimson/[0.07] px-3.5 py-2.5 text-xs leading-relaxed font-medium text-burgundy"
          >
            {serverError}
          </div>
        )}

        {successMessage && (
          <div
            role="status"
            className="rounded-[10px] border border-emerald-700/25 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-900"
          >
            {successMessage}
          </div>
        )}

        {/* Botão principal */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="group flex w-full items-center justify-center gap-2.5 rounded-[10px] bg-crimson px-6 py-4 text-[13px] sm:text-sm font-semibold tracking-[0.1em] uppercase text-white shadow-[0_14px_30px_-10px_rgba(179,37,28,0.6)] transition-all duration-200 hover:bg-crimson-hover disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <span
                className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
                aria-hidden="true"
              />
              <span>{LANDING_CONTENT.form.submittingButton}</span>
            </>
          ) : (
            <>
              <span>{LANDING_CONTENT.form.submitButton}</span>
              <ArrowRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </>
          )}
        </button>

        {/* Microcopy abaixo do botão */}
        <p className="flex items-start justify-center gap-1.5 text-center text-[11.5px] leading-relaxed text-ink-subtle">
          <LockIcon className="w-3.5 h-3.5 shrink-0 mt-0.5 text-ink-subtle" />
          <span>{LANDING_CONTENT.form.microcopy}</span>
        </p>
      </form>
    </div>
  );
}
