import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMetaCapiRequestBody,
  extractClientIp,
  validateMetaEventInput,
} from './metaCapi.ts';

test('validateMetaEventInput accepts valid InitiateCheckout payload and rejects invalid inputs', () => {
  const valid = validateMetaEventInput({
    eventName: 'InitiateCheckout',
    eventId: 'ic_1700000000_abc123',
    eventSourceUrl: 'https://raizesdafe.vercel.app/?vista=oferta',
    value: 37,
    currency: 'brl',
    contentName: 'Oferta Completa com Bônus',
    contentId: 'complete',
    fbp: 'fb.1.1700000000.12345',
  });

  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.data.currency, 'BRL');
    assert.equal(valid.data.value, 37);
    assert.equal(valid.data.eventId, 'ic_1700000000_abc123');
  }

  const badEvent = validateMetaEventInput({
    eventName: 'ArbitraryEvent',
    eventId: 'ic_1234',
    eventSourceUrl: 'https://raizesdafe.vercel.app',
    value: 37,
  });
  assert.equal(badEvent.ok, false);

  const badUrl = validateMetaEventInput({
    eventName: 'InitiateCheckout',
    eventId: 'ic_1234',
    eventSourceUrl: 'javascript:alert(1)',
    value: 37,
  });
  assert.equal(badUrl.ok, false);
});

test('buildMetaCapiRequestBody preserves matching event_id and user_data for Meta deduplication', () => {
  const body = buildMetaCapiRequestBody(
    {
      eventName: 'InitiateCheckout',
      eventId: 'ic_dedup_999',
      eventSourceUrl: 'https://raizesdafe.vercel.app/?vista=oferta',
      value: 27,
      currency: 'BRL',
      contentName: 'Oferta Simples',
      contentId: 'simple',
      fbp: 'fb.1.1700000000.555',
      fbc: 'fb.1.1700000000.IwARtest',
    },
    '203.0.113.10',
    'Mozilla/5.0 Test',
    1700000000,
  );

  assert.equal(body.data.length, 1);
  assert.equal(body.data[0].event_id, 'ic_dedup_999');
  assert.equal(body.data[0].event_name, 'InitiateCheckout');
  assert.equal(body.data[0].action_source, 'website');
  assert.equal(body.data[0].user_data.client_ip_address, '203.0.113.10');
  assert.equal(body.data[0].user_data.fbp, 'fb.1.1700000000.555');
  assert.equal(body.data[0].custom_data.value, 27);
  assert.equal(body.data[0].custom_data.currency, 'BRL');
});

test('extractClientIp extracts first public forwarded IP and skips loopback', () => {
  assert.equal(
    extractClientIp({ 'x-forwarded-for': '198.51.100.2, 10.0.0.1' }, '127.0.0.1'),
    '198.51.100.2',
  );
  assert.equal(extractClientIp({}, '::ffff:127.0.0.1'), undefined);
});
