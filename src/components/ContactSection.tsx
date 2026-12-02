import { ArrowUpRight, Clock, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SHOP_CONFIG } from '../data/shopData';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="border-t border-white/10 bg-[#0B0C0E] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#C4A468]">
              Contact &amp; Location
            </p>
            <h2
              className="mt-2 font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-tight tracking-tight text-[#F5F2ED]"
              style={{ textWrap: 'balance' }}
            >
              Connect Directly With {SHOP_CONFIG.brandName}
            </h2>
            <p className="mt-3 text-base text-[#A8A6A1]">
              Reach us by phone, WhatsApp, or Instagram to schedule your studio cut or at-home barber session.
            </p>
          </div>

          <a
            href="#booking"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#00A8E8] px-6 py-3.5 text-sm font-semibold text-[#071117] hover:bg-[#33BCFF] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
          >
            <span>Visit Our Barbershop</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Phone & WhatsApp Card */}
          <div className="rounded-xl border border-white/10 bg-[#14161A] p-6">
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#C4A468]">
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Phone &amp; WhatsApp</span>
            </div>

            <div className="mt-5 space-y-4">
              {SHOP_CONFIG.phones.map((phone) => (
                <div key={phone.id} className="border-b border-white/10 pb-3.5 last:border-b-0 last:pb-0">
                  <p className="text-xs text-[#A8A6A1]">{phone.label}</p>
                  <a
                    href={phone.telHref}
                    className="mt-1 block font-display text-lg font-semibold text-[#F5F2ED] hover:text-[#00A8E8] transition-colors tabular-nums"
                  >
                    {phone.display}
                  </a>
                  <a
                    href={`https://wa.me/${phone.whatsappDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#00A8E8] hover:text-[#33BCFF]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Instagram & Social Card */}
          <div className="rounded-xl border border-white/10 bg-[#14161A] p-6">
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#C4A468]">
              <Instagram className="h-4 w-4" aria-hidden="true" />
              <span>Social Profiles</span>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <p className="text-xs text-[#A8A6A1]">Official Barbershop</p>
                <a
                  href={SHOP_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 font-display text-lg font-semibold text-[#F5F2ED] hover:text-[#00A8E8] transition-colors"
                >
                  <span>{SHOP_CONFIG.instagramHandle}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <p className="mt-1 text-xs text-[#A8A6A1]">{SHOP_CONFIG.followerSummary}</p>
              </div>

              <div className="border-t border-white/10 pt-3.5">
                <p className="text-xs text-[#A8A6A1]">Owner / Barber</p>
                <a
                  href={SHOP_CONFIG.ownerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-[#F5F2ED] hover:text-[#00A8E8] transition-colors"
                >
                  <span>{SHOP_CONFIG.ownerHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="border-t border-white/10 pt-3.5">
                <p className="text-xs text-[#A8A6A1]">Facebook</p>
                <p className="mt-1 text-xs text-[#787672]">
                  {SHOP_CONFIG.facebookUrl ?? 'Facebook page link not yet added'}
                </p>
              </div>
            </div>
          </div>

          {/* Location Card (Honest editable placeholder) */}
          <div className="rounded-xl border border-white/10 bg-[#14161A] p-6">
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#C4A468]">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Location &amp; Mobility</span>
            </div>

            <div className="mt-5 space-y-3">
              <p className="font-display text-base font-semibold text-[#F5F2ED]">
                Studio &amp; At-Home Service
              </p>
              <p className="text-sm leading-relaxed text-[#A8A6A1]">
                {SHOP_CONFIG.addressPlaceholder}
              </p>
              <p className="text-xs text-[#D0CEC9]">
                Mobile service available: <span className="font-medium text-[#F5F2ED]">Déplacement à domicile</span>
              </p>
              {SHOP_CONFIG.googleMapsUrl ? (
                <a
                  href={SHOP_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#00A8E8] hover:text-[#33BCFF]"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <p className="text-xs text-[#787672]">
                  Google Maps pin can be linked once studio street address is configured.
                </p>
              )}
            </div>
          </div>

          {/* Opening Hours Card (Honest editable placeholder) */}
          <div className="rounded-xl border border-white/10 bg-[#14161A] p-6">
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#C4A468]">
              <Clock className="h-4 w-4" aria-hidden="true" />
              <span>Opening Hours</span>
            </div>

            <div className="mt-5 space-y-3">
              <p className="font-display text-base font-semibold text-[#F5F2ED]">
                By Appointment
              </p>
              <p className="text-sm leading-relaxed text-[#A8A6A1]">
                {SHOP_CONFIG.openingHoursPlaceholder}
              </p>
              <p className="border-t border-white/10 pt-3 text-xs text-[#787672]">
                Daily schedule configurable in shop settings before publishing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
