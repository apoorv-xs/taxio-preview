import { useState, FormEvent } from 'react';
import {
  Car,
  Compass,
  Clock,
  Shield,
  Users,
  Briefcase,
  Wind,
  UserCheck,
  Star,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Share2,
  CheckCircle2,
  Navigation,
  Repeat,
  Plane,
} from 'lucide-react';
import Navbar from './components/Navbar';
import HeroBooking from './components/HeroBooking';
import PackageModal from './components/PackageModal';
import BrandLogo from './components/BrandLogo';
import { SITE_CONFIG, TourPackage, buildWhatsAppUrl } from './config/site';

const SERVICE_ICONS = {
  oneway: Navigation,
  roundtrip: Repeat,
  local: Plane,
  tempo: Users,
} as const;

export default function App() {
  const [selectedPkg, setSelectedPkg] = useState<TourPackage | null>(null);
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [message, setMessage] = useState('');
  const [contactWaUrl, setContactWaUrl] = useState<string | null>(null);

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hi ${SITE_CONFIG.brandName}, new message from website:`,
      `Name: ${name}`,
      `Mobile: ${mobile}`,
      `Message: ${message}`,
    ];
    const url = buildWhatsAppUrl(lines.join('\n'));
    setContactWaUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-ivory text-navy pb-[calc(5.25rem+env(safe-area-inset-bottom))] md:pb-0">
      <Navbar />

      <main>
        <HeroBooking />

        {/* Compact Trust Strip */}
        <section className="bg-navy-light text-white border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs font-medium text-white/90">
            <span className="inline-flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-gold shrink-0" />
              Verified Chauffeurs
            </span>
            <span className="inline-flex items-center gap-2">
              <Shield className="w-4 h-4 text-gold shrink-0" />
              Yellow-Plate GPS Cabs
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="w-4 h-4 text-gold shrink-0" />
              24/7 Support
            </span>
          </div>
        </section>

        {/* Core Taxi Services */}
        <section id="services" className="py-16 sm:py-20 lg:py-24 scroll-mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-gold-dark mb-2">
                Our Services
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-navy">
                Reliable Cabs for Every Kind of Trip
              </h2>
              <div className="w-16 h-0.5 bg-gold mx-auto mt-4" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SITE_CONFIG.services.map((service) => {
                const Icon = SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS] || Car;
                return (
                  <article
                    key={service.id}
                    className="card-luxury rounded-2xl p-6 flex flex-col h-full transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-xl bg-navy text-gold inline-flex items-center justify-center mb-5 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-dark mb-1">
                      {service.subtitle}
                    </div>
                    <h3 className="font-serif-display text-xl font-bold text-navy">
                      {service.title}
                    </h3>
                    <p className="text-sm text-navy/75 leading-relaxed mt-2.5 flex-1">
                      {service.description}
                    </p>
                    <div className="mt-5 pt-4 border-t border-navy/10 flex flex-col gap-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy/85">
                        <Shield className="w-3.5 h-3.5 text-gold-dark shrink-0" />
                        {service.highlight}
                      </span>
                      <a
                        href={buildWhatsAppUrl(service.whatsappText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-navy hover:bg-navy-light text-white font-semibold text-xs py-3 transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 text-gold" />
                        <span>Get Fare on WhatsApp</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Our Fleet */}
        <section id="fleet" className="py-16 sm:py-20 lg:py-24 bg-ivory-dark/70 border-y border-navy/5 scroll-mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-gold-dark mb-2">
                Our Fleet &amp; Rates
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-navy">
                Well-Maintained AC Vehicles
              </h2>
              <p className="text-sm text-navy/75 mt-3">
                Sanitized interiors, courteous highway chauffeurs, and upfront per-kilometer pricing with no hidden surprises.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SITE_CONFIG.fleet.map((car) => (
                <article
                  key={car.id}
                  className={`card-luxury rounded-2xl p-6 sm:p-7 flex flex-col h-full relative transition-all duration-300 ${
                    car.badge ? 'ring-2 ring-terracotta/70' : ''
                  }`}
                >
                  {car.badge && (
                    <span className="absolute -top-3 right-6 bg-terracotta text-white text-xs font-semibold uppercase tracking-[0.08em] px-3 py-1 rounded-full shadow-sm">
                      {car.badge}
                    </span>
                  )}

                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-serif-display text-2xl font-bold text-navy">{car.name}</h3>
                      <p className="text-xs font-semibold text-gold-dark mt-1">{car.models}</p>
                    </div>
                    <div className="w-11 h-11 rounded-xl bg-ivory-dark text-navy inline-flex items-center justify-center shrink-0">
                      <Car className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="mt-5 pb-5 border-b border-navy/10">
                    <div className="text-xs uppercase tracking-[0.12em] text-navy/65 font-semibold">
                      Starting From
                    </div>
                    <div className="font-serif-display text-2xl font-bold text-navy mt-0.5">
                      {car.rate}
                    </div>
                  </div>

                  <p className="text-sm text-navy/75 mt-4 leading-relaxed">{car.description}</p>

                  <div className="grid grid-cols-2 gap-2.5 mt-5 flex-1">
                    <div className="inline-flex items-center gap-2 text-xs font-medium text-navy/85 bg-ivory rounded-lg px-2.5 py-2">
                      <Users className="w-3.5 h-3.5 text-gold-dark shrink-0" />
                      <span>{car.passengers}</span>
                    </div>
                    <div className="inline-flex items-center gap-2 text-xs font-medium text-navy/85 bg-ivory rounded-lg px-2.5 py-2">
                      <Briefcase className="w-3.5 h-3.5 text-gold-dark shrink-0" />
                      <span>{car.luggage}</span>
                    </div>
                    <div className="inline-flex items-center gap-2 text-xs font-medium text-navy/85 bg-ivory rounded-lg px-2.5 py-2">
                      <Wind className="w-3.5 h-3.5 text-gold-dark shrink-0" />
                      <span>{car.ac}</span>
                    </div>
                    <div className="inline-flex items-center gap-2 text-xs font-medium text-navy/85 bg-ivory rounded-lg px-2.5 py-2">
                      <UserCheck className="w-3.5 h-3.5 text-gold-dark shrink-0" />
                      <span>{car.driver}</span>
                    </div>
                  </div>

                  <a
                    href={buildWhatsAppUrl(
                      `Hi TAXIO, I would like an instant quote for a ${car.name} (${car.models}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-lg bg-navy hover:bg-navy-light text-white font-semibold text-sm py-3 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-gold" />
                    <span>Get Fare on WhatsApp</span>
                  </a>
                </article>
              ))}
            </div>

            <div className="mt-8 rounded-xl bg-white border border-navy/10 px-5 py-4 flex flex-col lg:flex-row items-center justify-between gap-3 text-xs font-medium text-navy/85 text-center lg:text-left">
              <span>
                <strong className="text-navy">Fare Transparency:</strong> Outstation min. 250 km/day &middot; Driver allowance ₹300/day &middot; Tolls, parking &amp; state tax at actuals &middot; Jaipur Airport T1 &amp; T2 Pickup &middot; GST Invoice Available
              </span>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  'TAXIO Jaipur Cab Rates (min. 250 km/day outstation): Sedan ₹12/km, Ertiga ₹15/km, Innova Crysta ₹20/km, Tempo Traveller ₹26/km. Check full details & book on WhatsApp: https://apoorv-xs.github.io/taxio-preview/'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-ivory-dark hover:bg-gold/25 border border-navy/15 px-3.5 py-2 text-xs font-semibold text-navy whitespace-nowrap shrink-0 transition-colors"
              >
                <Share2 className="w-3.5 h-3.5 text-gold-dark" />
                <span>Share Rate Card on WhatsApp</span>
              </a>
            </div>
          </div>
        </section>

        {/* Popular Tour Packages */}
        <section id="packages" className="py-16 sm:py-20 lg:py-24 scroll-mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-gold-dark mb-2">
                Curated Experiences
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-navy">
                Popular Tour Packages
              </h2>
              <div className="w-16 h-0.5 bg-gold mx-auto mt-4" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {SITE_CONFIG.packages.map((pkg) => (
                <article
                  key={pkg.id}
                  className="card-luxury rounded-2xl overflow-hidden flex flex-col h-full group transition-all duration-300"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-navy">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-navy/85 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                      <Clock className="w-3.5 h-3.5 text-gold" />
                      <span>{pkg.duration}</span>
                    </div>
                    <div className="absolute top-3 right-3 inline-flex items-center gap-1 bg-white/95 text-navy text-xs font-bold px-2.5 py-1.5 rounded-full shadow-sm">
                      <Star className="w-3.5 h-3.5 text-gold fill-gold" />
                      <span>
                        {pkg.rating} <span className="font-medium text-navy/65">({pkg.reviews})</span>
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-serif-display text-2xl font-bold text-navy">
                      {pkg.title}
                    </h3>
                    <p className="text-sm text-navy/75 mt-2 leading-relaxed flex-1">
                      {pkg.summary}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 mt-4">
                      {pkg.inclusions.map((inc) => (
                        <span
                          key={inc}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy/85 bg-ivory border border-navy/10 px-2.5 py-1 rounded-md"
                        >
                          <Compass className="w-3.5 h-3.5 text-terracotta shrink-0" />
                          {inc}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 pt-4 border-t border-navy/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedPkg(pkg)}
                        className="inline-flex items-center justify-center rounded-lg border border-navy/20 bg-white hover:bg-ivory text-navy font-semibold text-xs py-3 px-4 transition-colors"
                      >
                        View Itinerary
                      </button>
                      <a
                        href={buildWhatsAppUrl(
                          `Hi TAXIO, please share the fare and itinerary for the "${pkg.title}" tour (${pkg.duration}).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-navy hover:bg-navy-light text-white font-semibold text-xs py-3 px-4 transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 text-gold" />
                        <span>Get Fare on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="reviews" className="py-16 sm:py-20 lg:py-24 bg-ivory-dark/70 border-y border-navy/5 scroll-mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-gold-dark mb-2">
                Traveler Stories
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-navy">
                Words From Our Happy Travelers
              </h2>
              <div className="inline-flex items-center gap-2 mt-4 bg-white border border-navy/10 rounded-full px-4 py-1.5 shadow-sm">
                <div className="flex items-center gap-0.5">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 text-gold fill-gold" />
                  ))}
                </div>
                <span className="text-xs font-semibold text-navy">{SITE_CONFIG.ratingSummary}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SITE_CONFIG.testimonials.map((item) => (
                <article
                  key={item.id}
                  className="card-luxury rounded-2xl p-6 sm:p-7 flex flex-col h-full"
                >
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 text-gold fill-gold" />
                    ))}
                  </div>
                  <p className="font-medium text-[15px] text-navy leading-[1.6] flex-1">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="mt-6 pt-4 border-t border-navy/10">
                    <div className="text-sm font-bold text-navy">{item.author}</div>
                    <div className="text-xs text-navy/65 mt-0.5">{item.trip}</div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Ready to Start CTA Band */}
        <section className="py-16 sm:py-20 bg-navy text-white relative overflow-hidden">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-gold mb-3">
              Plan Your Trip Today
            </p>
            <h2 className="font-serif-display text-3xl sm:text-5xl font-bold leading-tight">
              Ready to Start Your Journey?
            </h2>
            <p className="mt-4 text-base text-white/80 max-w-xl mx-auto leading-relaxed">
              Message us on WhatsApp to confirm your cab or custom Rajasthan itinerary fast.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={buildWhatsAppUrl('Hi TAXIO, I would like to plan a cab or Rajasthan tour.')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-gold hover:bg-gold-light text-navy font-semibold text-sm px-7 py-3.5 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Get Fare on WhatsApp</span>
              </a>
              <a
                href="#packages"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg border border-white/30 hover:border-gold hover:text-gold text-white font-semibold text-sm px-7 py-3.5 transition-colors"
              >
                Browse All Tours
              </a>
            </div>
          </div>
        </section>

        {/* Contact & Send us a Message */}
        <section id="contact" className="py-16 sm:py-20 lg:py-24 scroll-mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-gold-dark mb-2">
                    Get in Touch
                  </p>
                  <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-navy">
                    Contact Us
                  </h2>
                  <p className="text-sm text-navy/75 mt-3 leading-relaxed">
                    Available 24/7 for airport pickups, urgent outstation cabs, and multi-day tour planning across Rajasthan and North India.
                  </p>
                </div>

                <div className="space-y-4">
                  <a
                    href={`tel:${SITE_CONFIG.phoneHref}`}
                    className="card-luxury rounded-xl p-4 flex items-center gap-4 transition-colors"
                  >
                    <div className="w-11 h-11 rounded-lg bg-navy text-gold inline-flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-[0.12em] text-navy/65 font-semibold">
                        Call Anytime
                      </div>
                      <div className="text-sm font-bold text-navy">{SITE_CONFIG.phoneDisplay}</div>
                    </div>
                  </a>

                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="card-luxury rounded-xl p-4 flex items-center gap-4 transition-colors"
                  >
                    <div className="w-11 h-11 rounded-lg bg-navy text-gold inline-flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-[0.12em] text-navy/65 font-semibold">
                        Email
                      </div>
                      <div className="text-sm font-bold text-navy">{SITE_CONFIG.email}</div>
                    </div>
                  </a>

                  <div className="card-luxury rounded-xl p-4 flex items-center gap-4">
                    <div className="w-11 h-11 rounded-lg bg-navy text-gold inline-flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-[0.12em] text-navy/65 font-semibold">
                        Base Location
                      </div>
                      <div className="text-sm font-bold text-navy">{SITE_CONFIG.city}</div>
                      <div className="text-xs text-navy/65 mt-0.5">{SITE_CONFIG.hours}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="card-luxury rounded-2xl p-6 sm:p-8">
                  <h3 className="font-serif-display text-2xl font-bold text-navy">
                    Send us a Message
                  </h3>
                  <p className="text-sm text-navy/70 mt-1">
                    Share your route or travel dates and our team will reply on WhatsApp with the best quote.
                  </p>

                  {contactWaUrl && (
                    <div className="mt-4 rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                      <div className="text-xs text-emerald-950 leading-relaxed space-y-1.5">
                        <p>Your message is ready for WhatsApp.</p>
                        <a
                          href={contactWaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block font-bold underline decoration-emerald-700 underline-offset-2 text-emerald-900 hover:text-navy"
                        >
                          Tap here if WhatsApp didn&apos;t open
                        </a>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleContactSubmit} className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="text-xs font-semibold text-navy/85 mb-1.5 block"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your Name"
                          className="w-full rounded-lg border border-navy/15 bg-ivory/60 px-3.5 py-2.5 text-sm text-navy placeholder:text-navy/60 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/25"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-mobile"
                          className="text-xs font-semibold text-navy/85 mb-1.5 block"
                        >
                          Your Mobile
                        </label>
                        <input
                          id="contact-mobile"
                          type="tel"
                          required
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value)}
                          placeholder="Your Mobile Number"
                          className="w-full rounded-lg border border-navy/15 bg-ivory/60 px-3.5 py-2.5 text-sm text-navy placeholder:text-navy/60 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/25"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="text-xs font-semibold text-navy/85 mb-1.5 block"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Pickup city, drop city, travel dates, and number of passengers..."
                        className="w-full rounded-lg border border-navy/15 bg-ivory/60 px-3.5 py-2.5 text-sm text-navy placeholder:text-navy/60 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/25 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-navy hover:bg-navy-light text-white font-semibold text-sm px-7 py-3.5 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-gold" />
                      <span>Send Message on WhatsApp</span>
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Compact Driver Attach Banner above Footer */}
        <section className="bg-ivory-dark border-t border-navy/10 py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <div>
              <p className="text-sm font-bold text-navy">Own a yellow-plate cab in Jaipur?</p>
              <p className="text-xs text-navy/70 mt-0.5">
                Partner with our dispatch network for steady airport and outstation trips.
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                'Hi TAXIO, I own a yellow-plate cab and would like to attach with your fleet.\nCar Model:\nYear:\nBase Area:'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-terracotta/40 bg-white hover:bg-terracotta hover:text-white text-terracotta-dark font-semibold text-xs px-4 py-2.5 whitespace-nowrap shrink-0 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Attach with us on WhatsApp</span>
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-navy-deep text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
            <div className="md:col-span-5 space-y-4">
              <BrandLogo variant="light" />
              <p className="text-sm text-white/70 max-w-sm leading-relaxed">
                Trusted outstation taxi service and curated tour operator based in Jaipur, delivering safe, punctual, and comfortable journeys across India.
              </p>
              <a
                href={buildWhatsAppUrl('Hi TAXIO, I would like to enquire about a trip.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-gold hover:bg-gold-light text-navy font-semibold text-xs px-4 py-2.5 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Get Fare on WhatsApp</span>
              </a>
            </div>

            <div className="md:col-span-3">
              <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-gold mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2.5 text-sm text-white/80">
                <li>
                  <a href="#services" className="hover:text-gold transition-colors">
                    Taxi Services
                  </a>
                </li>
                <li>
                  <a href="#fleet" className="hover:text-gold transition-colors">
                    Our Fleet
                  </a>
                </li>
                <li>
                  <a href="#packages" className="hover:text-gold transition-colors">
                    Tour Packages
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-gold transition-colors">
                    Traveler Reviews
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-gold transition-colors">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-gold mb-4">
                Contact Details
              </h4>
              <ul className="space-y-3 text-sm text-white/80">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>{SITE_CONFIG.address}</span>
                </li>
                <li>
                  <a
                    href={`tel:${SITE_CONFIG.phoneHref}`}
                    className="inline-flex items-center gap-2.5 hover:text-gold transition-colors"
                  >
                    <Phone className="w-4 h-4 text-gold shrink-0" />
                    <span>{SITE_CONFIG.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="inline-flex items-center gap-2.5 hover:text-gold transition-colors"
                  >
                    <Mail className="w-4 h-4 text-gold shrink-0" />
                    <span>{SITE_CONFIG.email}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/65">
            <span>&copy; 2026 {SITE_CONFIG.brandName}. All rights reserved.</span>
            <span>Preview concept prepared for Nitin Saharan</span>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Bar (gold WhatsApp primary, Call Us secondary, safe-area inset) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-navy/95 backdrop-blur-md border-t border-white/15 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] grid grid-cols-2 gap-2.5">
        <a
          href={buildWhatsAppUrl('Hi TAXIO, I would like to book a cab.')}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-gold hover:bg-gold-light text-navy font-semibold text-xs py-3"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>
        <a
          href={`tel:${SITE_CONFIG.phoneHref}`}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 text-white font-semibold text-xs py-3"
        >
          <Phone className="w-4 h-4 text-gold" />
          <span>Call Us</span>
        </a>
      </div>

      <PackageModal pkg={selectedPkg} onClose={() => setSelectedPkg(null)} />
    </div>
  );
}
