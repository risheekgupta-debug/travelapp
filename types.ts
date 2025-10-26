export interface DestinationInput {
  name: string;
  days: number;
}

export interface TripInput {
  origin: string;
  destinations: DestinationInput[];
  startDate: string;
  endDate?: string;
  adults: number;
  children: number;
  budget: 'budget' | 'mid-range' | 'luxury';
  travelStyle: string;
  interests: string[];
  foodPreferences: string[];
  constraints: string;
  preferredTransport: string[];
  currency: string;
  hotelStarRating?: string;
  hotelAmenities?: string[];
  optimizeRoute?: boolean;
  
  // These are calculated in App.tsx and passed to geminiService
  destination: string; 
  duration: number;
  people: number;
}

export interface Activity {
  startTime: string;
  endTime: string;
  name: string;
  type: string;
  description: string;
  estimatedCostLocal: number;
  bookingLink?: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  phone?: string;
  insiderTip?: string;
  distanceFromHotel?: string;
  mustDoTip?: string;
  mustHaveItem?: string;
  mustTryFood?: string;
  userReviews?: string[];
}

export interface DayPlan {
  day: number;
  theme: string;
  activities: Activity[];
}

export interface DestinationDetails {
  city: string;
  country: string;
  latitude: number;
  longitude: number;
}

export interface PerPersonCostCategory {
  category: string;
  localCurrency: number;
}

export interface FlightOption {
    airline: string;
    flightNumber: string;
    departureTime: string; // ISO 8601 format
    arrivalTime: string;   // ISO 8601 format
    originAirport: string; // e.g., "San Francisco (SFO)"
    destinationAirport: string; // e.g., "Tokyo (NRT)"
    duration: string;
    stops: number;
    layoverInfo?: string;
    price: number;
    bookingLink: string;
}

export interface AccommodationOption {
    name: string;
    type: string; // e.g., 'Hotel', 'Apartment', 'Hostel'
    provider: string; // e.g., 'Booking.com', 'Airbnb', 'Hostelworld'
    rating: number;
    pricePerNight: number;
    amenities: string[];
    bookingLink: string;
}

export interface AirportTransferOption {
    type: string;
    estimatedCostMinLocal: number;
    estimatedCostMaxLocal: number;
    estimatedTime: string;
    description: string;
    bookingLink?: string;
}

export interface DosAndDonts {
    dos: string[];
    donts: string[];
}

export interface CustomsInfo {
    allowance: string;
    restrictions: string;
    tip?: string;
}

export interface MustDoItem {
    title: string;
    description: string;
}

export interface MustBuyItem {
    name: string;
    description: string;
    avgPriceLocal: number;
}

export interface MustTryItem {
    name: string;
    description: string;
    avgPriceLocal: number;
}

export interface LocalAppSuggestion {
    appName: string;
    category: string;
    description: string;
    androidLink: string;
    iosLink: string;
}

export interface LocalPhrase {
    phrase: string;
    translation: string;
}

export interface LocalSimInfo {
    provider: string;
    planDetails: string;
    priceLocal: number;
    purchaseLocations: string;
}

export interface PackingListItemDetail {
    name: string;
    checked: boolean;
}

export interface PackingListItem {
    category: string;
    items: PackingListItemDetail[];
}

export interface TravelInsuranceInfo {
    importance: string;
    coverageTypes: string[];
    comparisonLink: string;
}

export interface VisaInfo {
    officeInfo: string;
    timeline: string;
    documents: string[];
}

export interface OfflineMapInstructions {
    androidSteps: string[];
    iosSteps: string[];
}

export interface ItineraryPlan {
  id: string;
  tripTitle: string;
  destination: DestinationDetails;
  durationDays: number;
  numberOfTravelers: number;
  currencyLocal: string;
  totalEstimatedCostLocal: number;
  perPersonCosts: PerPersonCostCategory[];
  days: DayPlan[];
  suggestedActivities?: Activity[];
  flightOptions?: FlightOption[];
  accommodationOptions?: AccommodationOption[];
  airportTransferOptions?: AirportTransferOption[];
  dosAndDonts?: DosAndDonts;
  customsInfo?: CustomsInfo;
  mustDo?: MustDoItem[];
  mustBuy?: MustBuyItem[];
  mustTry?: MustTryItem[];
  localApps?: LocalAppSuggestion[];
  localPhrases?: LocalPhrase[];
  localSimInfo?: LocalSimInfo;
  packingList?: PackingListItem[];
  travelInsurance?: TravelInsuranceInfo;
  visaInfo?: VisaInfo;
  offlineMapInstructions?: OfflineMapInstructions;
}

export interface NearbyAttraction {
    name: string;
    type: string;
    latitude: number;
    longitude: number;
}