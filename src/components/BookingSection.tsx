import { useEffect, useState, type FormEvent, type RefObject } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, RotateCcw } from 'lucide-react';
import {
  BARBER_SERVICES,
  PREFERRED_TIME_SLOTS,
  SHOP_CONFIG,
} from '../data/shopData';
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppBookingUrl,
  getTodayIsoDate,
  validateBookingForm,
  type BookingFormData,
  type BookingValidationErrors,
} from '../utils/booking';

interface BookingSectionProps {
  selectedService: string;
  onServiceChange: (serviceName: string) => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

export function BookingSection({
  selectedService,
  onServiceChange,
  nameInputRef,
}: BookingSectionProps) {
  const todayIso = getTodayIsoDate();

  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [locationMode, setLocationMode] = useState<
    'Studio' | 'At-Home (Déplacement à domicile)'
  >('Studio');
  const [date, setDate] = useState(todayIso);
  const [time, setTime] = useState(PREFERRED_TIME_SLOTS[4]); // 15:00 default
  const [message, setMessage] = useState('');
  const [targetPhoneId, setTargetPhoneId] = useState<string>(SHOP_CONFIG.phones[0].id);

  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [submittedRequest, setSubmittedRequest] = useState<{
    data: BookingFormData;
    whatsappUrl: string;
    whatsappMessage: string;
    targetDisplay: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedService === 'At-Home Barber Service') {
      setLocationMode('At-Home (Déplacement à domicile)');
    }
  }, [selectedService]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData: BookingFormData = {
      customerName,
      phoneNumber,
      serviceName: selectedService,
      date,
      time,
      locationMode,
      message,
    };

    const validationErrors = validateBookingForm(formData, todayIso);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const targetLine =
      SHOP_CONFIG.phones.find((p) => p.id === targetPhoneId) ?? SHOP_CONFIG.phones[0];

    const whatsappMessage = buildWhatsAppBookingMessage(formData);
    const whatsappUrl = buildWhatsAppBookingUrl(targetLine.raw, formData);

    setSubmittedRequest({
      data: formData,
      whatsappUrl,
      whatsappMessage,
      targetDisplay: targetLine.display,
    });
    setCopied(false);
  };

  const handleCopyMessage = async () => {
    if (!submittedRequest) return;
    try {
      await navigator.clipboard.writeText(submittedRequest.whatsappMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="booking"
      className="border-t border-white/10 bg-[#101216] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#C4A468]">
              Appointment Request
            </p>
            <h2
              className="mt-2 font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-tight tracking-tight text-[#F5F2ED]"
              style={{ textWrap: 'balance' }}
            >
              Reserve Your Chair or Home Session
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A8A6A1]">
              Select your service, preferred date, and time below. Submitting prepares a direct
              WhatsApp message to {SHOP_CONFIG.brandName} so we can confirm your exact slot.
            </p>

            <div className="mt-8 rounded-xl border border-white/10 bg-[#14161A] p-6">
              <div className="flex items-center gap-3.5">
                <img
                  src={SHOP_CONFIG.logoSrc}
                  alt="Wavy Barber Shop emblem"
                  className="h-11 w-11 rounded-full object-cover border border-white/10"
                />
                <div>
                  <p className="font-display text-base font-semibold text-[#F5F2ED]">
                    {SHOP_CONFIG.brandName}
                  </p>
                  <p className="text-xs text-[#A8A6A1]">
                    Direct WhatsApp Booking · {SHOP_CONFIG.ownerHandle}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3 border-t border-white/10 pt-5 text-sm">
                {SHOP_CONFIG.phones.map((phone) => (
                  <div
                    key={phone.id}
                    className="flex items-center justify-between text-[#D0CEC9]"
                  >
                    <span className="text-xs text-[#A8A6A1]">{phone.label}</span>
                    <span className="font-medium tabular-nums">{phone.display}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Booking Form / Confirmation Card */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-white/10 bg-[#14161A] p-6 sm:p-8">
              {!submittedRequest ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Customer Name & Phone */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-medium text-[#D0CEC9]"
                      >
                        Customer Name *
                      </label>
                      <input
                        ref={nameInputRef}
                        id="booking-name"
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => {
                          setCustomerName(e.target.value);
                          if (errors.customerName) {
                            setErrors((prev) => ({ ...prev, customerName: undefined }));
                          }
                        }}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.customerName)}
                        aria-describedby={errors.customerName ? 'booking-name-error' : undefined}
                        className="mt-2 w-full rounded-lg border border-white/15 bg-[#0B0C0E] px-4 py-3 text-sm text-[#F5F2ED] placeholder:text-[#787672] focus:border-[#00A8E8] focus:outline-none min-h-[44px]"
                      />
                      {errors.customerName && (
                        <p id="booking-name-error" className="mt-1.5 text-xs text-rose-400">
                          {errors.customerName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-medium text-[#D0CEC9]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        value={phoneNumber}
                        onChange={(e) => {
                          setPhoneNumber(e.target.value);
                          if (errors.phoneNumber) {
                            setErrors((prev) => ({ ...prev, phoneNumber: undefined }));
                          }
                        }}
                        placeholder="e.g. 0791 05 60 44"
                        aria-invalid={Boolean(errors.phoneNumber)}
                        aria-describedby={errors.phoneNumber ? 'booking-phone-error' : undefined}
                        className="mt-2 w-full rounded-lg border border-white/15 bg-[#0B0C0E] px-4 py-3 text-sm text-[#F5F2ED] placeholder:text-[#787672] focus:border-[#00A8E8] focus:outline-none tabular-nums min-h-[44px]"
                      />
                      {errors.phoneNumber && (
                        <p id="booking-phone-error" className="mt-1.5 text-xs text-rose-400">
                          {errors.phoneNumber}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Desired Service */}
                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-xs font-medium text-[#D0CEC9]"
                    >
                      Desired Service *
                    </label>
                    <select
                      id="booking-service"
                      value={selectedService}
                      onChange={(e) => {
                        onServiceChange(e.target.value);
                        if (errors.serviceName) {
                          setErrors((prev) => ({ ...prev, serviceName: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.serviceName)}
                      aria-describedby={errors.serviceName ? 'booking-service-error' : undefined}
                      className="mt-2 w-full rounded-lg border border-white/15 bg-[#0B0C0E] px-4 py-3 text-sm text-[#F5F2ED] focus:border-[#00A8E8] focus:outline-none min-h-[44px]"
                    >
                      {BARBER_SERVICES.map((service) => (
                        <option key={service.id} value={service.name}>
                          {service.number}. {service.name} ({service.subtitle})
                        </option>
                      ))}
                    </select>
                    {errors.serviceName && (
                      <p id="booking-service-error" className="mt-1.5 text-xs text-rose-400">
                        {errors.serviceName}
                      </p>
                    )}
                  </div>

                  {/* Studio vs At-Home Toggle */}
                  <div>
                    <span className="block text-xs font-medium text-[#D0CEC9]">
                      Appointment Location
                    </span>
                    <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {(['Studio', 'At-Home (Déplacement à domicile)'] as const).map((mode) => {
                        const active = locationMode === mode;
                        return (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => setLocationMode(mode)}
                            aria-pressed={active}
                            className={`rounded-lg border px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors min-h-[44px] ${
                              active
                                ? 'border-[#00A8E8] bg-[#00A8E8]/15 text-[#F5F2ED]'
                                : 'border-white/15 bg-[#0B0C0E] text-[#A8A6A1] hover:text-[#F5F2ED]'
                            }`}
                          >
                            {mode}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Date & Time */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-xs font-medium text-[#D0CEC9]"
                      >
                        Appointment Date *
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        required
                        min={todayIso}
                        value={date}
                        onChange={(e) => {
                          setDate(e.target.value);
                          if (errors.date) {
                            setErrors((prev) => ({ ...prev, date: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.date)}
                        aria-describedby={errors.date ? 'booking-date-error' : undefined}
                        className="mt-2 w-full rounded-lg border border-white/15 bg-[#0B0C0E] px-4 py-3 text-sm text-[#F5F2ED] focus:border-[#00A8E8] focus:outline-none tabular-nums min-h-[44px]"
                      />
                      {errors.date && (
                        <p id="booking-date-error" className="mt-1.5 text-xs text-rose-400">
                          {errors.date}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-time"
                        className="block text-xs font-medium text-[#D0CEC9]"
                      >
                        Preferred Time *
                      </label>
                      <select
                        id="booking-time"
                        value={time}
                        onChange={(e) => {
                          setTime(e.target.value);
                          if (errors.time) {
                            setErrors((prev) => ({ ...prev, time: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.time)}
                        aria-describedby={errors.time ? 'booking-time-error' : undefined}
                        className="mt-2 w-full rounded-lg border border-white/15 bg-[#0B0C0E] px-4 py-3 text-sm text-[#F5F2ED] focus:border-[#00A8E8] focus:outline-none tabular-nums min-h-[44px]"
                      >
                        {PREFERRED_TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {errors.time && (
                        <p id="booking-time-error" className="mt-1.5 text-xs text-rose-400">
                          {errors.time}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* WhatsApp Line Selection */}
                  <div>
                    <label
                      htmlFor="booking-target-line"
                      className="block text-xs font-medium text-[#D0CEC9]"
                    >
                      Send WhatsApp Request To
                    </label>
                    <select
                      id="booking-target-line"
                      value={targetPhoneId}
                      onChange={(e) => setTargetPhoneId(e.target.value)}
                      className="mt-2 w-full rounded-lg border border-white/15 bg-[#0B0C0E] px-4 py-3 text-sm text-[#F5F2ED] focus:border-[#00A8E8] focus:outline-none tabular-nums min-h-[44px]"
                    >
                      {SHOP_CONFIG.phones.map((phone) => (
                        <option key={phone.id} value={phone.id}>
                          {phone.label} — {phone.display}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Optional Message */}
                  <div>
                    <label
                      htmlFor="booking-message"
                      className="block text-xs font-medium text-[#D0CEC9]"
                    >
                      Optional Message (haircut notes, neighborhood for at-home visit)
                    </label>
                    <textarea
                      id="booking-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="e.g. Taper fade + trim on top, or location details for home service"
                      className="mt-2 w-full rounded-lg border border-white/15 bg-[#0B0C0E] px-4 py-3 text-sm text-[#F5F2ED] placeholder:text-[#787672] focus:border-[#00A8E8] focus:outline-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#00A8E8] px-6 py-3.5 text-sm sm:text-base font-semibold text-[#071117] hover:bg-[#33BCFF] transition-colors duration-150 min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F2ED]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Book Your Appointment</span>
                    </button>
                    <p className="mt-3 text-center text-xs text-[#A8A6A1]">
                      Appointments are confirmed directly with the barber via WhatsApp — not automatically booked.
                    </p>
                  </div>
                </form>
              ) : (
                <div className="space-y-6" data-testid="booking-summary">
                  <div>
                    <p className="text-xs font-medium text-[#C4A468]">
                      Pending Confirmation via WhatsApp
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold text-[#F5F2ED]">
                      Your Request Is Ready to Send
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#D0CEC9]">
                      Your appointment is not confirmed until you send this request and{' '}
                      {SHOP_CONFIG.brandName} confirms slot availability on WhatsApp ({submittedRequest.targetDisplay}).
                    </p>
                  </div>

                  <div className="rounded-lg border border-white/10 bg-[#0B0C0E] p-4">
                    <p className="text-xs font-medium text-[#A8A6A1]">Prepared WhatsApp Message</p>
                    <pre className="mt-2 whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#F5F2ED]">
                      {submittedRequest.whatsappMessage}
                    </pre>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={submittedRequest.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#00A8E8] px-5 py-3.5 text-sm font-semibold text-[#071117] hover:bg-[#33BCFF] transition-colors min-h-[44px]"
                    >
                      <span>Send Request on WhatsApp</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#1B1E24] px-4 py-3 text-sm font-medium text-[#F5F2ED] hover:border-white/35 transition-colors min-h-[44px]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmittedRequest(null)}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-transparent px-4 py-3 text-sm font-medium text-[#A8A6A1] hover:text-[#F5F2ED] transition-colors min-h-[44px]"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>Edit</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
