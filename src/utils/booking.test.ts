import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppBookingUrl,
  formatPhoneDisplay,
  toAlgerianWhatsAppNumber,
  validateBookingForm,
  type BookingFormData,
} from './booking';

test('formatPhoneDisplay formats 10-digit local numbers cleanly', () => {
  assert.equal(formatPhoneDisplay('0791056044'), '0791 05 60 44');
  assert.equal(formatPhoneDisplay('0663864751'), '0663 86 47 51');
});

test('toAlgerianWhatsAppNumber converts local 0-prefix to 213 country code', () => {
  assert.equal(toAlgerianWhatsAppNumber('0791056044'), '213791056044');
  assert.equal(toAlgerianWhatsAppNumber('0663 86 47 51'), '213663864751');
  assert.equal(toAlgerianWhatsAppNumber('+213791056044'), '213791056044');
});

test('validateBookingForm rejects empty required fields and past dates', () => {
  const invalid: BookingFormData = {
    customerName: 'A',
    phoneNumber: '123',
    serviceName: '',
    date: '2026-12-01',
    time: '',
    locationMode: 'Studio',
    message: '',
  };

  const errors = validateBookingForm(invalid, '2026-12-02');
  assert.ok(errors.customerName);
  assert.ok(errors.phoneNumber);
  assert.ok(errors.serviceName);
  assert.ok(errors.date);
  assert.ok(errors.time);
});

test('validateBookingForm passes for valid future appointment request', () => {
  const valid: BookingFormData = {
    customerName: 'Yacine Benali',
    phoneNumber: '0791056044',
    serviceName: "Men's Haircut",
    date: '2026-12-05',
    time: '16:00',
    locationMode: 'At-Home (Déplacement à domicile)',
    message: 'Low taper fade please',
  };

  const errors = validateBookingForm(valid, '2026-12-02');
  assert.deepEqual(errors, {});
});

test('buildWhatsAppBookingMessage includes selected service, date, time, and never claims automatic confirmation', () => {
  const data: BookingFormData = {
    customerName: 'Karim',
    phoneNumber: '0663864751',
    serviceName: 'At-Home Barber Service',
    date: '2026-12-06',
    time: '18:00',
    locationMode: 'At-Home (Déplacement à domicile)',
    message: 'Near Hydra',
  };

  const msg = buildWhatsAppBookingMessage(data);
  assert.match(msg, /At-Home Barber Service/);
  assert.match(msg, /2026-12-06/);
  assert.match(msg, /18:00/);
  assert.match(msg, /Near Hydra/);
  assert.match(msg, /if this slot is available/i);
});

test('buildWhatsAppBookingUrl generates valid wa.me link targeting shop phone', () => {
  const data: BookingFormData = {
    customerName: 'Karim',
    phoneNumber: '0663864751',
    serviceName: "Men's Haircut",
    date: '2026-12-06',
    time: '14:00',
    locationMode: 'Studio',
    message: '',
  };

  const url = buildWhatsAppBookingUrl('0791056044', data);
  assert.ok(url.startsWith('https://wa.me/213791056044?text='));
  assert.ok(decodeURIComponent(url).includes("Men's Haircut"));
});
