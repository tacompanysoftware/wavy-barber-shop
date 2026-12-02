import { ArrowUpRight } from 'lucide-react';
import { BARBER_SERVICES, type BarberService } from '../data/shopData';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="border-t border-white/10 bg-[#101216] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#C4A468]">
              Barber Services
            </p>
            <h2
              className="mt-2 font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-tight tracking-tight text-[#F5F2ED]"
              style={{ textWrap: 'balance' }}
            >
              Focused Services Built Around Precision
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A8A6A1]">
            Services listed directly from our studio profile. Pricing and exact durations are confirmed upon consultation.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BARBER_SERVICES.map((service: BarberService, idx: number) => {
            const isMarquee = idx === 4;
            return (
              <article
                key={service.id}
                className={`flex flex-col justify-between rounded-xl border border-white/10 bg-[#14161A] p-6 sm:p-7 transition-colors duration-200 hover:border-[#00A8E8]/50 ${
                  isMarquee ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 text-xs text-[#A8A6A1]">
                    <span className="font-display font-semibold text-[#C4A468] tabular-nums">
                      {service.number}.
                    </span>
                    <span>{service.category}</span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-[#F5F2ED]">
                    {service.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#A8A6A1]">{service.subtitle}</p>

                  <p className="mt-4 text-sm leading-relaxed text-[#D0CEC9]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A8A6A1] tabular-nums">
                    <span>
                      Price: <strong className="font-medium text-[#F5F2ED]">{service.price ?? 'On consultation'}</strong>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      Duration: <strong className="font-medium text-[#F5F2ED]">{service.duration ?? 'Confirmed at booking'}</strong>
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectService(service.name)}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#1B1E24] px-4 py-2.5 text-sm font-medium text-[#F5F2ED] hover:border-[#00A8E8] hover:bg-[#00A8E8] hover:text-[#071117] transition-colors duration-150 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A8E8]"
                  >
                    <span>Book This Service</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
