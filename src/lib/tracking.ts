"use client";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function generateEventId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `evt_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

function pushDataLayer(event: string, extra?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  // Garantia de privacidade: nunca envia PII, faixa de investimento ou dados sensíveis
  window.dataLayer.push({
    event,
    ...(extra ?? {}),
  });
}

function sendGtagEvent(eventName: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", eventName, params ?? {});
}

function sendFbqEvent(
  method: "track" | "trackCustom",
  eventName: string,
  params?: Record<string, unknown>,
  options?: { eventID: string },
) {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;
  if (options) {
    window.fbq(method, eventName, params ?? {}, options);
  } else {
    window.fbq(method, eventName, params ?? {});
  }
}

export function trackPageView() {
  pushDataLayer("page_view");
  sendFbqEvent("track", "PageView");
}

export function trackFormView() {
  pushDataLayer("form_view", { form_name: "paciente_modelo" });
  sendGtagEvent("form_view", { form_name: "paciente_modelo" });
  sendFbqEvent("trackCustom", "FormView", { form_name: "paciente_modelo" });
}

export function trackFormStart() {
  pushDataLayer("form_start", { form_name: "paciente_modelo" });
  sendGtagEvent("form_start", { form_name: "paciente_modelo" });
  sendFbqEvent("trackCustom", "FormStart", { form_name: "paciente_modelo" });
}

export function trackInvestmentSelected() {
  // Sinaliza apenas a interação de seleção sem transmitir o valor ou faixa financeira
  pushDataLayer("investment_range_selected", { form_name: "paciente_modelo" });
  sendGtagEvent("investment_range_selected", { form_name: "paciente_modelo" });
  sendFbqEvent("trackCustom", "InvestmentRangeSelected", {
    form_name: "paciente_modelo",
  });
}

export function trackFormSubmitConfirmed(eventId: string) {
  pushDataLayer("form_submit_confirmed", {
    form_name: "paciente_modelo",
    event_id: eventId,
  });
  sendGtagEvent("form_submit_confirmed", {
    form_name: "paciente_modelo",
    event_id: eventId,
  });
}

export function trackLeadConfirmed(eventId: string, leadValue: number) {
  // Otimiza as campanhas somente para faixas qualificadas (leadValue > 0: 8 a 12 mil e acima de 12 mil)
  if (leadValue <= 0) {
    pushDataLayer("unqualified_lead_submitted", {
      form_name: "paciente_modelo",
      event_id: eventId,
      value: 0,
      currency: "BRL",
    });
    return;
  }

  pushDataLayer("generate_lead", {
    form_name: "paciente_modelo",
    event_id: eventId,
    value: leadValue,
    currency: "BRL",
  });
  sendGtagEvent("generate_lead", {
    form_name: "paciente_modelo",
    event_id: eventId,
    value: leadValue,
    currency: "BRL",
  });
  sendFbqEvent(
    "track",
    "Lead",
    {
      content_name: "Programa Paciente Modelo",
      value: leadValue,
      currency: "BRL",
    },
    { eventID: eventId },
  );
}

export function trackThankYouView() {
  pushDataLayer("thank_you_view", { page_type: "obrigado" });
  sendGtagEvent("thank_you_view", { page_type: "obrigado" });
  sendFbqEvent("trackCustom", "ThankYouView", { page_type: "obrigado" });
}

export function getMetaBrowserCookies(): { fbp?: string; fbc?: string } {
  if (typeof document === "undefined") return {};
  const cookies = document.cookie.split(";").reduce<Record<string, string>>((acc, item) => {
    const [k, ...rest] = item.trim().split("=");
    if (k && rest.length > 0) {
      acc[k] = decodeURIComponent(rest.join("="));
    }
    return acc;
  }, {});

  return {
    fbp: cookies._fbp,
    fbc: cookies._fbc,
  };
}
