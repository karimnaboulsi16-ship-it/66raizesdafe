export const META_PIXEL_ID = '1526964902613686';

type FbqFunction = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[];
  push?: unknown;
  loaded?: boolean;
  version?: string;
};

type TrackingWindow = Window & {
  fbq?: FbqFunction;
  _fbq?: FbqFunction;
  __metaPixelInited?: boolean;
  LowTrack?: {
    trackIC?: () => void;
    getFbp?: () => string;
    getFbc?: () => string;
  };
};

let lastIcTimestamp = 0;

function readCookie(name: string): string {
  if (typeof document === 'undefined') return '';
  const match = document.cookie.match(new RegExp(`(^| )${name}=([^;]+)`));
  return match ? decodeURIComponent(match[2]) : '';
}

export function getOrBuildFbp(): string {
  if (typeof window === 'undefined') return '';
  const w = window as TrackingWindow;
  const fromLt = w.LowTrack?.getFbp?.();
  if (fromLt) return fromLt;
  const fromCookie = readCookie('_fbp');
  if (fromCookie) return fromCookie;
  return `fb.1.${Date.now()}.${Math.floor(2147483647 * Math.random())}`;
}

export function getOrBuildFbc(searchString: string): string {
  if (typeof window !== 'undefined') {
    const w = window as TrackingWindow;
    const fromLt = w.LowTrack?.getFbc?.();
    if (fromLt) return fromLt;
  }
  const fromCookie = readCookie('_fbc');
  if (fromCookie) return fromCookie;
  const params = new URLSearchParams(
    searchString.startsWith('?') ? searchString.slice(1) : searchString,
  );
  const fbclid = params.get('fbclid')?.trim();
  if (!fbclid) return '';
  return `fb.1.${Date.now()}.${fbclid}`;
}

export function createMetaEventId(prefix = 'ic'): string {
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 12)
      : Math.random().toString(36).slice(2, 12);
  return `${prefix}_${Date.now()}_${rand}`;
}

export function ensureMetaFbqReady(fireFallbackPageView = false): FbqFunction | null {
  if (typeof window === 'undefined' || typeof document === 'undefined') return null;
  const w = window as TrackingWindow;

  if (typeof w.fbq === 'function') {
    return w.fbq;
  }

  const fbq: FbqFunction = function (...args: unknown[]) {
    if (fbq.callMethod) {
      fbq.callMethod(...args);
    } else {
      fbq.queue?.push(args);
    }
  };
  fbq.queue = [];
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  w.fbq = fbq;
  if (!w._fbq) w._fbq = fbq;

  if (!document.querySelector('script[src*="connect.facebook.net/en_US/fbevents.js"]')) {
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);
  }

  if (!w.__metaPixelInited) {
    w.__metaPixelInited = true;
    fbq('init', META_PIXEL_ID);
    if (fireFallbackPageView) {
      fbq('track', 'PageView');
    }
  }

  return fbq;
}

export interface InitiateCheckoutTrackParams {
  planId: string;
  planName: string;
  value: number;
  currency?: string;
}

export function trackMetaInitiateCheckout(
  params: InitiateCheckoutTrackParams,
  nowMs = Date.now(),
): { fired: boolean; eventId?: string } {
  if (nowMs - lastIcTimestamp < 1000) {
    return { fired: false };
  }
  lastIcTimestamp = nowMs;

  const eventId = createMetaEventId('ic');
  const currency = params.currency || 'BRL';

  const fbq = ensureMetaFbqReady(false);
  if (fbq) {
    fbq(
      'track',
      'InitiateCheckout',
      {
        content_name: params.planName,
        content_ids: [params.planId],
        content_type: 'product',
        value: params.value,
        currency,
        num_items: 1,
      },
      { eventID: eventId },
    );
  }

  if (typeof window !== 'undefined') {
    const w = window as TrackingWindow;
    w.LowTrack?.trackIC?.();

    const payload = JSON.stringify({
      eventName: 'InitiateCheckout',
      eventId,
      eventSourceUrl: window.location.href,
      value: params.value,
      currency,
      contentName: params.planName,
      contentId: params.planId,
      fbp: getOrBuildFbp(),
      fbc: getOrBuildFbc(window.location.search),
    });

    try {
      if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
        const blob = new Blob([payload], { type: 'application/json' });
        const queued = navigator.sendBeacon('/api/meta-event', blob);
        if (queued) return { fired: true, eventId };
      }
    } catch {
      // Fallback to keepalive fetch below.
    }

    try {
      void fetch('/api/meta-event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        keepalive: true,
      });
    } catch {
      // Never block user checkout navigation.
    }
  }

  return { fired: true, eventId };
}

export function resetIcDebounceForTest() {
  lastIcTimestamp = 0;
}
