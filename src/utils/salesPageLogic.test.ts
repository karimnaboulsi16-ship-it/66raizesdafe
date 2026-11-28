import test from 'node:test';
import assert from 'node:assert/strict';
import {
  OFFER_BASE_URL,
  OFFER_FEATURES,
  REASONS_DATA,
  buildExternalCheckoutUrl,
  buildHotmartCheckoutUrl,
  buildOfferUrl,
  formatCountdown,
  formatOfferDate,
  validateAccessForm,
} from './salesPageLogic';
import { BONUSES, FAQ_ITEMS, OFFER_PLANS, SAMPLE_BOOKS, SIX_LAYERS } from './offerPageData';
import { resetIcDebounceForTest, trackMetaInitiateCheckout } from './metaPixel';

test('REASONS_DATA contains all 5 editorial sections with Portuguese titles and image paths', () => {
  assert.equal(REASONS_DATA.length, 5);
  assert.equal(REASONS_DATA[0].id, 1);
  assert.equal(REASONS_DATA[4].id, 5);
  for (const reason of REASONS_DATA) {
    assert.ok(reason.title.length > 10);
    assert.ok(reason.body.length > 50);
    assert.ok(reason.imageSrc.startsWith('/src/assets/images/'));
  }
});

test('OFFER_FEATURES includes all 5 benefit bullets in Portuguese', () => {
  assert.equal(OFFER_FEATURES.length, 5);
  assert.ok(OFFER_FEATURES[0].text.includes('66 páginas'));
});

test('buildOfferUrl defaults utm_source to organic and preserves incoming tracking params', () => {
  const defaultUrl = buildOfferUrl(OFFER_BASE_URL, '');
  assert.equal(
    defaultUrl,
    'https://lasraicesdelafe.lovable.app/?utm_source=organic&utm_campaign=&utm_medium=&utm_content=&utm_term=&xcod=&sck=',
  );

  const customUrl = buildOfferUrl(
    OFFER_BASE_URL,
    '?utm_source=meta&utm_campaign=raices_pt&utm_medium=cpc',
  );
  const parsed = new URL(customUrl);
  assert.equal(parsed.searchParams.get('utm_source'), 'meta');
  assert.equal(parsed.searchParams.get('utm_campaign'), 'raices_pt');
  assert.equal(parsed.searchParams.get('utm_medium'), 'cpc');
});

test('buildHotmartCheckoutUrl builds checkout URL with off code and utm params', () => {
  const url = buildHotmartCheckoutUrl('9hwbgtr5', '?utm_source=ig');
  const parsed = new URL(url);
  assert.equal(parsed.searchParams.get('off'), '9hwbgtr5');
  assert.equal(parsed.searchParams.get('checkoutMode'), '10');
  assert.equal(parsed.searchParams.get('utm_source'), 'ig');
});

test('buildExternalCheckoutUrl forwards utm and fbclid params and skips internal vista param', () => {
  const url = buildExternalCheckoutUrl(
    'https://pay.wiapy.com/G-CKgJIMq2',
    '?vista=oferta&utm_source=meta&fbclid=IwAR123',
  );
  const parsed = new URL(url);
  assert.equal(parsed.origin + parsed.pathname, 'https://pay.wiapy.com/G-CKgJIMq2');
  assert.equal(parsed.searchParams.get('utm_source'), 'meta');
  assert.equal(parsed.searchParams.get('fbclid'), 'IwAR123');
  assert.equal(parsed.searchParams.get('vista'), null);
});

test('formatOfferDate and formatCountdown format dates and timer digits cleanly', () => {
  const formatted = formatOfferDate(new Date(2026, 10, 27));
  assert.equal(formatted, '27/11/2026');
  assert.deepEqual(formatCountdown(900), { minutes: '15', seconds: '00' });
  assert.deepEqual(formatCountdown(65), { minutes: '01', seconds: '05' });
  assert.deepEqual(formatCountdown(-5), { minutes: '00', seconds: '00' });
});

test('offerPageData includes complete samples, 6 layers, 3 bonuses, 3 plans, and 7 FAQs in Portuguese', () => {
  assert.equal(SAMPLE_BOOKS.length, 5);
  assert.equal(SIX_LAYERS.length, 6);
  assert.equal(BONUSES.length, 3);
  assert.equal(FAQ_ITEMS.length, 7);
  assert.equal(OFFER_PLANS.simple.priceLabel, 'R$ 27,00');
  assert.equal(OFFER_PLANS.medium.priceLabel, 'R$ 32,00');
  assert.equal(OFFER_PLANS.complete.priceLabel, 'R$ 37,00');
});

test('validateAccessForm rejects empty or invalid inputs and accepts valid data', () => {
  const invalid = validateAccessForm({ fullName: 'A', email: 'not-an-email' });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);

  const valid = validateAccessForm({ fullName: 'Maria Silva', email: 'maria@exemplo.com' });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('trackMetaInitiateCheckout generates eventId and enforces 1000ms click debounce', () => {
  resetIcDebounceForTest();
  const first = trackMetaInitiateCheckout(
    { planId: 'complete', planName: 'Oferta Completa com Bônus', value: 37 },
    5000,
  );
  assert.equal(first.fired, true);
  assert.ok(first.eventId && first.eventId.startsWith('ic_'));

  const burst = trackMetaInitiateCheckout(
    { planId: 'complete', planName: 'Oferta Completa com Bônus', value: 37 },
    5500,
  );
  assert.equal(burst.fired, false);
  assert.equal(burst.eventId, undefined);

  const afterCooldown = trackMetaInitiateCheckout(
    { planId: 'simple', planName: 'Oferta Simples', value: 27 },
    6100,
  );
  assert.equal(afterCooldown.fired, true);
  assert.notEqual(afterCooldown.eventId, first.eventId);
  resetIcDebounceForTest();
});
