export interface BrandSocial {
  instagram?: string;
  facebook?: string;
}

export interface BrandContact {
  email?: string;
  phone?: string;
  address?: string;
  hours?: string;
  social?: BrandSocial;
}

export interface BrandConfig {
  name: string;
  logoUrl?: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaLabel: string;
  heroImage: string;
  aboutTitle: string;
  aboutDescription: string;
  aboutSecondaryText?: string;
  aboutImage?: string;
  contact: BrandContact;
}

export interface CategoryConfig {
  id: number;
  name: string;
  slug: string;
  image: string;
  description?: string;
}

export interface ProductReview {
  name: string;
  rating: number;
  comment: string;
  date?: string;
}

export interface ProductColorOption {
  name: string;
  hex: string;
}

export interface ProductConfig {
  id: number;
  name: string;
  slug: string;
  images: string[];
  price: number;
  currency: string;
  oldPrice?: number;
  description: string;
  shortDescription: string;
  material?: string;
  care?: string;
  categoryIds: number[];
  sizes?: string[];
  colors?: ProductColorOption[];
  inStock: boolean;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  reviews?: ProductReview[];
}

export interface LookbookItem {
  id: string;
  image: string;
  caption: string;
  alt: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  location?: string;
}

export interface SizeChartRow {
  size: string;
  chest: string;
  waist: string;
  length: string;
}

export interface PolicyItem {
  id: string;
  title: string;
  summary: string;
}

export interface StoreSettings {
  showStock: boolean;
  currencySymbol: string;
  enableWishlist: boolean;
  enableNewsletter: boolean;
  newsletterHeading?: string;
  newsletterSubtext?: string;
  shippingNote?: string;
  returnPolicyNote?: string;
  acceptedPayments: string[];
  sizeChart?: SizeChartRow[];
  policies?: PolicyItem[];
}

export interface StoreConfig {
  brand: BrandConfig;
  categories: CategoryConfig[];
  products: ProductConfig[];
  lookbook: LookbookItem[];
  testimonials: TestimonialItem[];
  settings: StoreSettings;
}

export interface CartItem {
  product: ProductConfig;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export type ActiveRoute =
  | { page: 'home' }
  | { page: 'category'; slug: string }
  | { page: 'product'; slug: string }
  | { page: 'contact' };
