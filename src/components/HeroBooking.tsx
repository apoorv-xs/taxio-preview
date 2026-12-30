import { useState, useRef, FormEvent } from 'react';
import { Calendar, Car, Clock, MapPin, ShieldCheck, Star, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/site';

type TripType = 'One-Way' | 'Round-Trip' | 'Local / Airport';

const TRIP_TABS: TripType[] = ['One-Way', 'Round-Trip', 'Local / Airport'];
const LOCAL_PACKAGES = ['Airport Transfer', '4 Hrs / 40 km', '8 Hrs / 80 km', '12 Hrs / 120 km'];
const LOCAL_DROP_LABEL = 'Jaipur Airport / Local';

function getLocalDateISO(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function HeroBooking() {
  const todayISO = getLocalDateISO(0);
  const tomorrowISO = getLocalDateISO(1);
  const savedDropRef = useRef('Delhi Airport');

  const [tripType, setTripType] = useState<TripType>('One-Way');
  const [pickup, setPickup] = useState('Jaipur');
  const [drop, setDrop] = useState('Delhi Airport');
  const [date, setDate] = useState(todayISO);
  const [pickupTime, setPickupTime] = useState('09:00');
  const [returnDate, setReturnDate] = useState(tomorrowISO);
  const [localPackage, setLocalPackage] = useState('Airport Transfer');
  const [carType, setCarType] = useState('SUV (Crysta / Ertiga)');
  const [lastWaUrl, setLastWaUrl] = useState<string | null>(null);

  const handleTabChange = (nextTab: TripType) => {
    if (nextTab === 'Local / Airport' && tripType !== 'Local / Airport') {
      if (drop && drop !== LOCAL_DROP_LABEL) {
        savedDropRef.current = drop;
      }
      setDrop(LOCAL_DROP_LABEL);
    } else if (nextTab !== 'Local / Airport' && tripType === 'Local / Airport') {
      setDrop(savedDropRef.current || 'Delhi Airport');
    }
    setTripType(nextTab);
  };

  const handleTravelDateChange = (nextDate: string) => {
    setDate(nextDate);
    if (returnDate && nextDate && nextDate > returnDate) {
      setReturnDate(nextDate);
    }
  };

  const handleBookingSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hi ${SITE_CONFIG.brandName}, I would like to book a ${tripType} Taxi:`,
      `Pickup: ${pickup || 'Not specified'}`,
      `Drop: ${drop || LOCAL_DROP_LABEL}`,
      `Travel Date: ${date}`,
      `Pickup Time: ${pickupTime || '09:00'}`,
    ];
    if (tripType === 'Round-Trip' && returnDate) {
      lines.push(`Return Date: ${returnDate}`);
    }
    if (tripType === 'Local / Airport') {
      lines.push(`Package: ${localPackage}`);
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
      className="relative min-h-[600px] lg:min-h-[680px] flex items-center bg-navy overflow-hidden"
    >
      <img
        src={SITE_CONFIG.hero.image}
        alt="Golden hour view of Amer Fort and palaces in Jaipur, Rajasthan"
        className="absolute inset-0 w-full h-full object-cover object-center"
        loading="eager"
        fetchPriority="high"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(100deg, rgba(11,18,33,0.92) 0%, rgba(11,18,33,0.78) 48%, rgba(11,18,33,0.55) 100%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-10 lg:py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-gold/40 px-3.5 py-1.5 backdrop-blur-sm mb-4 lg:mb-6">
              <ShieldCheck className="w-4 h-4 text-gold shrink-0" />
              <span className="text-xs font-medium tracking-wide text-gold-light">
                {SITE_CONFIG.hero.badge}
              </span>
            </div>

            <h1 className="font-serif-display text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight">
              {SITE_CONFIG.hero.title}
            </h1>

            <p className="mt-3 lg:mt-5 text-sm sm:text-lg text-white/85 max-w-xl leading-relaxed">
              {SITE_CONFIG.hero.subtitle}
            </p>

            <div className="hidden lg:flex mt-8 flex-wrap items-center gap-4">
              <a
                href="#booking-widget"
                className="inline-flex items-center gap-2 rounded-lg bg-gold hover:bg-gold-light text-navy font-semibold px-6 py-3.5 text-sm transition-colors shadow-lg shadow-black/20"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Get Fare on WhatsApp</span>
              </a>
              <a
                href="#packages"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/5 hover:bg-white/10 text-white font-semibold px-6 py-3.5 text-sm transition-colors backdrop-blur-sm"
              >
                <span>Explore Packages</span>
              </a>
            </div>

            <div className="hidden lg:inline-flex mt-8 flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/80">
              <span className="inline-flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 text-gold fill-gold" />
                <span>4.9/5 Verified Trips</span>
              </span>
              <span className="w-1 h-1 rounded-full bg-gold/60" />
              <span>Clean AC Vehicles</span>
              <span className="w-1 h-1 rounded-full bg-gold/60" />
              <span>No Hidden Return Charges</span>
            </div>
          </div>

          {/* Right Instant Cab Booking Widget */}
          <div id="booking-widget" className="lg:col-span-5 scroll-mt-24">
            <div className="bg-white rounded-2xl shadow-2xl shadow-black/30 border border-white/20 overflow-hidden">
              <div className="bg-navy-light px-5 py-3.5 border-b border-white/10 flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-gold font-semibold">
                    Instant Enquiry
                  </p>
                  <h2 className="font-serif-display text-lg sm:text-xl text-white font-semibold mt-0.5">
                    Book Your Cab on WhatsApp
                  </h2>
                </div>
                <span className="inline-flex items-center rounded-full bg-terracotta px-2.5 py-1 text-xs font-semibold text-white shrink-0">
                  24/7
                </span>
              </div>

              <form onSubmit={handleBookingSubmit} className="p-4 sm:p-6 space-y-3.5 sm:space-y-4">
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
                        onClick={() => handleTabChange(tab)}
                        className={`text-xs font-semibold py-2 px-1 rounded-lg transition-all ${
                          active
                            ? 'bg-navy text-white shadow-sm'
                            : 'text-navy/75 hover:text-navy'
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="booking-pickup"
                      className="text-xs font-semibold text-navy/85 mb-1 flex items-center gap-1.5"
                    >
                      <MapPin className="w-3.5 h-3.5 text-gold-dark shrink-0" />
                      Pickup Location
                    </label>
                    <input
                      id="booking-pickup"
                      type="text"
                      required
                      value={pickup}
                      onChange={(e) => setPickup(e.target.value)}
                      placeholder="e.g. Jaipur"
                      className="w-full rounded-lg border border-navy/15 bg-ivory/60 px-3 py-2.5 text-sm text-navy placeholder:text-navy/60 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/25"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-drop"
                      className="text-xs font-semibold text-navy/85 mb-1 flex items-center gap-1.5"
                    >
                      <MapPin className="w-3.5 h-3.5 text-gold-dark shrink-0" />
                      Drop Location
                    </label>
                    <input
                      id="booking-drop"
                      type="text"
                      required
                      value={drop}
                      onChange={(e) => {
                        setDrop(e.target.value);
                        if (tripType !== 'Local / Airport') {
                          savedDropRef.current = e.target.value;
                        }
                      }}
                      placeholder="e.g. Agra / Delhi"
                      className="w-full rounded-lg border border-navy/15 bg-ivory/60 px-3 py-2.5 text-sm text-navy placeholder:text-navy/60 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/25"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <label
                        htmlFor="booking-date"
                        className="text-xs font-semibold text-navy/85 flex items-center gap-1.5"
                      >
                        <Calendar className="w-3.5 h-3.5 text-gold-dark shrink-0" />
                        Travel Date
                      </label>
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleTravelDateChange(todayISO)}
                          className={`text-xs font-semibold px-3 py-1.5 rounded-md border transition-colors ${
                            date === todayISO
                              ? 'bg-navy text-white border-navy'
                              : 'bg-ivory text-navy/80 border-navy/15 hover:border-gold'
                          }`}
                        >
                          Today
                        </button>
                        <button
                          type="button"
                          onClick={() => handleTravelDateChange(tomorrowISO)}
                          className={`text-xs font-semibold px-3 py-1.5 rounded-md border transition-colors ${
                            date === tomorrowISO
                              ? 'bg-navy text-white border-navy'
                              : 'bg-ivory text-navy/80 border-navy/15 hover:border-gold'
                          }`}
                        >
                          Tomorrow
                        </button>
                      </div>
                    </div>
                    <input
                      id="booking-date"
                      type="date"
                      required
                      min={todayISO}
                      value={date}
                      onChange={(e) => handleTravelDateChange(e.target.value)}
                      className="w-full rounded-lg border border-navy/15 bg-ivory/60 px-3 py-2.5 text-sm text-navy focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/25"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-time"
                      className="text-xs font-semibold text-navy/85 mb-1 sm:mb-[22px] flex items-center gap-1.5"
                    >
                      <Clock className="w-3.5 h-3.5 text-gold-dark shrink-0" />
                      Pickup Time
                    </label>
                    <input
                      id="booking-time"
                      type="time"
                      required
                      value={pickupTime}
                      onChange={(e) => setPickupTime(e.target.value)}
                      className="w-full rounded-lg border border-navy/15 bg-ivory/60 px-3 py-2.5 text-sm text-navy focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/25"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {tripType === 'Round-Trip' && (
                    <div>
                      <label
                        htmlFor="booking-return-date"
                        className="text-xs font-semibold text-navy/85 mb-1 flex items-center gap-1.5"
                      >
                        <Calendar className="w-3.5 h-3.5 text-gold-dark shrink-0" />
                        Return Date
                      </label>
                      <input
                        id="booking-return-date"
                        type="date"
                        required
                        min={date || todayISO}
                        value={returnDate}
                        onChange={(e) => setReturnDate(e.target.value)}
                        className="w-full rounded-lg border border-navy/15 bg-ivory/60 px-3 py-2.5 text-sm text-navy focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/25"
                      />
                    </div>
                  )}

                  {tripType === 'Local / Airport' && (
                    <div>
                      <label
                        htmlFor="booking-local-package"
                        className="text-xs font-semibold text-navy/85 mb-1 flex items-center gap-1.5"
                      >
                        <Car className="w-3.5 h-3.5 text-gold-dark shrink-0" />
                        Package / Type
                      </label>
                      <select
                        id="booking-local-package"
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
                    </div>
                  )}

                  <div className={tripType === 'One-Way' ? 'sm:col-span-2' : ''}>
                    <label
                      htmlFor="booking-car-type"
                      className="text-xs font-semibold text-navy/85 mb-1 flex items-center gap-1.5"
                    >
                      <Car className="w-3.5 h-3.5 text-gold-dark shrink-0" />
                      Car Type
                    </label>
                    <select
                      id="booking-car-type"
                      value={carType}
                      onChange={(e) => setCarType(e.target.value)}
                      className="w-full rounded-lg border border-navy/15 bg-ivory/60 pl-3 pr-8 py-2.5 text-sm text-navy focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/25"
                    >
                      <option>Sedan (Dzire / Etios)</option>
                      <option>SUV (Crysta / Ertiga)</option>
                      <option>Tempo (12-17 Seater)</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-navy hover:bg-navy-light text-white font-semibold py-3.5 px-4 text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-gold" />
                  <span>Get Fare on WhatsApp</span>
                </button>

                {lastWaUrl && (
                  <a
                    href={lastWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center text-xs font-semibold text-navy underline decoration-gold underline-offset-2 hover:text-gold-dark"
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
