import { ServiceItem, PackageItem, GalleryItem, Testimonial, FAQItem } from '../types';

// Images imported directly
import heroTentImg from '../assets/images/hero_wedding_tent_1786593435552.jpg';
import mandapDecorImg from '../assets/images/wedding_mandap_decor_1786593452763.jpg';
import lightingStageImg from '../assets/images/event_lighting_stage_1786593468151.jpg';
import vipSeatingImg from '../assets/images/catering_vip_seating_1786593484118.jpg';
import haldiDecorImg from '../assets/images/haldi_sangeet_decor_1786593501649.jpg';

export const BUSINESS_INFO = {
  name: "Balaji Tent House",
  tagline: "Royal Event & Wedding Decorators in Jaipur",
  subTagline: "Making Your Special Events Unforgettable with Royal Tents, Elegant Lighting, Mandap Decor, and Complete Event Management in Bhakrota, Jaipur.",
  phonePrimary: "+91 70141 40382",
  phoneRaw: "917014140382",
  email: "balajitenthouse077@gmail.com",
  address: "Bhakrota, Jaipur, Rajasthan 302026",
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14236.425141021463!2d75.6881765824982!3d26.86835150820067!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396c4c5f92271df5%3A0x6fb87c88a4b3d7c2!2sBhakrota%2C%20Jaipur%2C%20Rajasthan%20302026!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  workingHours: "Monday - Sunday: 9:00 AM - 9:00 PM",
  experienceYears: "15+",
  eventsCompleted: "1,200+",
  images: {
    hero: heroTentImg,
    mandap: mandapDecorImg,
    lighting: lightingStageImg,
    seating: vipSeatingImg,
    haldi: haldiDecorImg,
  }
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'wedding-tents',
    title: 'Royal Wedding Tents & Waterproof Pandals',
    subtitle: 'Luxurious, spacious and weatherproof tents custom-built for grand Jaipur weddings.',
    description: 'From grand German Hangar structures to traditional Rajasthani velvet pandals, we provide all-weather, high-ceiling tents that shield your guests while creating a majestic atmosphere.',
    fullDetails: [
      '100% Waterproof and Windproof Heavy-Duty Structures',
      'Custom Drapes & Ceiling Silk Canopy in Red, Gold, Ivory & Royal Blue',
      'Air-Cooled or Carpeted Flooring with Under-Deck Cushioning',
      'Majestic Entry Welcome Archways and Flower Gateways',
      'Scalable Capacity for 100 to 3,000+ Guests'
    ],
    image: heroTentImg,
    iconName: 'Tent',
    badge: 'Most Popular',
    priceStarting: '₹25,000'
  },
  {
    id: 'mandap-stage',
    title: 'Stage Decor & Wedding Mandap',
    subtitle: 'Exquisite floral mandaps, thematic backdrops, and royal throne seating setups.',
    description: 'Transform your Varmala and Phera ceremony with intricate floral arches, carved pillars, LED backdrop walls, and customized bride-groom entry stages.',
    fullDetails: [
      'Fresh Seasonal Marigold, Rose, Orchids & Lily Arrangements',
      'Carved Golden Rajasthani Jharokha & Palace Backdrop Themes',
      'Revolving & Hydraulic Stage Options for Varmala',
      'Royal Bride & Groom Maharaja Chairs / Thrones',
      'Fog & Pyro FX Setup for Grand Couple Entries'
    ],
    image: mandapDecorImg,
    iconName: 'Sparkles',
    badge: 'Royal Design',
    priceStarting: '₹18,000'
  },
  {
    id: 'lighting-ambient',
    title: 'Lighting & Stage Illumination',
    subtitle: 'Creative lighting designs, crystal chandeliers, Sharpy lights, and LED ambiance.',
    description: 'Brighten your celebrations with atmospheric glow effects, fairy light tunnels, architectural building uplighting, and stage beam lights to elevate video and photos.',
    fullDetails: [
      'Grand Crystal Chandeliers & Warm Fairy Light Canopies',
      'Sharpy Moving Head Lights, Par LED Spotlights & Lasers',
      'High-Resolution P3/P4 LED Video Walls for Live Feeds',
      'Ambient Garden & Boundary Illumination Strips',
      'Silent Heavy-Duty Generator Power Backup Available'
    ],
    image: lightingStageImg,
    iconName: 'Lightbulb',
    badge: 'Night Special',
    priceStarting: '₹12,000'
  },
  {
    id: 'seating-catering',
    title: 'VIP Furniture & Catering Setup',
    subtitle: 'Complete dining counter setups, VIP sofa lounges, round tables, and cushioned seating.',
    description: 'Ensure maximum comfort for your guests with premium royal sofa lounges, banquet chairs with satin bow covers, elegant dining buffet counters, and VIP lounge zones.',
    fullDetails: [
      'Luxury Velvet Leather VIP Sofa Sets & Glass Coffee Tables',
      'Round Banquet Tables with Satin Wraps & Table Centerpieces',
      'High-Grade Stainless Steel Buffets & Live Counter Setup',
      'Chairs with Clean Fabric Covers and Decorative Ribbons',
      'VIP Bar Stools, Lounge Couches & Traditional Gaddi-Baithak'
    ],
    image: vipSeatingImg,
    iconName: 'Armchair',
    badge: 'Comfort First',
    priceStarting: '₹15,000'
  },
  {
    id: 'sound-dj',
    title: 'Sound & Concert DJ Systems',
    subtitle: 'High-powered audio gear, line array speakers, DJ trusses, and wireless mics.',
    description: 'Keep the dance floor alive with crystal-clear acoustics, deep bass sound setups, custom DJ consoles, and sound reinforcement for live Shehnai or Sangeet bands.',
    fullDetails: [
      'JBL / RCF High-End Line Array Speakers & Heavy Subwoofers',
      'Professional DJ Console, Trussing & Moving Head Lights',
      'Wireless Handheld Mics & Lapel Setup for Baraat & Speeches',
      'Cold Pyro & Bubble/Fog Smoke FX during Sangeet Performances',
      'Dedicated On-Site Audio Engineer throughout the Event'
    ],
    image: lightingStageImg,
    iconName: 'Music',
    badge: 'High Power',
    priceStarting: '₹10,000'
  },
  {
    id: 'haldi-mehendi',
    title: 'Haldi & Sangeet Theme Decor',
    subtitle: 'Vibrant marigold decor, brass urlis, photo booths, and Rajasthani folk setups.',
    description: 'Bring energetic colors to your pre-wedding rituals with customized marigold flower decor, swing seats (jhula), colorful drapes, and interactive photo booth corners.',
    fullDetails: [
      'Traditional Brass Urli for Couple Haldi Bath Ceremony',
      'Floral Jhula (Decorated Swing) with Yellow & Orange Fabrics',
      'Printed Photobooth Backdrop Frames with Props',
      'Rajasthani Puppet, Umbrella & Clay Pot Village Decor Elements',
      'Custom Matka & Floral Garland Backdrop for Mehendi Night'
    ],
    image: haldiDecorImg,
    iconName: 'Sun',
    badge: 'Festive & Fun',
    priceStarting: '₹14,000'
  }
];

export const PACKAGES_DATA: PackageItem[] = [
  {
    id: 'pkg-silver',
    title: 'Silver Celebration Package',
    subtitle: 'Ideal for Ring Ceremonies, Birthdays, Anniversaries & Intimate Gatherings.',
    price: '₹35,000',
    priceUnit: 'per event',
    guestCapacity: 'Up to 250 Guests',
    idealFor: 'Ring Ceremony / Sagan / Birthday',
    badge: 'Great Value',
    features: [
      'Waterproof Tent / Canopy Setup (40x60 ft)',
      'Classic Floral Backdrop Stage & Couple Seating',
      'Warm Fairy Lights & Ambient LED Spotlights',
      '150 Cushion Chairs with Satin Covers',
      '20 Banquet Round Tables with Linens',
      '12 Buffet Counters & Dining Setup',
      'Basic Sound System with DJ Mics'
    ]
  },
  {
    id: 'pkg-gold',
    title: 'Gold Royal Wedding Package',
    subtitle: 'Our most popular setup for grand wedding receptions & mandap ceremonies in Jaipur.',
    price: '₹85,000',
    priceUnit: 'per event',
    popular: true,
    guestCapacity: 'Up to 600 Guests',
    idealFor: 'Full Wedding & Reception Ceremony',
    badge: 'Most Popular',
    features: [
      'High-Ceiling Waterproof Pandal with Velvet Ceiling Drapes',
      'Royal Wedding Mandap with Fresh Roses, Marigolds & Carved Pillars',
      'Varmala Stage Decor with Hydraulic/Revolving Stage & Pyro FX',
      'Crystal Chandeliers + Sharpy Stage Lighting + LED Spotlights',
      'VIP Sofa Lounge (4 Sets) + 350 Banquet Chairs + Round Tables',
      'Full Dining Buffet Counter setup with Live Cooking Stalls',
      'JBL Sound System + DJ Truss + On-site Technician'
    ]
  },
  {
    id: 'pkg-royal',
    title: 'Royal Rajasthani Heritage Package',
    subtitle: 'Unmatched luxury with German Hangars, palace theme decor, LED screen & sound.',
    price: '₹1,75,000',
    priceUnit: 'per event',
    guestCapacity: '1,000+ Guests',
    idealFor: 'Grand Luxury Weddings & Multi-Day Functions',
    badge: 'Luxury Experience',
    features: [
      'German Hangar / Royal Silk Tent Enclosure (All-Weather)',
      'Palace Jharokha Floral Mandap with Custom Couple Entry Tunnel',
      'Cold Pyro Entry, Fog Cloud Machine & Sparkle Generators',
      'P3 High-Res LED Video Wall for Live Telecast & Memories',
      'VIP Leather Sofa Seating + 600+ Banquet Seats + Gaddi Baithak Zone',
      'Complete Catering Infrastructure with Warm Lighting',
      'Concert-Grade Line Array Sound System with DJ Console'
    ]
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Royal Night Mandap with Golden Drapery',
    category: 'mandap',
    categoryLabel: 'Wedding Mandap',
    image: mandapDecorImg,
    description: 'Traditional 4-pillar mandap adorned with fresh red roses and marigold garlands in Jaipur.',
    location: 'Bhakrota, Jaipur'
  },
  {
    id: 'g2',
    title: 'Illuminated Pandal Night Decor',
    category: 'lighting',
    categoryLabel: 'Lighting & Stage',
    image: lightingStageImg,
    description: 'High-intensity Sharpy beam lights and chandelier setups for a Sangeet dance night.',
    location: 'Ajmer Road, Jaipur'
  },
  {
    id: 'g3',
    title: 'Grand Wedding Tent Entrance',
    category: 'tents',
    categoryLabel: 'Waterproof Tents',
    image: heroTentImg,
    description: 'A 10,000 sq ft waterproof tent with velvet ceiling and crystal chandelier lighting.',
    location: 'Vaishali Nagar, Jaipur'
  },
  {
    id: 'g4',
    title: 'VIP Lounge & Satin Covered Dining',
    category: 'seating',
    categoryLabel: 'VIP Seating',
    image: vipSeatingImg,
    description: 'Plush velvet sofa setup with round tables for 500+ guests.',
    location: 'Sirsi Road, Jaipur'
  },
  {
    id: 'g5',
    title: 'Vibrant Haldi Ceremony Urli Setup',
    category: 'haldi',
    categoryLabel: 'Haldi & Sangeet',
    image: haldiDecorImg,
    description: 'Yellow floral backdrop with traditional brass urli for Haldi phera rituals.',
    location: 'Bhakrota, Jaipur'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 't1',
    name: 'Rajesh & Sunita Sharma',
    eventType: 'Grand Wedding Ceremony (700 Guests)',
    location: 'Bhakrota, Jaipur',
    date: 'February 2026',
    rating: 5,
    comment: 'Balaji Tent House organized our daughter\'s wedding in Bhakrota. The royal mandap decor and waterproof tenting were stunning! The lighting made the entire venue look like a palace at night.',
    verified: true
  },
  {
    id: 't2',
    name: 'Vikram Singh Rathore',
    eventType: 'Sangeet & Varmala Night',
    location: 'Sirsi Road, Jaipur',
    date: 'January 2026',
    rating: 5,
    comment: 'Prompt delivery, clean furniture, and fantastic sound system setup. Mr. Balaji and team managed everything seamlessly. Their pricing is very reasonable compared to city rates.',
    verified: true
  },
  {
    id: 't3',
    name: 'Pooja & Amit Khandelwal',
    eventType: 'Haldi & Ring Ceremony',
    location: 'Vaishali Nagar, Jaipur',
    date: 'December 2025',
    rating: 5,
    comment: 'The marigold floral decoration for our Haldi function was exact to what we wanted from Pinterest! All guests complimented the seating arrangement and warm hospitality.',
    verified: true
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    question: "Which areas in Jaipur do you serve?",
    answer: "We are headquartered in Bhakrota, Jaipur, and serve all major areas including Vaishali Nagar, Sirsi Road, Ajmer Road, Mansarovar, Jagatpura, Malviya Nagar, Amber, and surrounding wedding resorts across Jaipur and Rajasthan.",
    category: "General"
  },
  {
    question: "Are your tents 100% waterproof for monsoon or winter weddings?",
    answer: "Yes! We use commercial-grade heavy PVC waterproof canvas and German Hangar structures with sealed seams to protect against heavy rainfall, wind, or dust storms.",
    category: "Services"
  },
  {
    question: "How far in advance should I book Balaji Tent House for my wedding?",
    answer: "For peak wedding season months (November to February and April to May), we recommend booking at least 15 to 30 days in advance to secure preferred mandap designs and tent capacity.",
    category: "Booking"
  },
  {
    question: "Do you provide custom mandap and stage designs?",
    answer: "Absolutely! You can share your custom theme ideas, color scheme preferences, or photos with us, and our design team will build a tailor-made stage setup.",
    category: "Design"
  },
  {
    question: "Do you supply power generator (DG Set) backup for lighting and sound?",
    answer: "Yes, we can arrange silent diesel generator power backup (from 62.5 KVA to 125 KVA) to ensure uninterrupted power throughout your function.",
    category: "Services"
  }
];
