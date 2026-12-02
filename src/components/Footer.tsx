import { SHOP_CONFIG } from '../data/shopData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#08090B] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <img
            src={SHOP_CONFIG.logoSrc}
            alt="Wavy Barber Shop logo"
            className="h-9 w-9 rounded-full object-cover border border-white/10"
          />
          <div>
            <p className="font-display text-sm font-semibold text-[#F5F2ED]">
              {SHOP_CONFIG.brandName}
            </p>
            <p className="text-xs text-[#A8A6A1]">
              {SHOP_CONFIG.instagramHandle} · Owner {SHOP_CONFIG.ownerHandle}
            </p>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs text-[#A8A6A1]">
          <a href="#home" className="hover:text-[#F5F2ED] transition-colors">
            Home
          </a>
          <a href="#about" className="hover:text-[#F5F2ED] transition-colors">
            About
          </a>
          <a href="#services" className="hover:text-[#F5F2ED] transition-colors">
            Services
          </a>
          <a href="#gallery" className="hover:text-[#F5F2ED] transition-colors">
            Haircut Gallery
          </a>
          <a href="#booking" className="hover:text-[#F5F2ED] transition-colors">
            Book Now
          </a>
          <a href="#contact" className="hover:text-[#F5F2ED] transition-colors">
            Contact
          </a>
        </nav>

        <p className="text-xs text-[#787672] tabular-nums">
          © {year} {SHOP_CONFIG.brandName}
        </p>
      </div>
    </footer>
  );
}
