export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  fullDetails: string[];
  image: string;
  iconName: string;
  badge?: string;
  priceStarting: string;
}

export interface PackageItem {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  priceUnit: string;
  popular?: boolean;
  guestCapacity: string;
  features: string[];
  idealFor: string;
  badge: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'mandap' | 'lighting' | 'seating' | 'haldi' | 'tents';
  categoryLabel: string;
  image: string;
  description: string;
  location: string;
}

export interface Testimonial {
  id: string;
  name: string;
  eventType: string;
  location: string;
  date: string;
  rating: number;
  comment: string;
  verified: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface QuoteInputs {
  eventType: 'wedding' | 'reception' | 'sangeet_haldi' | 'birthday' | 'corporate';
  guestCount: number;
  tentType: 'standard_waterproof' | 'royal_velvet' | 'german_hangar';
  stageDecor: 'classic_floral' | 'royal_mandap' | 'theme_canopy';
  lightingLevel: 'ambient_fairy' | 'chandelier_sharpy' | 'full_laser_led';
  seatingOption: 'standard_banquet' | 'vip_sofa_lounge';
  soundSystem: 'party_speakers' | 'jbl_concert_line_array';
  includeCateringSetup: boolean;
}

export interface QuoteResult {
  minEstimate: number;
  maxEstimate: number;
  itemizedBreakdown: { item: string; costEstimate: string }[];
}

export interface BookingForm {
  fullName: string;
  phone: string;
  email: string;
  eventType: string;
  eventDate: string;
  eventLocation: string;
  expectedGuests: string;
  additionalNotes: string;
}
