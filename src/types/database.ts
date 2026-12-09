export type ArtworkCategory =
  | 'Paintings'
  | 'Sculptures'
  | 'Installations'
  | 'Drawings'
  | 'Photography'
  | 'Mixed Media'
  | 'Contemporary';

export interface Artist {
  id: string;
  name: string;
  slug: string;
  title: string;
  bio: string;
  photo_url: string;
  education?: string;
  style?: string;
  quote?: string;
  notable_exhibitions?: string[];
  is_featured: boolean;
  created_at?: string;
}

export interface Artwork {
  id: string;
  title: string;
  slug: string;
  artist_id?: string;
  artist_name: string;
  category: ArtworkCategory;
  medium?: string;
  dimensions?: string;
  year?: string;
  price_text: string;
  is_featured: boolean;
  is_highlight: boolean;
  image_url: string;
  description?: string;
  status: 'available' | 'on_exhibition' | 'sold';
  created_at?: string;
}

export interface Exhibition {
  id: string;
  title: string;
  slug: string;
  status: 'upcoming' | 'current' | 'past';
  date_start: string;
  date_end: string;
  time_info: string;
  location: string;
  description: string;
  banner_image: string;
  gallery_images?: string[];
  video_url?: string;
  curator_note?: string;
  created_at?: string;
}

export interface Blog {
  id: string;
  title: string;
  slug: string;
  category: 'ART & CULTURE' | 'EXHIBITIONS' | 'ART HISTORY';
  published_at: string;
  read_time: string;
  author_name: string;
  excerpt: string;
  content: string;
  cover_image: string;
  is_published: boolean;
  created_at?: string;
}

export interface Catalogue {
  id: string;
  title: string;
  slug?: string;
  description: string;
  year: string;
  pdf_url: string;
  cover_image: string;
  is_featured?: boolean;
  is_active: boolean;
  created_at?: string;
}

export interface PreHomeConfig {
  enabled: boolean;
  quote: string;
  cta_text: string;
  cta_link: string;
  background_image: string;
}

export interface HomePageConfig {
  /** Full-bleed image slides shown at the top of the home page (managed in CMS). */
  carousel_images: string[];
  hero_heading: string;
  hero_subheading: string;
  hero_cta_text: string;
  hero_cta_link: string;
  hero_image: string;
  exhibition_eyebrow: string;
  exhibition_script: string;
  digital_catalogue_title: string;
  digital_catalogue_description: string;
  digital_catalogue_cta: string;
  visit_title: string;
  visit_subtitle: string;
  visit_cta: string;
  visit_image: string;
}

export interface Inquiry {
  id: string;
  full_name: string;
  email: string;
  subject: string;
  message: string;
  artwork_id?: string;
  status: 'new' | 'contacted' | 'resolved';
  created_at?: string;
}

export interface Subscriber {
  id: string;
  email: string;
  subscribed_at?: string;
}

export interface SiteSettings {
  site_title: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  timings: string;
  stat_years: string;
  stat_artworks: string;
  stat_artists: string;
  stat_visitors: string;
}
