import { ArrowRight } from 'lucide-react';
import { SHOP_CONFIG } from '../data/shopData';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[86svh] flex-col justify-end overflow-hidden bg-[#0B0C0E]"
    >
      {/* Full-bleed authentic photograph */}
      <div className="absolute inset-0">
        <img
          src={SHOP_CONFIG.heroSrc}
          alt="Wavy Barber Shop barber carrying a black and gold WAHL Professional tool case toward a coastal sunset"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-[center_35%]"
        />
        {/* Measured contrast scrims ensuring >= 4.5:1 text legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B0C0E]/95 via-[#0B0C0E]/70 to-[#0B0C0E]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B0C0E] via-[#0B0C0E]/30 to-[#0B0C0E]/45"
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-12 pt-24 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-medium tracking-wide text-[#C4A468]">
            {SHOP_CONFIG.instagramHandle} <span aria-hidden="true" className="mx-1.5 text-white/35">·</span> Studio &amp; At-Home Grooming
          </p>

          <h1
            className="mt-4 font-display text-[clamp(2.5rem,5.4vw,4.5rem)] font-bold leading-[1.06] tracking-tight text-[#F5F2ED]"
            style={{ textWrap: 'balance' }}
          >
            Your Style. Our Craft.
          </h1>

          <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#E2DFDA]">
            Experience precision grooming, refined style, and professional barbering designed around you.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#booking"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#00A8E8] px-6 py-3.5 text-sm sm:text-base font-semibold text-[#071117] hover:bg-[#33BCFF] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F2ED]"
            >
              <span>Book Your Appointment</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-lg border border-white/25 bg-[#14161A]/75 px-6 py-3.5 text-sm sm:text-base font-medium text-[#F5F2ED] backdrop-blur-sm hover:border-white/50 hover:bg-[#1B1E24] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A8E8]"
            >
              Explore Our Services
            </a>
          </div>
        </div>

        {/* Bottom Authentic Profile Strip */}
        <div className="mt-12 border-t border-white/15 pt-6">
          <div className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-3 sm:gap-6">
            <div>
              <p className="text-xs text-[#A8A6A1]">Barber &amp; Owner</p>
              <p className="mt-1 font-medium text-[#F5F2ED]">{SHOP_CONFIG.ownerHandle}</p>
            </div>
            <div>
              <p className="text-xs text-[#A8A6A1]">Core Specialties</p>
              <p className="mt-1 font-medium text-[#F5F2ED]">Hairstyle · Haircut · Haircare · Kids</p>
            </div>
            <div>
              <p className="text-xs text-[#A8A6A1]">Mobility</p>
              <p className="mt-1 font-medium text-[#F5F2ED]">Studio &amp; Déplacement à domicile</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
