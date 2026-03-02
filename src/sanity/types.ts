export interface SiteSettings {
  restaurantName?: string;
  tagline?: string;
  address?: string;
  phone?: string;
  email?: string;
  heroImage?: { _type: string; asset?: { _ref: string } };
  aboutText?: string;
  announcement?: string;
  googleMapsEmbedUrl?: string;
}

export interface Hours {
  monday?: string;
  tuesday?: string;
  wednesday?: string;
  thursday?: string;
  friday?: string;
  saturday?: string;
  sunday?: string;
  specialHours?: string;
}

export interface MenuItem {
  _id: string;
  name: string;
  description?: string;
  price: number;
  image?: { _type: string; asset?: { _ref: string } };
  category: string;
  allergens?: string[];
}

export interface GalleryImage {
  _id: string;
  image: { _type: string; asset?: { _ref: string } };
  caption?: string;
}
