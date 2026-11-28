import crypto from 'node:crypto';
import type { IncomingHttpHeaders } from 'node:http';

export const DEFAULT_META_PIXEL_ID = '1526964902613686';

export interface IncomingMetaEventBody {
  eventName?: unknown;
  eventId?: unknown;
  eventSourceUrl?: unknown;
  value?: unknown;
  currency?: unknown;
  contentName?: unknown;
  contentId?: unknown;
  fbp?: unknown;
  fbc?: unknown;
}

export interface ValidatedMetaEvent {
  eventName: 'InitiateCheckout';
  eventId: string;
  eventSourceUrl: string;
  value: number;
  currency: string;
  contentName: string;
  contentId: string;
  fbp?: string;
  fbc?: string;
}

const ALLOWED_EVENTS = new Set(['InitiateCheckout']);
const EVENT_ID_RE = /^[A-Za-z0-9_-]{4,128}$/;
const CURRENCY_RE = /^[A-Z]{3}$/;

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

export function validateMetaEventInput(
  raw: unknown,
): { ok: true; data: ValidatedMetaEvent } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Invalid JSON payload' };
  }

  const body = raw as IncomingMetaEventBody;
  const eventName = sanitizeText(body.eventName, 40);
  if (!ALLOWED_EVENTS.has(eventName)) {
    return { ok: false, error: 'Unsupported eventName' };
  }

  const eventId = sanitizeText(body.eventId, 128);
  if (!EVENT_ID_RE.test(eventId)) {
    return { ok: false, error: 'Invalid eventId' };
  }

  const rawUrl = sanitizeText(body.eventSourceUrl, 2048);
  let eventSourceUrl = '';
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return { ok: false, error: 'Invalid eventSourceUrl protocol' };
    }
    eventSourceUrl = parsed.toString();
  } catch {
    return { ok: false, error: 'Invalid eventSourceUrl' };
  }

  const numericValue = typeof body.value === 'number' ? body.value : Number(body.value);
  if (!Number.isFinite(numericValue) || numericValue < 0 || numericValue > 100000) {
    return { ok: false, error: 'Invalid value' };
  }

  const rawCurrency = sanitizeText(body.currency, 10).toUpperCase() || 'BRL';
  const currency = CURRENCY_RE.test(rawCurrency) ? rawCurrency : 'BRL';
  const contentName = sanitizeText(body.contentName, 200) || 'Raízes da Fé';
  const contentId = sanitizeText(body.contentId, 80) || 'offer';
  const fbp = sanitizeText(body.fbp, 256) || undefined;
  const fbc = sanitizeText(body.fbc, 256) || undefined;

  return {
    ok: true,
    data: {
      eventName: 'InitiateCheckout',
      eventId,
      eventSourceUrl,
      value: Math.round(numericValue * 100) / 100,
      currency,
      contentName,
      contentId,
      fbp,
      fbc,
    },
  };
}

export function extractClientIp(
  headers: IncomingHttpHeaders,
  remoteAddress?: string,
): string | undefined {
  const forwarded = headers['x-forwarded-for'];
  const firstForwarded = Array.isArray(forwarded)
    ? forwarded[0]
    : typeof forwarded === 'string'
      ? forwarded.split(',')[0]
      : '';
  const candidate = (firstForwarded || remoteAddress || '').trim().replace(/^::ffff:/, '');
  if (!candidate || candidate === '127.0.0.1' || candidate === '::1') {
    return undefined;
  }
  return candidate;
}

export function buildMetaCapiRequestBody(
  event: ValidatedMetaEvent,
  clientIp?: string,
  userAgent?: string,
  eventTimeSeconds = Math.floor(Date.now() / 1000),
) {
  const userData: Record<string, string> = {};
  if (clientIp) userData.client_ip_address = clientIp;
  if (userAgent) userData.client_user_agent = userAgent;
  if (event.fbp) userData.fbp = event.fbp;
  if (event.fbc) userData.fbc = event.fbc;
  if (Object.keys(userData).length === 0) {
    userData.external_id = crypto.createHash('sha256').update(event.eventId).digest('hex');
  }

  return {
    data: [
      {
        event_name: event.eventName,
        event_time: eventTimeSeconds,
        event_id: event.eventId,
        event_source_url: event.eventSourceUrl,
        action_source: 'website',
        user_data: userData,
        custom_data: {
          currency: event.currency,
          value: event.value,
          content_name: event.contentName,
          content_ids: [event.contentId],
          content_type: 'product',
          num_items: 1,
        },
      },
    ],
  };
}

export async function processMetaCapiEvent(
  rawBody: unknown,
  headers: IncomingHttpHeaders,
  remoteAddress?: string,
): Promise<{ status: number; payload: Record<string, unknown> }> {
  const validated = validateMetaEventInput(rawBody);
  if (!validated.ok) {
    return { status: 400, payload: { ok: false, error: validated.error } };
  }

  const pixelId = (process.env.META_PIXEL_ID || DEFAULT_META_PIXEL_ID).trim();
  const accessToken = (process.env.META_CAPI_ACCESS_TOKEN || '').trim();

  if (!accessToken) {
    return {
      status: 202,
      payload: {
        ok: false,
        configured: false,
        eventId: validated.data.eventId,
        message: 'META_CAPI_ACCESS_TOKEN not configured on server',
      },
    };
  }

  const userAgentHeader = headers['user-agent'];
  const userAgent = typeof userAgentHeader === 'string' ? userAgentHeader.slice(0, 512) : undefined;
  const clientIp = extractClientIp(headers, remoteAddress);
  const capiBody = buildMetaCapiRequestBody(validated.data, clientIp, userAgent);

  try {
    const response = await fetch(
      `https://graph.facebook.com/v21.0/${encodeURIComponent(pixelId)}/events`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...capiBody,
          access_token: accessToken,
        }),
      },
    );

    const result = (await response.json().catch(() => ({}))) as {
      events_received?: number;
      fbtrace_id?: string;
      error?: { message?: string };
    };

    if (!response.ok) {
      return {
        status: 502,
        payload: {
          ok: false,
          eventId: validated.data.eventId,
          error: result.error?.message || 'Meta Graph API rejected event',
        },
      };
    }

    return {
      status: 200,
      payload: {
        ok: true,
        eventId: validated.data.eventId,
        eventsReceived: result.events_received ?? 1,
      },
    };
  } catch {
    return {
      status: 502,
      payload: {
        ok: false,
        eventId: validated.data.eventId,
        error: 'Failed to reach Meta Graph API',
      },
    };
  }
}
