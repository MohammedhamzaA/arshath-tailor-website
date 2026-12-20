import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/tailorData';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[#0D0D0D] text-white py-20 sm:py-24 lg:py-28 border-y border-white/10"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-12 border-b border-white/12 reveal-section">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#C6A15B] mb-3">
              Our Services
            </p>
            <h2
              id="services-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.1] tracking-tight text-white text-balance"
            >
              Custom stitching, alterations, and garment care under one roof.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-white/65 max-w-xs">
            Select any service below to jump straight to our enquiry form with that option pre-filled.
          </p>
        </div>

        {/* Hairline Service Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/12 border border-white/12">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group relative flex flex-col justify-between bg-[#111111] p-7 sm:p-8 transition-colors duration-200 hover:bg-[#171614] reveal-section"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-5">
                  <span className="font-display text-2xl font-medium text-[#C6A15B] tabular-nums">
                    {service.number}.
                  </span>
                  <span className="text-xs text-white/55 tracking-wide">
                    {service.turnaround}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-semibold text-white tracking-tight group-hover:text-[#D7B87A] transition-colors duration-200">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm font-medium text-white/85 leading-relaxed">
                  {service.shortDesc}
                </p>

                <p className="mt-2.5 text-sm text-white/60 leading-relaxed">
                  {service.details}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.1em] text-[#D7B87A] hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A15B]"
                >
                  <span>Enquire About This</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
