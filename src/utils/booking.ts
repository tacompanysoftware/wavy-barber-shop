export interface BookingFormData {
  customerName: string;
  phoneNumber: string;
  serviceName: string;
  date: string;
  time: string;
  locationMode: 'Studio' | 'At-Home (Déplacement à domicile)';
  message: string;
}

export interface BookingValidationErrors {
  customerName?: string;
  phoneNumber?: string;
  serviceName?: string;
  date?: string;
  time?: string;
}

export function formatPhoneDisplay(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10 && digits.startsWith('0')) {
    return `${digits.slice(0, 4)} ${digits.slice(4, 6)} ${digits.slice(6, 8)} ${digits.slice(8, 10)}`;
  }
  return raw.trim();
}

export function toAlgerianWhatsAppNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('213')) {
    return digits;
  }
  if (digits.startsWith('0') && digits.length >= 9) {
    return `213${digits.slice(1)}`;
  }
  return digits;
}

export function getTodayIsoDate(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function validateBookingForm(
  data: BookingFormData,
  todayIso: string = getTodayIsoDate()
): BookingValidationErrors {
  const errors: BookingValidationErrors = {};

  const trimmedName = data.customerName.trim();
  if (trimmedName.length < 2) {
    errors.customerName = 'Please enter your full name (at least 2 characters).';
  }

  const phoneDigits = data.phoneNumber.replace(/\D/g, '');
  if (phoneDigits.length < 8) {
    errors.phoneNumber = 'Please enter a valid phone number (at least 8 digits).';
  }

  if (!data.serviceName.trim()) {
    errors.serviceName = 'Please select a barber service.';
  }

  if (!data.date.trim()) {
    errors.date = 'Please select your preferred appointment date.';
  } else if (data.date < todayIso) {
    errors.date = 'Please choose today or a future date.';
  }

  if (!data.time.trim()) {
    errors.time = 'Please select a preferred time.';
  }

  return errors;
}

export function buildWhatsAppBookingMessage(data: BookingFormData): string {
  const lines = [
    'Hello Wavy Barber Shop, I would like to request an appointment:',
    `• Name: ${data.customerName.trim()}`,
    `• Phone: ${data.phoneNumber.trim()}`,
    `• Service: ${data.serviceName.trim()}`,
    `• Appointment Type: ${data.locationMode}`,
    `• Preferred Date: ${data.date}`,
    `• Preferred Time: ${data.time}`,
  ];

  const note = data.message.trim();
  if (note) {
    lines.push(`• Note: ${note}`);
  }

  lines.push('Please let me know if this slot is available.');
  return lines.join('\n');
}

export function buildWhatsAppBookingUrl(
  targetPhoneRaw: string,
  data: BookingFormData
): string {
  const waDigits = toAlgerianWhatsAppNumber(targetPhoneRaw);
  const message = encodeURIComponent(buildWhatsAppBookingMessage(data));
  return `https://wa.me/${waDigits}?text=${message}`;
}
