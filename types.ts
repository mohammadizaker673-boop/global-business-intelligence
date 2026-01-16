
export enum BusinessStatus {
  NEW = 'Newly opened',
  ACTIVE = 'Active',
  UPDATED = 'Updated',
  INACTIVE = 'Temporarily inactive',
  CLOSED = 'Closed'
}

export interface GeoLocation {
  lat: number;
  lng: number;
}

export interface BusinessRecord {
  id: string; // Unique fingerprint
  name: string;
  category: string;
  address: string;
  location: GeoLocation;
  registrationDate: string;
  status: BusinessStatus;
  confidence: number; // Matching confidence between OSM and Registry
  osmData?: any;
  registryData?: any;
  
  // Location details
  country?: string;
  state?: string;
  city?: string;
  
  // Enrichment data
  website?: string;
  phone?: string;
  email?: string;
  linkedin_url?: string;
  enriched?: boolean;
  enriched_at?: string;
}

export interface Snapshot {
  id: string;
  date: string;
  cityId: string;
  businessCount: number;
  newCount: number;
  closedCount: number;
  businesses: BusinessRecord[];
}

export interface City {
  id: string;
  name: string;
  country: string;
  continent: string;
  state?: string; // For US cities
  population?: number;
}

export interface AlertConfig {
  id: string;
  industry: string;
  minConfidence: number;
  onlyNew: boolean;
  active: boolean;
}

export interface BusinessNotification {
  id: string;
  businessId: string;
  businessName: string;
  alertId: string;
  timestamp: string;
}

export interface AppState {
  selectedContinent: string | null;
  selectedCountry: string | null;
  selectedCity: City | null;
  snapshots: Snapshot[];
  currentSnapshot: Snapshot | null;
  isLoading: boolean;
  error: string | null;
}
