export const TRACKING_QUERY_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
  "gclid",
] as const;

export interface TrackingParams {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  fbclid: string;
  gclid: string;
  landing_page: string;
}

const STORAGE_KEY = "bodincision_tracking_params_v1";

const EMPTY_PARAMS: TrackingParams = {
  utm_source: "",
  utm_medium: "",
  utm_campaign: "",
  utm_content: "",
  utm_term: "",
  fbclid: "",
  gclid: "",
  landing_page: "",
};

export function captureTrackingParams(): TrackingParams {
  if (typeof window === "undefined") {
    return EMPTY_PARAMS;
  }

  let stored: Partial<TrackingParams> = {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      stored = JSON.parse(raw) as Partial<TrackingParams>;
    }
  } catch {
    stored = {};
  }

  const searchParams = new URLSearchParams(window.location.search);
  const next: TrackingParams = {
    utm_source: searchParams.get("utm_source") ?? stored.utm_source ?? "",
    utm_medium: searchParams.get("utm_medium") ?? stored.utm_medium ?? "",
    utm_campaign: searchParams.get("utm_campaign") ?? stored.utm_campaign ?? "",
    utm_content: searchParams.get("utm_content") ?? stored.utm_content ?? "",
    utm_term: searchParams.get("utm_term") ?? stored.utm_term ?? "",
    fbclid: searchParams.get("fbclid") ?? stored.fbclid ?? "",
    gclid: searchParams.get("gclid") ?? stored.gclid ?? "",
    landing_page: stored.landing_page || window.location.href,
  };

  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignora falhas de storage em modos privados restritos
  }

  return next;
}

export function getStoredTrackingParams(): TrackingParams {
  return captureTrackingParams();
}

export function appendTrackingParamsToPath(path: string): string {
  if (typeof window === "undefined") return path;
  const params = getStoredTrackingParams();
  const url = new URL(path, window.location.origin);

  for (const key of TRACKING_QUERY_KEYS) {
    const value = params[key];
    if (value && !url.searchParams.has(key)) {
      url.searchParams.set(key, value);
    }
  }

  return `${url.pathname}${url.search}`;
}
