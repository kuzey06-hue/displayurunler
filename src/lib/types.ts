// Uygulama genelinde kullanılan tipler (tek kaynak).
// DB satırları snake_case; burada camelCase app tiplerine map ediyoruz.

export interface ProductVariant {
  label: string;
  options: string[];
}

export interface CatalogReference {
  brand: string;
  pdf_pages: number[];
  printed_pages: number[];
  codes: string[];
  material: string;
  technical_images: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  usageAreas: string[];
  shortDesc: string;
  description: string;
  image: string;
  images: string[];
  badge: string;
  variants: ProductVariant[];
  features: string[];
  inStock: boolean;
  fastDelivery: boolean;
  todayProduction: boolean;
  featured: boolean;
  sortOrder: number;
  active: boolean;
  catalog?: CatalogReference;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  icon: string;
  description: string;
  image: string;
  productCount: number;
  sortOrder: number;
}

export interface UsageArea {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  categories: string[];
  sortOrder: number;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  tags: string[];
  published: boolean;
  sortOrder: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  sortOrder: number;
}

export interface ReferenceItem {
  id: string;
  company: string;
  person: string;
  city: string;
  sector: string;
  comment: string;
  image: string;
  logo: string;
  rating: number;
  sortOrder: number;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  product: string;
  message: string;
  source: "form" | "whatsapp";
  status: "yeni" | "arandi" | "kapandi";
  createdAt: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface ContactSettings {
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
}

export interface SocialSettings {
  instagram: string;
  facebook: string;
  linkedin: string;
  youtube: string;
}

export interface SeoSettings {
  title: string;
  description: string;
}

export interface HomeSettings {
  heroTitle: string;
  heroSubtitle: string;
  ctaTitle: string;
  ctaSubtitle: string;
}

export interface SiteSettings {
  contact: ContactSettings;
  social: SocialSettings;
  seo: SeoSettings;
  home: HomeSettings;
  stats: Stat[];
}

// ---------- DB satır tipleri (snake_case) ----------
export interface ProductRow {
  id: string;
  slug: string;
  name: string;
  category: string;
  category_slug: string;
  usage_areas: string[] | null;
  short_desc: string;
  description: string;
  image: string;
  images: string[] | null;
  badge: string;
  variants: ProductVariant[] | null;
  features: string[] | null;
  in_stock: boolean;
  fast_delivery: boolean;
  today_production: boolean;
  featured: boolean;
  sort_order: number;
  active: boolean;
  catalog?: CatalogReference;
}

// ---------- Mapper'lar: DB satırı -> App tipi ----------
export const mapProduct = (r: ProductRow): Product => ({
  id: r.id,
  slug: r.slug,
  name: r.name,
  category: r.category ?? "",
  categorySlug: r.category_slug ?? "",
  usageAreas: r.usage_areas ?? [],
  shortDesc: r.short_desc ?? "",
  description: r.description ?? "",
  image: r.image ?? "",
  images: r.images ?? [],
  badge: r.badge ?? "",
  variants: r.variants ?? [],
  features: r.features ?? [],
  inStock: r.in_stock,
  fastDelivery: r.fast_delivery,
  todayProduction: r.today_production,
  featured: r.featured,
  sortOrder: r.sort_order ?? 0,
  active: r.active,
  catalog: r.catalog,
});

// App tipi -> DB satırı (insert/update için)
export const toProductRow = (p: Product): ProductRow => ({
  id: p.id,
  slug: p.slug,
  name: p.name,
  category: p.category,
  category_slug: p.categorySlug,
  usage_areas: p.usageAreas,
  short_desc: p.shortDesc,
  description: p.description,
  image: p.image,
  images: p.images,
  badge: p.badge,
  variants: p.variants,
  features: p.features,
  in_stock: p.inStock,
  fast_delivery: p.fastDelivery,
  today_production: p.todayProduction,
  featured: p.featured,
  sort_order: p.sortOrder,
  active: p.active,
});

