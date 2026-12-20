import { Facebook, Instagram, MessageCircle } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { buildWhatsAppUrl, SHOP_CONFIG } from '../data/tailorData';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#070707] text-white border-t border-white/10">
      <div className="mx-auto max-w-6xl px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#home" aria-label="Arshath Tailor Home" className="inline-block">
              <BrandLogo tone="light" />
            </a>
            <p className="mt-4 text-sm leading-relaxed text-white/65 max-w-sm">
              {SHOP_CONFIG.tagline} Dedicated to clean custom stitching, exact measurements, and
              dependable garment alterations.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-white/80 hover:border-[#C6A15B] hover:text-[#C6A15B] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={SHOP_CONFIG.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Arshath Tailor on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-white/80 hover:border-[#C6A15B] hover:text-[#C6A15B] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={SHOP_CONFIG.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Arshath Tailor on Facebook"
                className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-white/80 hover:border-[#C6A15B] hover:text-[#C6A15B] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-[#C6A15B] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-[#C6A15B] mb-4">
              Contact Information
            </h3>
            <div className="space-y-2.5 text-sm text-white/70">
              <p>
                {SHOP_CONFIG.addressLine1}
                {SHOP_CONFIG.addressLine2 ? `, ${SHOP_CONFIG.addressLine2}` : ''}
                <br />
                {SHOP_CONFIG.cityRegion}
              </p>
              <p>
                <a
                  href={`tel:${SHOP_CONFIG.phoneDisplay.replace(/\s+/g, '')}`}
                  className="text-white/90 hover:text-[#C6A15B] transition-colors tabular-nums"
                >
                  {SHOP_CONFIG.phoneDisplay}
                </a>
              </p>
              <p>{SHOP_CONFIG.hours}</p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-white/50">
          <p>&copy; {year} {SHOP_CONFIG.brandName}. All rights reserved.</p>
          <p>Custom Stitching · Alterations · Measurements</p>
        </div>
      </div>
    </footer>
  );
}
