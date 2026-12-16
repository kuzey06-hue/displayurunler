import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import { catalogue, resolveCatalogue } from "@/data/catalog.mjs";
import {
  mapProduct,
  type Product,
  type ProductRow,
  type Category,
  type UsageArea,
  type BlogPost,
  type FaqItem,
  type ReferenceItem,
  type SiteSettings,
  type Stat,
} from "./types";

// ---------------- Basit in-memory cache ----------------
const cache = new Map<string, unknown>();

async function cached<T>(key: string, loader: () => Promise<T>): Promise<T> {
  if (cache.has(key)) return cache.get(key) as T;
  const pending = loader().then((data) => {
    if (cache.get(key) === pending) cache.set(key, data);
    return data;
  }).catch((error) => {
    if (cache.get(key) === pending) cache.delete(key);
    throw error;
  });
  cache.set(key, pending);
  return pending;
}

export function invalidateContentCache() {
  cache.clear();
}

// ---------------- Generic hook ----------------
function useAsync<T>(key: string, loader: () => Promise<T>, fallback: T) {
  const [data, setData] = useState<T>(fallback);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    cached(key, loader)
      .then((d) => alive && setData(d))
      .catch((e) => alive && setError(String(e?.message ?? e)))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return { data, loading, error };
}

// ---------------- Fetchers ----------------
// Both lists share one snapshot, keeping category aliases and live counts consistent.
export async function fetchCatalogueRows(fresh = false) {
  const load = async () => {
    if (!supabase) return resolveCatalogue([], [], { includeInactive: true });
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 7000);
    try {
      const results = await Promise.allSettled([
        supabase.from("products").select("*").order("sort_order", { ascending: true }).abortSignal(controller.signal),
        supabase.from("categories").select("*").order("sort_order", { ascending: true }).abortSignal(controller.signal),
      ]);
      const rows = results.map((result) => result.status === "fulfilled" && !result.value.error ? result.value.data ?? [] : []);
      return resolveCatalogue(rows[0], rows[1], { includeInactive: true });
    } finally {
      clearTimeout(timeout);
    }
  };
  return fresh ? load() : cached("catalogue-rows", load);
}

export async function fetchProducts(): Promise<Product[]> {
  const { products } = await fetchCatalogueRows();
  return products.filter((row) => row.active !== false).map(mapProduct);
}

export async function fetchCategories(): Promise<Category[]> {
  const { categories } = await fetchCatalogueRows();
  return categories.map((r: any) => ({
    id: r.id,
    slug: r.slug,
    name: r.name,
    icon: r.icon ?? "",
    description: r.description ?? "",
    image: r.image ?? "",
    productCount: r.product_count ?? 0,
    sortOrder: r.sort_order ?? 0,
  }));
}

export async function fetchUsageAreas(): Promise<UsageArea[]> {
  let data = catalogue.usage_areas;
  if (supabase) {
    const response = await supabase.from("usage_areas").select("*").order("sort_order", { ascending: true });
    if (!response.error && response.data?.length) data = response.data;
  }
  return (data ?? []).map((r: any) => ({
    id: r.id,
    slug: r.slug,
    name: r.name,
    description: r.description ?? "",
    image: r.image ?? "",
    categories: r.categories ?? [],
    sortOrder: r.sort_order ?? 0,
  }));
}

export async function fetchBlogPosts(): Promise<BlogPost[]> {
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true });
  if (error) throw error;
  return (data ?? []).map((r: any) => ({
    id: r.id,
    slug: r.slug,
    title: r.title,
    excerpt: r.excerpt ?? "",
    content: r.content ?? "",
    category: r.category ?? "",
    author: r.author ?? "",
    date: r.date ?? "",
    readTime: r.read_time ?? "",
    image: r.image ?? "",
    tags: r.tags ?? [],
    published: r.published,
    sortOrder: r.sort_order ?? 0,
  }));
}

export async function fetchFaqItems(): Promise<FaqItem[]> {
  const { data, error } = await supabase
    .from("faq_items")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) throw error;
  return (data ?? []).map((r: any) => ({
    id: r.id,
    question: r.question,
    answer: r.answer ?? "",
    category: r.category ?? "",
    sortOrder: r.sort_order ?? 0,
  }));
}

export async function fetchReferences(): Promise<ReferenceItem[]> {
  const { data, error } = await supabase
    .from("refs")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) throw error;
  return (data ?? []).map((r: any) => ({
    id: r.id,
    company: r.company,
    person: r.person ?? "",
    city: r.city ?? "",
    sector: r.sector ?? "",
    comment: r.comment ?? "",
    image: r.image ?? "",
    logo: r.logo ?? "",
    rating: r.rating ?? 5,
    sortOrder: r.sort_order ?? 0,
  }));
}

const DEFAULT_SETTINGS: SiteSettings = {
  contact: { phone: "", whatsapp: "", email: "", address: "" },
  social: { instagram: "", facebook: "", linkedin: "", youtube: "" },
  seo: { title: "", description: "" },
  home: { heroTitle: "", heroSubtitle: "", ctaTitle: "", ctaSubtitle: "" },
  stats: [],
};

export async function fetchSiteSettings(): Promise<SiteSettings> {
  const { data, error } = await supabase.from("site_settings").select("*");
  if (error) throw error;
  const out: any = { ...DEFAULT_SETTINGS };
  for (const row of data ?? []) out[row.key] = row.value;
  return out as SiteSettings;
}

// ---------------- Hooks ----------------
export const useProducts = () => useAsync("products", fetchProducts, [] as Product[]);
export const useCategories = () => useAsync("categories", fetchCategories, [] as Category[]);
export const useUsageAreas = () => useAsync("usage_areas", fetchUsageAreas, [] as UsageArea[]);
export const useBlogPosts = () => useAsync("blog", fetchBlogPosts, [] as BlogPost[]);
export const useFaqItems = () => useAsync("faq", fetchFaqItems, [] as FaqItem[]);
export const useReferences = () => useAsync("refs", fetchReferences, [] as ReferenceItem[]);
export const useSiteSettings = () => useAsync("settings", fetchSiteSettings, DEFAULT_SETTINGS);

export function useProduct(slug: string | undefined) {
  const { data, loading, error } = useProducts();
  const product = slug ? data.find((p) => p.slug === slug) ?? null : null;
  return { product, loading, error, all: data };
}

export function useBlogPost(slug: string | undefined) {
  const { data, loading, error } = useBlogPosts();
  const post = slug ? data.find((p) => p.slug === slug) ?? null : null;
  return { post, loading, error, all: data };
}

export const useStats = (): Stat[] => useSiteSettings().data.stats;

