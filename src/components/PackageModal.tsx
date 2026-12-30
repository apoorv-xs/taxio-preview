import { useEffect, useRef } from 'react';
import { X, Clock, Star, Check, MessageCircle } from 'lucide-react';
import { TourPackage, buildWhatsAppUrl } from '../config/site';

interface PackageModalProps {
  pkg: TourPackage | null;
  onClose: () => void;
}

export default function PackageModal({ pkg, onClose }: PackageModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!pkg) return;
    openerRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      openerRef.current?.focus?.();
    };
  }, [pkg, onClose]);

  if (!pkg) return null;

  const waUrl = buildWhatsAppUrl(
    `Hi TAXIO, I am interested in the "${pkg.title}" package (${pkg.duration}). Please share itinerary and best cab fare.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pkg-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[88vh] overflow-hidden shadow-2xl border border-navy/10 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-48 sm:h-56 shrink-0">
          <img
            src={pkg.image}
            alt={pkg.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent" />
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close package details"
            className="absolute top-3 right-3 w-11 h-11 rounded-full bg-navy/80 hover:bg-navy text-white inline-flex items-center justify-center border border-white/25 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 left-5 right-5 text-white">
            <div className="flex flex-wrap items-center gap-3 text-xs mb-1.5">
              <span className="inline-flex items-center gap-1 text-gold-light font-semibold">
                <Clock className="w-3.5 h-3.5" />
                {pkg.duration}
              </span>
              <span className="inline-flex items-center gap-1 text-gold-light font-semibold">
                <Star className="w-3.5 h-3.5 fill-gold text-gold" />
                {pkg.rating} ({pkg.reviews} reviews)
              </span>
            </div>
            <h3 id="pkg-modal-title" className="font-serif-display text-2xl sm:text-3xl font-bold">
              {pkg.title}
            </h3>
          </div>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1">
          <p className="text-sm text-navy/80 leading-relaxed">{pkg.summary}</p>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-gold-dark mb-3">
              Suggested Itinerary
            </h4>
            <div className="space-y-3">
              {pkg.itinerary.map((step) => (
                <div
                  key={step.day}
                  className="flex gap-3 p-3 rounded-xl bg-ivory border border-navy/5"
                >
                  <span className="text-xs font-bold text-navy bg-gold/25 px-2.5 py-1 rounded-md h-fit shrink-0">
                    {step.day}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-navy">{step.title}</div>
                    <p className="text-xs text-navy/75 mt-0.5 leading-relaxed">{step.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-gold-dark mb-3">
              Tour Highlights
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {pkg.highlights.map((item) => (
                <div key={item} className="inline-flex items-center gap-2 text-xs font-medium text-navy/85">
                  <Check className="w-4 h-4 text-gold-dark shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-ivory-dark/70 border border-navy/10 p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <div className="font-bold uppercase tracking-[0.12em] text-navy/85 mb-1">Included</div>
              <p className="text-navy/75 leading-relaxed">
                Private AC cab, experienced chauffeur, fuel, and local sightseeing as per itinerary.
              </p>
            </div>
            <div>
              <div className="font-bold uppercase tracking-[0.12em] text-navy/85 mb-1">Excluded</div>
              <p className="text-navy/75 leading-relaxed">
                Tolls, parking, state taxes, monument entry tickets, hotels, and driver allowance (₹300/day).
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-5 bg-ivory border-t border-navy/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shrink-0">
          <div>
            <div className="text-xs uppercase tracking-[0.12em] text-navy/65 font-semibold">
              Transparent Pricing
            </div>
            <div className="text-sm font-bold text-navy">{pkg.priceFrom}</div>
          </div>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-gold hover:bg-gold-light text-navy font-semibold text-sm px-5 py-3 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Get Fare on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
