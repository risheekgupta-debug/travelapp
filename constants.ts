// FIX: Added missing constants to be used in ItineraryForm.tsx
export const FOOD_PREFERENCES: string[] = [
    'Vegetarian',
    'Vegan',
    'Gluten-Free',
    'Halal',
    'Kosher',
    'No Pork',
    'No Seafood',
    'Dairy-Free'
];

export const INTERESTS: string[] = [
    'History',
    'Art & Culture',
    'Nature & Outdoors',
    'Food',
    'Adventure',
    'Shopping',
    'Nightlife',
    'Relaxation',
    'Photography',
    'Beaches',
    'Wineries',
    'Museums',
    'Hiking',
    'Technology'
];

export const BUDGET_OPTIONS: { value: 'budget' | 'mid-range' | 'luxury'; label: string }[] = [
    { value: 'budget', label: 'Budget-Friendly ($)' },
    { value: 'mid-range', label: 'Mid-Range ($$)' },
    { value: 'luxury', label: 'Luxury ($$$)' },
];

export const TRAVEL_STYLES: { value: string; label: string }[] = [
    { value: 'Action-Packed', label: 'Action-Packed' },
    { value: 'Moderately Paced', label: 'Moderately Paced' },
    { value: 'Relaxed Pace', label: 'Relaxed Pace' },
    { value: 'Family-Friendly', label: 'Family-Friendly' },
    { value: 'Romantic Getaway', label: 'Romantic Getaway' },
    { value: 'Solo Traveler', label: 'Solo Traveler' },
    { value: 'Luxury & Exclusive', label: 'Luxury & Exclusive' },
    { value: 'Backpacking & Hostels', label: 'Backpacking & Hostels' },
    { value: 'Culinary Focus', label: 'Culinary Focus' },
    { value: 'Historical Deep Dive', label: 'Historical Deep Dive' },
    { value: 'Art & Culture Immersion', label: 'Art & Culture Immersion' },
    { value: 'Nature & Hiking', label: 'Nature & Hiking' },
    { value: 'Wellness & Spa Retreat', label: 'Wellness & Spa Retreat' },
    { value: 'Off-the-Beaten-Path', label: 'Off-the-Beaten-Path' },
    { value: 'Urban Explorer', label: 'Urban Explorer' },
    { value: 'Nightlife & Entertainment', label: 'Nightlife & Entertainment' },
    { value: 'Road Trip Adventure', label: 'Road Trip Adventure' },
    { value: 'Photography Focused', label: 'Photography Focused' },
];

export const CURRENCIES: { value: string; label: string }[] = [
    { value: 'USD', label: 'United States Dollar (USD)' },
    { value: 'EUR', label: 'Euro (EUR)' },
    { value: 'GBP', label: 'British Pound (GBP)' },
    { value: 'JPY', label: 'Japanese Yen (JPY)' },
    { value: 'CAD', label: 'Canadian Dollar (CAD)' },
    { value: 'AUD', label: 'Australian Dollar (AUD)' },
    { value: 'CHF', label: 'Swiss Franc (CHF)' },
    { value: 'CNY', label: 'Chinese Yuan (CNY)' },
    { value: 'INR', label: 'Indian Rupee (INR)' },
];

export const HOTEL_STAR_RATINGS: { value: string; label: string }[] = [
    { value: 'any', label: 'Any Rating' },
    { value: '3', label: '3 Stars & Up' },
    { value: '4', label: '4 Stars & Up' },
    { value: '5', label: '5 Stars' },
];

/* existing content */
export const HOTEL_AMENITIES: string[] = [
    'Free Wi-Fi',
    'Swimming Pool',
    'Parking',
    'Restaurant',
    'Fitness Center',
    'Pet-Friendly',
    'Spa',
    'Air Conditioning',
    'Room Service',
    'Business Center',
];

export const DAY_COLORS: { light: string; dark: string }[] = [
    { light: 'from-sky-100 to-blue-100', dark: 'from-sky-900/50 to-blue-900/50' },
    { light: 'from-emerald-100 to-green-100', dark: 'from-emerald-900/50 to-green-900/50' },
    { light: 'from-rose-100 to-red-100', dark: 'from-rose-900/50 to-red-900/50' },
    { light: 'from-amber-100 to-yellow-100', dark: 'from-amber-900/50 to-yellow-900/50' },
    { light: 'from-violet-100 to-purple-100', dark: 'from-violet-900/50 to-purple-900/50' },
    { light: 'from-teal-100 to-cyan-100', dark: 'from-teal-900/50 to-cyan-900/50' },
    { light: 'from-pink-100 to-fuchsia-100', dark: 'from-pink-900/50 to-fuchsia-900/50' },
];

// A comprehensive list of world cities for autocomplete functionality.
// This is a representative sample; a full implementation would include thousands more.
export const WORLD_CITIES: string[] = [
  'Tokyo, Japan', 'Jakarta, Indonesia', 'Delhi, India', 'Manila, Philippines', 'Sao Paulo, Brazil',
  'Seoul, South Korea', 'Mumbai, India', 'Shanghai, China', 'Mexico City, Mexico', 'Guangzhou, China',
  'Cairo, Egypt', 'Beijing, China', 'New York, USA', 'Kolkata, India', 'Moscow, Russia', 'Bangkok, Thailand',
  'Buenos Aires, Argentina', 'Dhaka, Bangladesh', 'Osaka, Japan', 'Lagos, Nigeria', 'Istanbul, Turkey',
  'Karachi, Pakistan', 'Kinshasa, DR Congo', 'Shenzhen, China', 'Bangalore, India', 'Ho Chi Minh City, Vietnam',
  'Tianjin, China', 'Lima, Peru', 'London, United Kingdom', 'Chennai, India', 'Bogota, Colombia',
  'Lahore, Pakistan', 'Chengdu, China', 'Hyderabad, India', 'Wuhan, China', 'Rio de Janeiro, Brazil',
  'Hong Kong, China', 'Chongqing, China', 'Ahmedabad, India', 'Kuala Lumpur, Malaysia', 'Paris, France',
  'Los Angeles, USA', 'Madrid, Spain', 'Singapore, Singapore', 'Toronto, Canada', 'Sydney, Australia',
  'Rome, Italy', 'Berlin, Germany', 'Dubai, UAE', 'Amsterdam, Netherlands', 'Vienna, Austria',
  'Zurich, Switzerland', 'Stockholm, Sweden', 'Copenhagen, Denmark', 'Dublin, Ireland', 'Prague, Czech Republic',
  'Athens, Greece', 'Lisbon, Portugal', 'Helsinki, Finland', 'Oslo, Norway', 'Warsaw, Poland',
  'Budapest, Hungary', 'Brussels, Belgium', 'Cape Town, South Africa', 'Nairobi, Kenya', 'Accra, Ghana',
  'Casablanca, Morocco', 'Santiago, Chile', 'Caracas, Venezuela', 'Montevideo, Uruguay', 'Havana, Cuba',
  'San Francisco, USA', 'Chicago, USA', 'Miami, USA', 'Las Vegas, USA', 'Honolulu, USA', 'Vancouver, Canada',
  'Montreal, Canada', 'Mexico City, Mexico', 'Cancun, Mexico', 'Panama City, Panama', 'San Jose, Costa Rica',
  'Auckland, New Zealand', 'Wellington, New Zealand', 'Melbourne, Australia', 'Perth, Australia',
  'Riyadh, Saudi Arabia', 'Doha, Qatar', 'Abu Dhabi, UAE', 'Muscat, Oman', 'Manama, Bahrain',
  'Tel Aviv, Israel', 'Jerusalem, Israel', 'Amman, Jordan', 'Beirut, Lebanon', 'Nicosia, Cyprus',
  'Reykjavik, Iceland', 'Edinburgh, United Kingdom', 'Manchester, United Kingdom', 'Barcelona, Spain',
  'Munich, Germany', 'Frankfurt, Germany', 'Milan, Italy', 'Florence, Italy', 'Venice, Italy',
  'Kyoto, Japan', 'Fukuoka, Japan', 'Sapporo, Japan', 'Busan, South Korea', 'Taipei, Taiwan'
];