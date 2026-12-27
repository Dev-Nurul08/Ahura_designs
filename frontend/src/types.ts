export interface StudioMilestone {
  label: string;
  value: string;
  numeric: number;
  suffix: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface CoreService {
  id: string;
  code: string;
  title: string;
  short: string;
  description: string;
  image: string;
  plate_color: string;
  deliverables: string[];
}

export interface CatalogItem {
  name: string;
  category: 'Marketing' | 'Signage' | 'Corporate' | 'Specialty';
}

export interface Testimonial {
  id: string;
  quote: string;
  client: string;
  role: string;
  logo: string;
}

export interface StudioProfile {
  lead_id: string;
  business_name: string;
  tagline: string;
  subtitle: string;
  category: string;
  founded_year: number;
  founder: string;
  domain: string;
  website_url: string;
  location: {
    address_line: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
    full_address: string;
    latitude: number;
    longitude: number;
    maps_embed_url: string;
    maps_directions_url: string;
  };
  contact: {
    phones: string[];
    primary_phone: string;
    secondary_phone: string;
    email: string;
  };
  story: {
    headline: string;
    body: string;
  };
  milestones: StudioMilestone[];
  why_choose_us: WhyChooseItem[];
  core_services: CoreService[];
  full_service_catalog: CatalogItem[];
  testimonials: Testimonial[];
  clients: string[];
}
