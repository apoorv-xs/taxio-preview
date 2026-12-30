export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlight: string;
  whatsappText: string;
}

export interface FleetItem {
  id: string;
  name: string;
  models: string;
  rate: string;
  description: string;
  passengers: string;
  luggage: string;
  driver: string;
  ac: string;
  badge?: string;
}

export interface TourPackage {
  id: string;
  title: string;
  duration: string;
  rating: string;
  reviews: number;
  image: string;
  priceFrom: string;
  summary: string;
  highlights: string[];
  itinerary: { day: string; title: string; details: string }[];
  inclusions: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  trip: string;
  rating: number;
}

export const SITE_CONFIG = {
  brandName: 'TAXIO',
  tagline: 'Your Journey, Our Responsibility',
  phoneDisplay: '+91 98765 43210',
  phoneHref: '+919876543210',
  whatsappNumber: '919876543210',
  email: 'bookings@taxioindia.com',
  city: 'Jaipur, Rajasthan',
  address: 'MI Road, Near Panch Batti, Jaipur, Rajasthan 302001',
  ratingSummary: '4.9 / 5 Average Rating from 850+ Verified Trips',
  hours: 'Open 24 Hours, 7 Days a Week',
  hero: {
    badge: 'Trusted Rajasthan & All-India Cab Partner',
    title: 'Your Journey, Perfectly Crafted',
    subtitle:
      'Chauffeur-driven outstation cabs, punctual airport transfers, and curated Rajasthan tours with transparent fares and instant WhatsApp confirmation.',
    image: './images/hero-rajasthan.jpg',
  },
  services: [
    {
      id: 'oneway',
      title: 'Oneway Taxi',
      subtitle: 'Pay Only For Your Ride',
      description:
        'Book a reliable one-way intercity cab with zero return fare. Enjoy clean AC vehicles, verified highway drivers, and guaranteed on-time pickups.',
      highlight: 'No return charges',
      whatsappText: 'Hi TAXIO, I would like to book a Oneway Taxi. Please share the best fare.',
    },
    {
      id: 'roundtrip',
      title: 'Roundtrip Taxi',
      subtitle: 'Flexible Return Timings',
      description:
        'Plan your family holiday, weekend getaway, or business visit with the same trusted driver throughout your journey and complete schedule flexibility.',
      highlight: 'Same driver throughout',
      whatsappText: 'Hi TAXIO, I would like to book a Roundtrip Taxi. Please share options.',
    },
    {
      id: 'local',
      title: 'Local & Airport Taxi',
      subtitle: 'City Rides & On-Time Transfers',
      description:
        'Quick and dependable pickups for Jaipur Airport, railway stations, full-day sightseeing, shopping, or corporate meetings with upfront fares.',
      highlight: '24/7 airport pickup',
      whatsappText: 'Hi TAXIO, I need a Local / Airport Taxi in Jaipur. Please confirm availability.',
    },
    {
      id: 'tempo',
      title: 'Tempo Traveller / Group Travel',
      subtitle: '12 to 17 Seater Luxury Coaches',
      description:
        'Spacious pushback seating, dual AC, generous luggage room, and experienced tour chauffeurs ideal for weddings, pilgrimages, and large family groups.',
      highlight: '12 to 17 seater AC',
      whatsappText: 'Hi TAXIO, I would like a quote for a Tempo Traveller for group travel.',
    },
  ] as ServiceItem[],
  fleet: [
    {
      id: 'sedan',
      name: 'Sedan',
      models: 'Swift Dzire / Toyota Etios',
      rate: 'INR 12 / km',
      description: 'Comfortable and economical choice for solo travelers, couples, and city rides.',
      passengers: 'Fits 4 Passengers',
      luggage: '2 Medium Bags',
      driver: '4+1 Driver',
      ac: 'AC Included',
    },
    {
      id: 'suv',
      name: 'SUV',
      models: 'Innova Crysta / Maruti Ertiga',
      rate: 'INR 15 - 20 / km',
      description: 'Spacious premium comfort with generous legroom for families and highway tours.',
      passengers: 'Fits 6-7 Passengers',
      luggage: '4 Large Bags',
      driver: '7+1 Driver',
      ac: 'Dual Zone AC',
      badge: 'Most Popular',
    },
    {
      id: 'tempo',
      name: 'Tempo Traveller',
      models: '12-17 Seater Executive Coach',
      rate: 'INR 26 / km',
      description: 'Pushback recliner seats built for weddings, corporate outings, and group tours.',
      passengers: 'Fits 12-17 Passengers',
      luggage: 'Overhead + Boot',
      driver: 'Experienced Chauffeur',
      ac: 'Full Roof AC',
    },
  ] as FleetItem[],
  packages: [
    {
      id: 'rajasthan-heritage',
      title: 'Rajasthan Heritage',
      duration: '6 Days / 5 Nights',
      rating: '4.9',
      reviews: 184,
      image: './images/pkg-heritage.jpg',
      priceFrom: 'Custom Quote on WhatsApp',
      summary:
        'Experience royal forts, desert sunsets, and grand palace courtyards across Jaipur, Jodhpur, and Jaisalmer in a private AC cab.',
      highlights: ['Amer Fort & Hawa Mahal', 'Mehrangarh Fort, Jodhpur', 'Sam Sand Dunes Sunset', 'Dedicated AC Chauffeur'],
      itinerary: [
        { day: 'Day 1', title: 'Arrival in Jaipur', details: 'Airport/station pickup, hotel transfer, evening at Birla Mandir and local bazaars.' },
        { day: 'Day 2', title: 'Pink City Sightseeing', details: 'Amer Fort, Jal Mahal, City Palace, Jantar Mantar, and Hawa Mahal.' },
        { day: 'Day 3', title: 'Jaipur to Jodhpur', details: 'Scenic highway drive to the Blue City with evening stroll around Clock Tower.' },
        { day: 'Day 4', title: 'Jodhpur to Jaisalmer', details: 'Visit Mehrangarh Fort and Jaswant Thada before driving toward the Golden City.' },
        { day: 'Day 5', title: 'Jaisalmer Desert Experience', details: 'Sonar Quila, Patwon Ki Haveli, and sunset visit at Sam Sand Dunes.' },
        { day: 'Day 6', title: 'Departure', details: 'Morning breakfast and punctual drop-off at Jaisalmer or Jodhpur station/airport.' },
      ],
      inclusions: ['Cab', 'Sightseeing', 'AC', 'Driver'],
    },
    {
      id: 'golden-triangle',
      title: 'Golden Triangle',
      duration: '5 Days / 4 Nights',
      rating: '5.0',
      reviews: 241,
      image: './images/pkg-golden-triangle.jpg',
      priceFrom: 'Custom Quote on WhatsApp',
      summary:
        'India is best introduced through Delhi, Agra, and Jaipur. Seamless intercity transfers with zero rush and flexible photo stops.',
      highlights: ['Taj Mahal at Sunrise', 'Agra Fort & Fatehpur Sikri', 'Jaipur Royal Forts', 'Private Highway Cab'],
      itinerary: [
        { day: 'Day 1', title: 'Delhi Heritage Tour', details: 'Pickup from hotel or airport covering India Gate, Qutub Minar, and Humayun Tomb.' },
        { day: 'Day 2', title: 'Delhi to Agra', details: 'Smooth expressway drive to Agra, Mehtab Bagh sunset view, and overnight stay.' },
        { day: 'Day 3', title: 'Taj Mahal & Drive to Jaipur', details: 'Early morning Taj Mahal visit, Agra Fort, then stop at Fatehpur Sikri en route.' },
        { day: 'Day 4', title: 'Jaipur Full Day', details: 'Explore Amer Fort, Hawa Mahal, City Palace, and artisan craft markets.' },
        { day: 'Day 5', title: 'Return Transfer', details: 'Relaxed morning and drop-off at Jaipur or Delhi Airport.' },
      ],
      inclusions: ['Cab', 'Sightseeing', 'AC', 'Driver'],
    },
    {
      id: 'one-day-jaipur',
      title: 'One-Day Jaipur / Agra / Ajmer-Pushkar',
      duration: '1 Day (12 Hours)',
      rating: '4.9',
      reviews: 312,
      image: './images/pkg-oneday.jpg',
      priceFrom: 'Fixed Day Fare',
      summary:
        'Crisp, well-paced same-day trips with doorstep pickup and return. Ideal for business travelers, families, and weekend plans.',
      highlights: ['Doorstep Pickup & Drop', 'Zero Hidden Charges', 'Choice of Sedan or SUV', 'Local Route Experts'],
      itinerary: [
        { day: 'Option A', title: 'Jaipur City Darshan', details: 'Amer Fort, Jal Mahal, Hawa Mahal, City Palace, Jantar Mantar, and Nahargarh Fort.' },
        { day: 'Option B', title: 'Same-Day Agra Taj Tour', details: 'Early departure from Jaipur with sunrise/midday Taj Mahal and Agra Fort visit.' },
        { day: 'Option C', title: 'Ajmer & Pushkar Trip', details: 'Visit Ajmer Sharif Dargah, Pushkar Lake, and Brahma Temple with comfortable return.' },
      ],
      inclusions: ['Cab', 'Sightseeing', 'AC', 'Driver'],
    },
    {
      id: 'udaipur-mount-abu',
      title: 'Udaipur & Mount Abu',
      duration: '4 Days / 3 Nights',
      rating: '4.8',
      reviews: 129,
      image: './images/pkg-udaipur.jpg',
      priceFrom: 'Custom Quote on WhatsApp',
      summary:
        'Lakeside serenity in Udaipur paired with cool Aravalli hill views in Mount Abu, driven at your own relaxed pace.',
      highlights: ['Lake Pichola Boat Point', 'City Palace & Sajjangarh', 'Dilwara Jain Temples', 'Nakki Lake Sunset'],
      itinerary: [
        { day: 'Day 1', title: 'Udaipur Lakes & Old City', details: 'Arrival, City Palace, Jagdish Temple, and evening breeze by Fateh Sagar Lake.' },
        { day: 'Day 2', title: 'Udaipur Sightseeing', details: 'Saheliyon Ki Bari, Sajjangarh Monsoon Palace, and peaceful evening at Lake Pichola.' },
        { day: 'Day 3', title: 'Drive to Mount Abu', details: 'Aravalli hill drive, Dilwara Temples, Guru Shikhar viewpoint, and Nakki Lake.' },
        { day: 'Day 4', title: 'Departure', details: 'Morning hill views followed by smooth drop-off at Abu Road or Udaipur station/airport.' },
      ],
      inclusions: ['Cab', 'Sightseeing', 'AC', 'Driver'],
    },
  ] as TourPackage[],
  testimonials: [
    {
      id: 't1',
      quote:
        'TAXIO made our Rajasthan trip effortless. The Innova Crysta was spotless, our driver arrived 15 minutes early every morning, and we never worried about a single route.',
      author: 'Priya & Rahul Sharma',
      trip: 'Rajasthan Heritage Tour',
      rating: 5,
    },
    {
      id: 't2',
      quote:
        'Booked a one-day Agra cab from Jaipur on WhatsApp at 10 PM and got instant confirmation. Transparent pricing with zero last-minute surprises.',
      author: 'Anita Menon',
      trip: 'One-Day Agra Transfer',
      rating: 5,
    },
    {
      id: 't3',
      quote:
        'We hired a 17-seater Tempo Traveller for a family wedding across Jaipur and Pushkar. Comfortable seating, courteous chauffeur, and smooth communication throughout.',
      author: 'Vikram Rathore',
      trip: 'Group Tempo Traveller Booking',
      rating: 5,
    },
  ] as TestimonialItem[],
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
