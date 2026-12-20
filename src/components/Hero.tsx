import { ArrowDownRight, PhoneCall } from 'lucide-react';
import { HERO_IMAGE, SHOP_CONFIG } from '../data/tailorData';
import { ResilientImage } from './ResilientImage';

export function Hero() {
  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative min-h-[100svh] max-h-[960px] w-full flex flex-col justify-end overflow-hidden bg-[#0A0A0A] text-white"
    >
      {/* Background Atelier Photograph */}
      <div className="absolute inset-0">
        <ResilientImage
          src={HERO_IMAGE}
          alt="Finished midnight black wool suit jacket on a classic wooden tailor form inside Arshath Tailor workshop"
          fallbackTitle="Arshath Tailor"
          loading="eager"
          className="h-full w-full object-cover object-right md:object-center"
        />
        {/* Measured contrast scrim for crisp readability across all viewports */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/92 via-[#0A0A0A]/68 to-[#0A0A0A]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/50"
        />
      </div>

      {/* Primary Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 lg:px-8 pt-32 pb-12 sm:pb-16 lg:pb-20">
        <div className="max-w-2xl">
          <p className="font-display text-lg sm:text-xl font-medium tracking-[0.22em] text-[#D7B87A] mb-4">
            {SHOP_CONFIG.brandName}
          </p>

          <h1
            className="font-display font-semibold tracking-tight text-white leading-[1.06] text-balance"
            style={{ fontSize: 'clamp(2.65rem, 5.2vw, 4.75rem)' }}
          >
            {SHOP_CONFIG.tagline}
          </h1>

          <p className="mt-5 max-w-lg text-base sm:text-lg leading-relaxed text-white/82">
            {SHOP_CONFIG.subtitle}
          </p>

          <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
            <a
              href="#services"
              className="inline-flex h-12 items-center justify-center gap-2 bg-[#C6A15B] px-7 text-sm font-semibold tracking-wide text-[#0A0A0A] hover:bg-[#D7B87A] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B]"
            >
              <span>Explore Our Services</span>
              <ArrowDownRight className="w-4 h-4" strokeWidth={2} />
            </a>

            <a
              href="#contact"
              className="inline-flex h-12 items-center justify-center gap-2 border border-white/40 bg-black/25 px-7 text-sm font-medium tracking-wide text-white hover:border-[#C6A15B] hover:text-[#D7B87A] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B]"
            >
              <PhoneCall className="w-4 h-4" strokeWidth={1.75} />
              <span>Contact Us</span>
            </a>
          </div>
        </div>

        {/* Quiet bottom metadata strip separated by hairline rule */}
        <div className="mt-14 sm:mt-16 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-white/70">
          <span>Custom Stitching</span>
          <span aria-hidden="true" className="text-[#C6A15B]">·</span>
          <span>Shirt &amp; Pant Tailoring</span>
          <span aria-hidden="true" className="text-[#C6A15B]">·</span>
          <span>Alterations &amp; Resizing</span>
          <span aria-hidden="true" className="hidden sm:inline text-[#C6A15B]">·</span>
          <span className="hidden sm:inline">{SHOP_CONFIG.hours}</span>
        </div>
      </div>
    </section>
  );
}
