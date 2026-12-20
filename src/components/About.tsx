import { ABOUT_IMAGE, STUDIO_HIGHLIGHTS } from '../data/tailorData';
import { ResilientImage } from './ResilientImage';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#FAFAF8] text-[#141414] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Editorial Image */}
          <div className="lg:col-span-6 reveal-section">
            <div className="relative h-full min-h-[340px] sm:min-h-[420px] overflow-hidden bg-[#141414]">
              <ResilientImage
                src={ABOUT_IMAGE}
                alt="Tailor hands chalk-marking and hand-stitching charcoal wool fabric with brass shears on a wooden cutting table"
                fallbackTitle="Crafted by Hand"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Right Narrative */}
          <div className="lg:col-span-6 flex flex-col justify-between reveal-section">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#8B6A2C] mb-3">
                About Arshath Tailor
              </p>
              <h2
                id="about-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] tracking-tight text-[#0A0A0A] text-balance"
              >
                Tailoring built around patience, precision, and everyday comfort.
              </h2>

              <div className="mt-6 space-y-4 text-[15px] sm:text-base leading-[1.7] text-[#3A3A3A] max-w-xl">
                <p>
                  At <strong className="font-semibold text-[#0A0A0A]">Arshath Tailor</strong>, every garment is
                  approached with the care of traditional craftsmanship. Whether we are cutting a custom
                  two-piece suit, stitching crisp formal shirts and trousers, or refining a favorite piece
                  through subtle alterations, our focus stays constant: clean stitching and an effortless fit.
                </p>
                <p>
                  We believe great tailoring is felt the moment you put a garment on—balanced shoulders,
                  straight seams, neat collar rolls, and accurate lengths tailored to your exact
                  proportions. From initial measurement to final pressing, your satisfaction guides every
                  decision we make.
                </p>
              </div>
            </div>

            {/* Proof Row below hairline divider */}
            <div className="mt-10 pt-8 border-t border-[#E2DFD7] grid grid-cols-3 gap-4 sm:gap-6">
              {STUDIO_HIGHLIGHTS.map((item) => (
                <div key={item.value}>
                  <p className="font-display text-2xl sm:text-3xl font-semibold text-[#0A0A0A] tabular-nums">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm leading-snug text-[#5A5A5A]">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
