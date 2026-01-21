
export type LocationCategory = 
  | 'Religious & Heritage' 
  | 'Family & Kids' 
  | 'Urban & Modern' 
  | 'Historical' 
  | 'Nature & Wildlife' 
  | 'Shopping & Local Markets' 
  | 'Food & Nightlife'
  | 'Art & Culture'
  | 'Catering/Meal Break';

export type TravelPurpose = 
  | 'Leisure' 
  | 'Educational/Cultural' 
  | 'Content Creation' 
  | 'Workation' 
  | 'Adventure/Solo';

export type TransportMode = 'Cab' | 'Bike' | 'Self-Driven Car';

export interface Shot {
  description: string;
  type: 'wide' | 'close-up' | 'drone' | 'timelapse' | 'b-roll' | 'talking-head';
  visualGoal: string;
}

export interface HotelOption {
  name: string;
  level: 'Budget' | 'Moderate' | 'Luxury';
  priceRange: string;
  rating: string;
  bookingUrl: string;
  parkingAvailable: boolean;
  notes: string;
}

export interface LocationDetail {
  id: string;
  name: string;
  category: LocationCategory;
  startTime: string;
  endTime: string;
  estimatedDuration: string;
  travelTimeToNext?: string;
  storyAngle: string;
  imageSearchQuery: string;
  shots: Shot[];
  shortsIdeas: string[];
  droneLegalStatus: string;
  droneShotIdeas: string[];
  rating?: string;
  priceLevel?: string;
}

export interface DailyItinerary {
  day: number;
  date: string;
  theme: string;
  timeline: LocationDetail[]; // Changed from locations to a full timeline including meals
  hotels: HotelOption[];
}

export interface SEOInsights {
  trendingKeywords: string[];
  suggestedTitles: string[];
  highReachHashtags: string[];
  targetAudience: string;
}

export interface PreProductionChecklist {
  gear: string[];
  logistics: string[];
  permits: string[];
}

export interface BrandCaption {
  language: 'English' | 'Hindi' | 'Hinglish';
  text: string;
}

export interface TripPlan {
  destination: string;
  origin: string;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  tripVibe: string;
  modeOfTransport: TransportMode;
  isRoundTrip?: boolean;
  itinerary: DailyItinerary[];
  seo: SEOInsights;
  preProduction: PreProductionChecklist;
  brandCaptions: BrandCaption[];
  searchGroundingLinks?: { title: string; uri: string }[];
}

export interface TripRequest {
  origin: string;
  destination: string;
  startDateTime: string;
  endDateTime: string;
  categories: LocationCategory[];
  purposes: TravelPurpose[];
  travelStyle: string;
  isRoundTrip: boolean;
  modeOfTransport: TransportMode;
}
