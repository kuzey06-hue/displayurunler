// Build sonrası SEO adımı (vite build'den sonra çalışır):
//  1) Supabase'den ürün / kategori / kullanım alanı / blog / SSS slug'larını çeker
//  2) Her rota için out/<rota>/index.html üretir: rotaya özel <title>, description, canonical,
//     Open Graph / Twitter, robots ve JSON-LD STATİK olarak HTML'de bulunur
//     (JS çalıştırmayan botlar ve WhatsApp/LinkedIn gibi önizleme botları bunu okur)
//  3) out/sitemap.xml ve out/404.html üretir
//
// Başlık/açıklama kuralları src/lib/seo.ts + sayfa bileşenleriyle AYNI tutulmalıdır.
// Katalog ürünleri ve kategorileri Supabase erişimi olmasa da prerender edilir.

import fs from "node:fs";
import path from "node:path";
import { catalogue, resolveCatalogue } from "../src/data/catalog.mjs";

const SITE = "https://displayurunler.com";
const SITE_NAME = "Display Ürünler";
const OUT = "out";
const DEFAULT_IMG =
  "https://static.readdy.ai/image/b5368476057c9c8f26b27413f3f8af69/117e99150be3878f344fc966552db1d4.png";

// ---------------- env ----------------
function loadEnvFile(file) {
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}
loadEnvFile(".env.local");
loadEnvFile(".env");
const SB_URL = (process.env.VITE_SUPABASE_URL || "").replace(/\/+$/, "");
const SB_KEY = process.env.VITE_SUPABASE_ANON_KEY || "";

// ---------------- yardımcılar ----------------
const esc = (s) =>
  String(s ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const absUrl = (u) => (!u ? DEFAULT_IMG : /^https?:\/\//i.test(u) ? u : `${SITE}${u.startsWith("/") ? "" : "/"}${u}`);

const truncate = (text, max = 155) => {
  const clean = String(text || "").replace(/\s+/g, " ").trim();
  return clean.length <= max ? clean : clean.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
};

const MONTHS = { ocak: 0, şubat: 1, mart: 2, nisan: 3, mayıs: 4, haziran: 5, temmuz: 6, ağustos: 7, eylül: 8, ekim: 9, kasım: 10, aralık: 11 };
function toIsoDate(input) {
  if (!input) return undefined;
  if (/\d{4}-\d{2}-\d{2}/.test(input) && !isNaN(new Date(input).getTime())) return new Date(input).toISOString().slice(0, 10);
  const m = String(input).trim().toLocaleLowerCase("tr").match(/^(\d{1,2})\s+([a-zçğıöşü]+)\s+(\d{4})$/);
  if (!m || !(m[2] in MONTHS)) return undefined;
  return new Date(Date.UTC(Number(m[3]), MONTHS[m[2]], Number(m[1]))).toISOString().slice(0, 10);
}

const fullTitle = (t, raw = false) => (raw || t.includes(SITE_NAME) ? t : `${t} | ${SITE_NAME}`);

const breadcrumb = (items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: `${SITE}${it.path === "/" ? "" : it.path}`,
  })),
});

async function sb(table, query) {
  if (!SB_URL || !SB_KEY) throw new Error("VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY tanımlı değil");
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15000);
  try {
    const res = await fetch(`${SB_URL}/rest/v1/${table}?${query}`, {
      headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}` },
      signal: ctrl.signal,
    });
    if (!res.ok) throw new Error(`${table}: HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

// ---------------- veri ----------------
const data = { products: [], categories: [], usage: [], blog: [], faq: [] };
const requests = [
  ["products", "select=*&order=sort_order.asc"],
  ["categories", "select=*&order=sort_order.asc"],
  ["usage_areas", "select=*&order=sort_order.asc"],
  ["blog_posts", "select=slug,title,excerpt,image,date,author&published=eq.true&order=sort_order.asc"],
  ["faq_items", "select=question,answer&order=sort_order.asc"],
];
const results = await Promise.allSettled(requests.map(([table, query]) => sb(table, query)));
const values = results.map((result) => result.status === "fulfilled" ? result.value : []);
const merged = resolveCatalogue(values[0], values[1]);
data.products = merged.products;
data.categories = merged.categories;
data.usage = values[2].length ? values[2] : catalogue.usage_areas;
data.blog = values[3];
data.faq = values[4];
const dataOk = results.every((result) => result.status === "fulfilled");
if (!dataOk) console.warn("[seo] Canlı içeriğin bir bölümü alınamadı; katalog ürünleri ve kategorileri yerel kaynaktan oluşturuluyor.");

// ---------------- rota listesi ----------------
const HOME_DESC =
  "Türkiye geneli örümcek stand, roll up banner, lightbox tabela, kumaş stand ve fuar standı üreticisi. 2-5 gün üretim, 81 ile teslimat. Hemen teklif alın.";

const routes = [
  {
    path: "/",
    title: "Örümcek Stand, Roll Up Banner, Lightbox | Display Ürünler",
    rawTitle: true,
    description: HOME_DESC,
    h1: "Display Sistemlerinde Üretici Gücü",
  },
  {
    path: "/urunler",
    title: "Tüm Ürünler: Stand, Lightbox ve Banner Sistemleri",
    description: "Örümcek stand, roll up banner, lightbox, kumaş stand ve fuar sistemlerinde geniş ürün yelpazemizi keşfedin. Türkiye geneli hızlı teslimat.",
    h1: "Tüm Ürünler",
    links: data.categories.map((c) => ({ href: `/urunler/${c.slug}`, text: c.name })),
    ld: [breadcrumb([{ name: "Anasayfa", path: "/" }, { name: "Ürünler", path: "/urunler" }])],
  },
  {
    path: "/hakkimizda",
    title: "Hakkımızda",
    description: "Display Ürünler, Türkiye geneli hizmet veren display sistemleri üreticisidir. Üretim gücümüz, kalite anlayışımız ve hızlı teslimat sürecimiz hakkında bilgi alın.",
    h1: "Hakkımızda",
  },
  {
    path: "/referanslar",
    title: "Referanslarımız",
    description: "Fuar, mağaza ve kurumsal projelerde Türkiye'nin dört bir yanındaki müşterilerimizin Display Ürünler hakkındaki yorumları ve referans projelerimiz.",
    h1: "Referanslarımız",
  },
  {
    path: "/sss",
    title: "Sıkça Sorulan Sorular",
    description: "Display sistemleri, üretim süreci, teslimat ve baskı hakkında en çok sorulan soruların yanıtları.",
    h1: "Sıkça Sorulan Sorular",
    ld: [
      ...(data.faq.length
        ? [{
            "@type": "FAQPage",
            mainEntity: data.faq.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: f.answer ?? "" },
            })),
          }]
        : []),
      breadcrumb([{ name: "Anasayfa", path: "/" }, { name: "Sıkça Sorulan Sorular", path: "/sss" }]),
    ],
  },
  {
    path: "/blog",
    title: "Blog: Display Sistemleri Rehberi ve Haberler",
    description: "Örümcek stand, roll up banner, lightbox ve fuar standı hakkında rehberler, şehir bazlı çözümler ve sektör haberleri.",
    h1: "Blog",
    links: data.blog.map((b) => ({ href: `/blog/${b.slug}`, text: b.title })),
  },
];

for (const c of data.categories) {
  const p = `/urunler/${c.slug}`;
  routes.push({
    path: p,
    title: `${c.name} Fiyatları ve Modelleri`,
    description: truncate(c.description || `${c.name} modelleri ve fiyatları. Türkiye geneli hızlı teslimat.`),
    image: c.image,
    h1: c.name,
    links: data.products.filter((x) => x.category_slug === c.slug).map((x) => ({ href: `/urun/${x.slug}`, text: x.name })),
    ld: [breadcrumb([{ name: "Anasayfa", path: "/" }, { name: "Ürünler", path: "/urunler" }, { name: c.name, path: p }])],
  });
}

for (const u of data.usage) {
  const p = `/kullanim/${u.slug}`;
  routes.push({
    path: p,
    title: `${u.name} İçin Display Sistemleri`,
    description: truncate(u.description || `${u.name} için display sistemleri. Türkiye geneli hızlı teslimat.`),
    image: u.image,
    h1: `${u.name} İçin Display Sistemleri`,
    ld: [breadcrumb([{ name: "Anasayfa", path: "/" }, { name: "Ürünler", path: "/urunler" }, { name: u.name, path: p }])],
  });
}

for (const x of data.products) {
  const p = `/urun/${x.slug}`;
  const desc = truncate(x.short_desc || x.description);
  routes.push({
    path: p,
    title: `${x.name} Fiyatları ve Üretimi`,
    description: desc || `${x.name} üretimi. Türkiye geneli hızlı teslimat.`,
    image: x.image,
    type: "website",
    h1: x.name,
    body: x.description,
    catalog: x.catalog,
    links: [{ href: `/urunler/${x.category_slug}`, text: x.category }],
    ld: [
      {
        "@type": "Product",
        name: x.name,
        description: truncate(x.short_desc || x.description, 300),
        image: [absUrl(x.image)],
        category: x.category,
        brand: { "@type": "Brand", name: x.catalog?.brand || SITE_NAME },
        ...(x.catalog?.codes?.length === 1 ? { mpn: x.catalog.codes[0] } : {}),
        url: `${SITE}${p}`,
      },
      breadcrumb([
        { name: "Anasayfa", path: "/" },
        { name: "Ürünler", path: "/urunler" },
        ...(x.category_slug ? [{ name: x.category, path: `/urunler/${x.category_slug}` }] : []),
        { name: x.name, path: p },
      ]),
    ],
  });
}

for (const b of data.blog) {
  const p = `/blog/${b.slug}`;
  const iso = toIsoDate(b.date);
  routes.push({
    path: p,
    title: b.title,
    description: truncate(b.excerpt) || "Display Ürünler blog yazısı.",
    image: b.image,
    type: "article",
    h1: b.title,
    lastmod: iso,
    ld: [
      {
        "@type": "Article",
        headline: b.title,
        description: truncate(b.excerpt),
        image: [absUrl(b.image)],
        ...(iso ? { datePublished: iso } : {}),
        mainEntityOfPage: `${SITE}${p}`,
        author: { "@type": "Organization", name: b.author || SITE_NAME },
        publisher: { "@type": "Organization", name: SITE_NAME, url: SITE },
      },
      breadcrumb([{ name: "Anasayfa", path: "/" }, { name: "Blog", path: "/blog" }, { name: b.title, path: p }]),
    ],
  });
}

// ---------------- HTML üretimi ----------------
const shellPath = path.join(OUT, "index.html");
if (!fs.existsSync(shellPath)) {
  console.error(`[seo] ${shellPath} bulunamadı. Önce 'vite build' çalışmalı.`);
  process.exit(1);
}
const shell = fs.readFileSync(shellPath, "utf8");

function setMetaTag(html, attr, key, content) {
  const tag = `<meta ${attr}="${key}" content="${esc(content)}" />`;
  const re = new RegExp(`<meta\\s+${attr}="${key.replace(/[:.]/g, "\\$&")}"\\s+content="[^"]*"\\s*/?>`);
  return re.test(html) ? html.replace(re, () => tag) : html.replace("</head>", () => `    ${tag}\n  </head>`);
}

function render(route, { noindex = false } = {}) {
  const url = `${SITE}${route.path === "/" ? "/" : route.path}`;
  const title = fullTitle(route.title, route.rawTitle);
  const img = absUrl(route.image);
  const ogType = route.type === "article" ? "article" : "website";
  let html = shell;

  html = html.replace(/<title>.*?<\/title>/s, () => `<title>${esc(title)}</title>`);
  html = setMetaTag(html, "name", "description", route.description);
  html = setMetaTag(html, "name", "robots", noindex ? "noindex, nofollow" : "index, follow");
  html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/, () => `<link rel="canonical" href="${esc(url)}" />`);
  html = setMetaTag(html, "property", "og:title", title);
  html = setMetaTag(html, "property", "og:description", route.description);
  html = setMetaTag(html, "property", "og:url", url);
  html = setMetaTag(html, "property", "og:type", ogType);
  html = setMetaTag(html, "property", "og:image", img);
  html = setMetaTag(html, "property", "og:site_name", SITE_NAME);
  html = setMetaTag(html, "name", "twitter:title", title);
  html = setMetaTag(html, "name", "twitter:description", route.description);
  html = setMetaTag(html, "name", "twitter:image", img);

  if (route.ld?.length) {
    const scripts = route.ld
      .map((o) => {
        const json = JSON.stringify({ "@context": "https://schema.org", ...o }).replace(/</g, "\\u003c");
        return `    <script type="application/ld+json" data-page-jsonld="1">${json}</script>`;
      })
      .join("\n");
    html = html.replace("</head>", () => `${scripts}\n  </head>`);
  }

  // JS çalıştırmayan istemciler için minimum içerik (görsel olarak etkisiz: <noscript>)
  const links = (route.links ?? []).map((l) => `<li><a href="${esc(l.href)}">${esc(l.text)}</a></li>`).join("");
  const fallback =
    `<noscript><main><h1>${esc(route.h1 ?? route.title)}</h1><p>${esc(route.description)}</p>` +
    `<nav><a href="/">Anasayfa</a> <a href="/urunler">Ürünler</a> <a href="/blog">Blog</a> <a href="/hakkimizda">Hakkımızda</a> <a href="/sss">SSS</a></nav>` +
    (route.image ? `<img src="${esc(absUrl(route.image))}" alt="${esc(route.h1)}" />` : "") +
    (route.body ? `<p>${esc(route.body)}</p>` : "") +
    (route.catalog?.codes?.length ? `<p>Üretici ürün kodları: ${esc(route.catalog.codes.join(", "))}</p>` : "") +
    (links ? `<ul>${links}</ul>` : "") +
    `</main></noscript>`;
  html = html.replace('<div id="root"></div>', () => `<div id="root">${fallback}</div>`);
  return html;
}

let written = 0;
for (const r of routes) {
  const file = r.path === "/" ? path.join(OUT, "index.html") : path.join(OUT, r.path, "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, render(r));
  written++;
}

// 404.html: Vercel bilinmeyen yollarda bunu 404 durum koduyla döner; SPA yüklenip NotFound sayfasını gösterir.
fs.writeFileSync(
  path.join(OUT, "404.html"),
  render({ path: "/404", title: "Sayfa Bulunamadı", description: "Aradığınız sayfa bulunamadı.", h1: "Sayfa bulunamadı" }, { noindex: true })
);

// ---------------- sitemap.xml ----------------
const today = new Date().toISOString().slice(0, 10);
const urls = routes
  .map((r) => {
    const loc = `${SITE}${r.path === "/" ? "/" : r.path}`;
    return `  <url><loc>${esc(loc)}</loc><lastmod>${r.lastmod || today}</lastmod></url>`;
  })
  .join("\n");
fs.writeFileSync(
  path.join(OUT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);

console.log(
  `[seo] ${written} rota prerender edildi, sitemap.xml (${routes.length} URL) ve 404.html üretildi` +
    (dataOk ? ` (ürün: ${data.products.length}, blog: ${data.blog.length}, kategori: ${data.categories.length}, kullanım alanı: ${data.usage.length})` : " (yerel katalog ve erişilebilen canlı içerik)")
);

