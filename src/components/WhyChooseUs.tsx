import { buildWhatsAppUrl, WHY_CHOOSE_US } from '../data/tailorData';

export function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-heading"
      className="bg-[#0A0A0A] text-white py-20 sm:py-24 lg:py-28 border-t border-white/10"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky-Feel Editorial Anchor */}
          <div className="lg:col-span-5 reveal-section">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#C6A15B] mb-3">
              Why Choose Us
            </p>
            <h2
              id="why-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold leading-[1.1] tracking-tight text-white text-balance"
            >
              Crafted with honesty, measured with care, worn with confidence.
            </h2>
            <p className="mt-5 text-[15px] leading-[1.7] text-white/70 max-w-md">
              Customers return to Arshath Tailor because they know every stitch is checked, every
              timeline is honored, and every garment leaves ready to wear.
            </p>

            <div className="mt-8 pt-6 border-t border-white/12 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-flex h-11 items-center justify-center bg-[#C6A15B] px-6 text-xs font-semibold tracking-[0.1em] text-[#0A0A0A] hover:bg-[#D7B87A] transition-colors whitespace-nowrap shrink-0"
              >
                Request a Fitting
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center border border-white/25 px-6 text-xs font-medium tracking-[0.08em] text-white hover:border-[#C6A15B] hover:text-[#D7B87A] transition-colors whitespace-nowrap shrink-0"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>

          {/* Right Vertical Ruled Ledger */}
          <div className="lg:col-span-7 divide-y divide-white/12 border-y border-white/12 reveal-section">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.number}
                className="py-6 sm:py-7 grid grid-cols-12 gap-4 items-baseline"
              >
                <span className="col-span-2 sm:col-span-1 font-display text-xl font-medium text-[#C6A15B] tabular-nums">
                  {item.number}.
                </span>
                <div className="col-span-10 sm:col-span-11">
                  <h3 className="font-display text-2xl font-semibold text-white tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-white/68 max-w-xl">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
