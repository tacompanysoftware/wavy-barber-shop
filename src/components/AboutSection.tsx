import { SHOP_CONFIG } from '../data/shopData';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-white/10 bg-[#0B0C0E] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column: Brand Story & Detail Photo */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#C4A468]">
                About {SHOP_CONFIG.brandName}
              </p>
              <h2
                className="mt-3 font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-tight tracking-tight text-[#F5F2ED]"
                style={{ textWrap: 'balance' }}
              >
                More Than a Haircut. A Statement of Style.
              </h2>

              <p className="mt-5 text-base leading-relaxed text-[#D0CEC9]">
                Led by <span className="font-medium text-[#F5F2ED]">{SHOP_CONFIG.ownerHandle}</span>,{' '}
                {SHOP_CONFIG.brandName} brings contemporary men&apos;s grooming, sharp taper fades, and
                dedicated haircare together under one standard of discipline.
              </p>

              <p className="mt-4 text-base leading-relaxed text-[#A8A6A1]">
                Whether you visit the chair or book an at-home session (<span className="text-[#F5F2ED]">Déplacement à domicile</span>),
                every appointment is delivered with professional WAHL equipment, black-glove hygiene, and
                attentive detailing for both men and children.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-6 border-y border-white/10 py-5">
                <div>
                  <p className="text-xs text-[#A8A6A1]">Instagram Community</p>
                  <p className="mt-1 font-display text-xl font-semibold text-[#F5F2ED] tabular-nums">
                    1,612 Followers
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#A8A6A1]">Service Coverage</p>
                  <p className="mt-1 font-display text-xl font-semibold text-[#F5F2ED]">
                    Men &amp; Kids
                  </p>
                </div>
              </div>
            </div>

            {/* Secondary authentic detail photograph */}
            <figure className="mt-8 overflow-hidden rounded-xl border border-white/10 bg-[#14161A]">
              <div className="aspect-[16/9] w-full overflow-hidden">
                <img
                  src={SHOP_CONFIG.aboutDetailSrc}
                  alt="Black-gloved barber hands spraying golden haircare tonic onto a precision clipper"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <figcaption className="px-4 py-3 text-xs text-[#A8A6A1]">
                Sanitized tools, conditioning mist, and detail-driven preparation before every cut.
              </figcaption>
            </figure>
          </div>

          {/* Right Column: Matching-height primary editorial photo */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[380px] overflow-hidden rounded-xl border border-white/10 bg-[#14161A]">
              <img
                src={SHOP_CONFIG.aboutSrc}
                alt="Barber @moead_mbrk shaping a haircut outdoors during a golden hour mobile barber session"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0C0E]/85 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-xs text-[#C4A468]">On-Location &amp; In-Studio</p>
                <p className="mt-1 text-sm sm:text-base font-medium text-[#F5F2ED]">
                  Studio-caliber precision wherever your appointment takes place.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
