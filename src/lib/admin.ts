import { supabase } from "./supabase";
import { invalidateContentCache, fetchCatalogueRows } from "./content";

// ---------------- Genel CRUD ----------------
export async function listAll(table: string, orderBy = "sort_order") {
  if (table === "categories") return (await fetchCatalogueRows(true)).categories;
  const { data, error } = await supabase.from(table).select("*").order(orderBy, { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function upsertRow(table: string, row: Record<string, any>) {
  const { error } = await supabase.from(table).upsert(row);
  if (error) throw error;
  invalidateContentCache();
}

export async function deleteRow(table: string, id: string) {
  const { error } = await supabase.from(table).delete().eq("id", id);
  if (error) throw error;
  invalidateContentCache();
}

export async function saveSetting(key: string, value: unknown) {
  const { error } = await supabase
    .from("site_settings")
    .upsert({ key, value, updated_at: new Date().toISOString() });
  if (error) throw error;
  invalidateContentCache();
}

// ---------------- Görsel yükleme (Supabase Storage) ----------------
export async function uploadMedia(file: File, folder = "uploads"): Promise<string> {
  const ext = file.name.split(".").pop() ?? "png";
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const { error } = await supabase.storage.from("media").upload(path, file, {
    cacheControl: "3600",
    upsert: false,
  });
  if (error) throw error;
  const { data } = supabase.storage.from("media").getPublicUrl(path);
  return data.publicUrl;
}

// ---------------- Sayımlar (dashboard) ----------------
export async function counts() {
  const tables = ["products", "categories", "blog_posts", "faq_items", "refs", "leads"] as const;
  const result: Record<string, number> = {};
  await Promise.all(
    tables.map(async (t) => {
      const { count } = await supabase.from(t).select("*", { count: "exact", head: true });
      result[t] = count ?? 0;
    })
  );
  const catalogue = await fetchCatalogueRows(true);
  result.products = catalogue.products.length;
  result.categories = catalogue.categories.length;
  return result;
}

export async function recentLeads(limit = 5) {
  const { data, error } = await supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data ?? [];
}

// ---------------- Teklif talebi kaydı (public form / whatsapp) ----------------
export async function createLead(payload: {
  name?: string;
  phone?: string;
  email?: string;
  product?: string;
  message?: string;
  source?: "form" | "whatsapp";
}) {
  const { error } = await supabase.from("leads").insert({
    name: payload.name ?? "",
    phone: payload.phone ?? "",
    email: payload.email ?? "",
    product: payload.product ?? "",
    message: payload.message ?? "",
    source: payload.source ?? "form",
    status: "yeni",
  });
  if (error) throw error;
}

// ---------------- Demo içeriği yükle (mock -> DB) ----------------
export async function seedFromMocks(): Promise<Record<string, number>> {
  const [{ products, categories, usageAreas }, { blogPosts }, { faqItems }, { references }] =
    await Promise.all([
      import("@/mocks/products"),
      import("@/mocks/blog"),
      import("@/mocks/faq"),
      import("@/mocks/references"),
    ]);

  const productRows = products.map((p, i) => ({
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
    featured: i < 6,
    sort_order: i,
    active: true,
  }));

  const categoryRows = categories.map((c, i) => ({
    id: c.id,
    slug: c.slug,
    name: c.name,
    icon: c.icon,
    description: c.description,
    image: c.image,
    product_count: c.productCount,
    sort_order: i,
  }));

  const usageRows = usageAreas.map((u, i) => ({
    id: u.id,
    slug: u.slug,
    name: u.name,
    description: u.description,
    image: u.image,
    categories: u.categories,
    sort_order: i,
  }));

  const blogRows = blogPosts.map((b, i) => ({
    id: b.id,
    slug: b.slug,
    title: b.title,
    excerpt: b.excerpt,
    content: b.content,
    category: b.category,
    author: b.author,
    date: b.date,
    read_time: b.readTime,
    image: b.image,
    tags: b.tags,
    published: true,
    sort_order: i,
  }));

  const faqRows = faqItems.map((f, i) => ({
    id: f.id,
    question: f.question,
    answer: f.answer,
    category: f.category,
    sort_order: i,
  }));

  const refRows = references.map((r, i) => ({
    id: r.id,
    company: r.company,
    person: r.person,
    city: r.city,
    sector: r.sector,
    comment: r.comment,
    image: r.image,
    logo: r.logo ?? "",
    rating: r.rating,
    sort_order: i,
  }));

  const ops: [string, any[]][] = [
    ["categories", categoryRows],
    ["usage_areas", usageRows],
    ["products", productRows],
    ["blog_posts", blogRows],
    ["faq_items", faqRows],
    ["refs", refRows],
  ];

  const result: Record<string, number> = {};
  for (const [table, rows] of ops) {
    const { error } = await supabase.from(table).upsert(rows);
    if (error) throw new Error(`${table}: ${error.message}`);
    result[table] = rows.length;
  }
  invalidateContentCache();
  return result;
}

