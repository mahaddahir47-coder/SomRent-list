export interface City {
  id: string;
  name_en: string;
  name_so: string;
}

export interface District {
  id: string;
  cityId: string;
  name_en: string;
  name_so: string;
}

export interface Property {
  id: string;
  title_en: string;
  title_so: string;
  propertyType: 'apartment' | 'house' | 'shop' | 'office' | 'compound';
  cityId: string;
  districtId: string;
  address_en: string;
  address_so: string;
  totalUnits: number;
}

export interface Unit {
  id: string;
  propertyId: string;
  unitNumber: string;
  sizeSqM: number;
  bedrooms: number;
  bathrooms: number;
  furnished: boolean;
}

export interface Listing {
  id: string;
  propertyId: string;
  unitId?: string;
  title_en: string;
  title_so: string;
  description_en: string;
  description_so: string;
  pricePerMonth: number;
  depositAmount: number;
  status: 'available' | 'pending' | 'rented' | 'hidden';
  isFeatured: boolean;
  propertyType: 'apartment' | 'house' | 'shop' | 'office' | 'compound';
  cityId: string;
  districtId: string;
  bedrooms: number;
  bathrooms: number;
  furnished: boolean;
  availableFrom: string; // YYYY-MM-DD
  amenities: string[]; // List of Amenity IDs
  photos: string[]; // List of URLs
  createdAt: string; // ISO string
}

export interface Amenity {
  id: string;
  name_en: string;
  name_so: string;
  icon: string; // Lucide icon name
}

export interface Inquiry {
  id: string;
  listingId: string;
  name: string;
  phone: string;
  email: string;
  preferredMoveInDate: string; // YYYY-MM-DD
  message: string;
  createdAt: string; // ISO string
}

export interface Application {
  id: string;
  listingId: string;
  name: string;
  phone: string;
  email: string;
  occupation: string;
  incomeRange: string;
  householdSize: number;
  preferredMoveInDate: string; // YYYY-MM-DD;
  notes: string;
  documentUrl?: string;
  createdAt: string; // ISO string
}

export interface SearchFilters {
  cityId: string;
  districtId: string;
  propertyType: string;
  minPrice: string;
  maxPrice: string;
  bedrooms: string;
  furnished: string;
  searchQuery: string;
}

export type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'featured';
