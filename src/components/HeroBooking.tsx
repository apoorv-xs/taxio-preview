import { useState, FormEvent } from 'react';
import { Calendar, Car, Clock, MapPin, ShieldCheck, Star, ArrowRight } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/site';

type TripType = 'One-Way' | 'Round-Trip' | 'Local / Airport';

const TRIP_TABS: TripType[] = ['One-Way', 'Round-Trip', 'Local / Airport'];
const LOCAL_PACKAGES = ['Airport Transfer', '4 Hrs / 40 km', '8 Hrs / 80 km', '12 Hrs / 120 km'];

function getOffsetDateISO(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
}

export default function HeroBooking() {
  const todayISO = getOffsetDateISO(0);
  const tomorrowISO = getOffsetDateISO(1);
  const [tripType, setTripType] = useState<TripType>('One-Way');
  const [pickup, setPickup] = useState('Jaipur');
  const [drop, setDrop] = useState('Delhi Airport');
  const [date, setDate] = useState(todayISO);
  const [returnDate, setReturnDate] = useState('');
  const [localPackage, setLocalPackage] = useState('Airport Transfer');
  const [pickupTime, setPickupTime] = useState('');
  const [carType, setCarType] = useState('SUV (Crysta / Ertiga)');
  const [lastWaUrl, setLastWaUrl] = useState<string | null>(null);

  const handleBookingSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hi ${SITE_CONFIG.brandName}, I would like to book a ${tripType} Taxi:`,
      `Pickup: ${pickup || 'Not specified'}`,
      `Drop: ${drop || 'Local City / Airport'}`,
      `Travel Date: ${date}`,
    ];
    if (tripType === 'Round-Trip' && returnDate) {
      lines.push(`Return Date: ${returnDate}`);
    }
    if (tripType === 'Local / Airport') {
      lines.push(`Package: ${localPackage}`);
      if (pickupTime) lines.push(`Pickup Time: ${pickupTime}`);
    }
    lines.push(`Car: ${carType}`);
    lines.push('[Ref: WA-Community]');
    const url = buildWhatsAppUrl(lines.join('\n'));
    setLastWaUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="top"
      className="relative min-h-[640px] lg:min-h-[700px] flex items-center bg-navy overflow-hidden"
    >
      <img
        src={SITE_CONFIG.hero.image}
        alt="Golden hour view of Amer Fort and palaces in Jaipur, Rajasthan"
        className="absolute inset-0 w-full h-full object-cover object-center"
        loading="eager"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(100deg, rgba(11,18,33,0.92) 0%, rgba(11,18,33,0.78) 48%, rgba(11,18,33,0.55) 100%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-gold/40 px-4 py-1.5 backdrop-blur-sm mb-6">
              <ShieldCheck className="w-4 h-4 text-gold shrink-0" />
              <span className="text-xs font-medium tracking-wide text-gold-light">
                {SITE_CONFIG.hero.badge}
              </span>
            </div>

            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight">
              {SITE_CONFIG.hero.title}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-white/80 max-w-xl leading-relaxed">
              {SITE_CONFIG.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#booking-widget"
                className="inline-flex items-center gap-2 rounded-lg bg-gold hover:bg-gold-light text-navy font-semibold px-6 py-3.5 text-sm transition-colors shadow-lg shadow-black/20"
              >
                <span>Book a Cab</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#packages"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/5 hover:bg-white/10 text-white font-semibold px-6 py-3.5 text-sm transition-colors backdrop-blur-sm"
              >
                <span>Explore Packages</span>
              </a>
            </div>

            <div className="mt-8 inline-flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/75">
              <span className="inline-flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 text-gold fill-gold" />
                <span>4.9/5 Verified Trips</span>
              </span>
              <span className="w-1 h-1 rounded-full bg-gold/60 hidden sm:inline-block" />
              <span>Clean AC Vehicles</span>
              <span className="w-1 h-1 rounded-full bg-gold/60 hidden sm:inline-block" />
              <span>No Hidden Return Charges</span>
            </div>
          </div>

          {/* Right Instant Cab Booking Widget */}
          <div id="booking-widget" className="lg:col-span-5 scroll-mt-24">
            <div className="bg-white rounded-2xl shadow-2xl shadow-black/30 border border-white/20 overflow-hidden">
              <div className="bg-navy-light px-5 py-4 border-b border-white/10">
                <p className="text-[11px] uppercase tracking-[0.18em] text-gold font-semibold">
                  Instant Enquiry
                </p>
                <h2 className="font-serif-display text-xl text-white font-semibold mt-0.5">
                  Book Your Cab on WhatsApp
                </h2>
              </div>

              <form onSubmit={handleBookingSubmit} className="p-5 sm:p-6 space-y-4">
                <div
                  className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-ivory-dark border border-navy/10"
                  role="tablist"
                  aria-label="Trip Type"
                >
                  {TRIP_TABS.map((tab) => {
                    const active = tripType === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => {
                          setTripType(tab);
                          if (tab === 'Local / Airport') setDrop('Jaipur Airport / Local');
                        }}
                        className={`text-[11px] sm:text-xs font-semibold py-2 px-1 rounded-lg transition-all ${
                          active
                            ? 'bg-navy text-white shadow-sm'
                            : 'text-navy/70 hover:text-navy'
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <label className="block">
                    <span className="text-xs font-semibold text-navy/80 mb-1.5 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-gold-dark" />
                      Pickup Location
                    </span>
                    <input
                      type="text"
                      required
                      value={pickup}
                      onChange={(e) => setPickup(e.target.value)}
                      placeholder="e.g. Jaipur"
                      className="w-full rounded-lg border border-navy/15 bg-ivory/60 px-3 py-2.5 text-sm text-navy placeholder:text-navy/40 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/25"
                    />
                  </label>

                  <label className="block">
                    <span className="text-xs font-semibold text-navy/80 mb-1.5 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-gold-dark" />
                      Drop Location
                    </span>
                    <input
                      type="text"
                      required
                      value={drop}
                      onChange={(e) => setDrop(e.target.value)}
                      placeholder="e.g. Agra / Delhi"
                      className="w-full rounded-lg border border-navy/15 bg-ivory/60 px-3 py-2.5 text-sm text-navy placeholder:text-navy/40 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/25"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="block">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs font-semibold text-navy/80 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-gold-dark" />
                        Travel Date
                      </span>
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => setDate(todayISO)}
                          className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border transition-colors ${
                            date === todayISO
                              ? 'bg-navy text-white border-navy'
                              : 'bg-ivory text-navy/70 border-navy/15 hover:border-gold'
                          }`}
                        >
                          Today
                        </button>
                        <button
                          type="button"
                          onClick={() => setDate(tomorrowISO)}
                          className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border transition-colors ${
                            date === tomorrowISO
                              ? 'bg-navy text-white border-navy'
                              : 'bg-ivory text-navy/70 border-navy/15 hover:border-gold'
                          }`}
                        >
                          Tomorrow
                        </button>
                      </div>
                    </div>
                    <input
                      type="date"
                      required
                      min={todayISO}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full rounded-lg border border-navy/15 bg-ivory/60 px-3 py-2.5 text-sm text-navy focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/25"
                    />
                  </div>

                  {tripType === 'Round-Trip' ? (
                    <label className="block">
                      <span className="text-xs font-semibold text-navy/80 mb-1.5 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-gold-dark" />
                        Return Date
                      </span>
                      <input
                        type="date"
                        required
                        min={date || undefined}
                        value={returnDate}
                        onChange={(e) => setReturnDate(e.target.value)}
                        className="w-full rounded-lg border border-navy/15 bg-ivory/60 px-3 py-2.5 text-sm text-navy focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/25"
                      />
                    </label>
                  ) : (
                    <label className="block">
                      <span className="text-xs font-semibold text-navy/80 mb-1.5 flex items-center gap-1.5">
                        <Car className="w-3.5 h-3.5 text-gold-dark" />
                        Car Type
                      </span>
                      <select
                        value={carType}
                        onChange={(e) => setCarType(e.target.value)}
                        className="w-full rounded-lg border border-navy/15 bg-ivory/60 pl-3 pr-8 py-2.5 text-sm text-navy focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/25"
                      >
                        <option>Sedan (Dzire / Etios)</option>
                        <option>SUV (Crysta / Ertiga)</option>
                        <option>Tempo (12-17 Seater)</option>
                      </select>
                    </label>
                  )}
                </div>

                {tripType === 'Round-Trip' && (
                  <label className="block">
                    <span className="text-xs font-semibold text-navy/80 mb-1.5 flex items-center gap-1.5">
                      <Car className="w-3.5 h-3.5 text-gold-dark" />
                      Car Type
                    </span>
                    <select
                      value={carType}
                      onChange={(e) => setCarType(e.target.value)}
                      className="w-full rounded-lg border border-navy/15 bg-ivory/60 pl-3 pr-8 py-2.5 text-sm text-navy focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/25"
                    >
                      <option>Sedan (Dzire / Etios)</option>
                      <option>SUV (Crysta / Ertiga)</option>
                      <option>Tempo (12-17 Seater)</option>
                    </select>
                  </label>
                )}

                {tripType === 'Local / Airport' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <label className="block">
                      <span className="text-xs font-semibold text-navy/80 mb-1.5 flex items-center gap-1.5">
                        <Car className="w-3.5 h-3.5 text-gold-dark" />
                        Package / Type
                      </span>
                      <select
                        value={localPackage}
                        onChange={(e) => setLocalPackage(e.target.value)}
                        className="w-full rounded-lg border border-navy/15 bg-ivory/60 pl-3 pr-8 py-2.5 text-sm text-navy focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/25"
                      >
                        {LOCAL_PACKAGES.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="block">
                      <span className="text-xs font-semibold text-navy/80 mb-1.5 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-gold-dark" />
                        Pickup Time
                      </span>
                      <input
                        type="time"
                        required
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                        className="w-full rounded-lg border border-navy/15 bg-ivory/60 px-3 py-2.5 text-sm text-navy focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/25"
                      />
                    </label>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-navy hover:bg-navy-light text-white font-semibold py-3.5 px-4 text-sm transition-colors"
                >
                  <span>Get Fare on WhatsApp</span>
                  <ArrowRight className="w-4 h-4 text-gold" />
                </button>

                {lastWaUrl && (
                  <a
                    href={lastWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center text-xs font-semibold text-navy/80 underline decoration-gold underline-offset-2 hover:text-navy"
                  >
                    Tap here if WhatsApp didn&apos;t open
                  </a>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
