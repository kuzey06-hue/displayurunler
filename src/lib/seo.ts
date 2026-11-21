import { useEffect } from "react";

export const SITE_URL = "https://displayurunler.com";
export const SITE_NAME = "Display Ürünler";
export const DEFAULT_OG_IMAGE =
  "https://static.readdy.ai/image/b5368476057c9c8f26b27413f3f8af69/117e99150be3878f344fc966552db1d4.png";

export interface SeoOptions {
  /** Sayfa başlığı. "| Display Ürünler" eki otomatik eklenir (ana sayfa hariç, bkz. rawTitle). */
  title: string;
  description: string;
  /** Kanonik yol, örn. "/urun/orumcek-stand". Query/hash olmadan. */
  path: string;
  image?: string;
  type?: "website" | "article" | "product";
  /** true ise arama motorlarına "dizine ekleme" denir (404, admin, bulunamayan içerik). */
  noindex?: boolean;
  /** Başlığa marka eki ekleme (ana sayfa gibi başlığın zaten markalı olduğu durumlar). */
  rawTitle?: boolean;
  /** JSON-LD nesne(ler)i. */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

export function absoluteUrl(pathOrUrl: string): string {
  if (!pathOrUrl) return DEFAULT_OG_IMAGE;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_URL}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}`;
}

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

const JSONLD_ATTR = "data-page-jsonld";

function setJsonLd(data: SeoOptions["jsonLd"]) {
  document.head.querySelectorAll(`script[${JSONLD_ATTR}]`).forEach((n) => n.remove());
  if (!data) return;
  const items = Array.isArray(data) ? data : [data];
  for (const item of items) {
    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.setAttribute(JSONLD_ATTR, "1");
    s.text = JSON.stringify({ "@context": "https://schema.org", ...item });
    document.head.appendChild(s);
  }
}

/**
 * Sayfa bazlı <head> yönetimi. Her sayfa bileşeninde, erken return'lerden ÖNCE çağırın.
 * Not: Build sonrası prerender (scripts/postbuild-seo.mjs) aynı alanları statik HTML'e de yazar;
 * bu hook istemci tarafı gezinmede ve veri sonradan yüklendiğinde head'i günceller.
 */
export function useSeo(opts: SeoOptions) {
  const { title, description, path, image, type = "website", noindex = false, rawTitle = false, jsonLd } = opts;
  const jsonLdKey = jsonLd ? JSON.stringify(jsonLd) : "";

  useEffect(() => {
    const fullTitle = rawTitle || title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
    const url = `${SITE_URL}${path === "/" ? "/" : path.replace(/\/+$/, "")}`;
    const img = absoluteUrl(image || DEFAULT_OG_IMAGE);

    document.title = fullTitle;
    setMeta("name", "description", description);
    setMeta("name", "robots", noindex ? "noindex, nofollow" : "index, follow");
    setCanonical(url);

    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", url);
    setMeta("property", "og:type", type === "product" ? "website" : type);
    setMeta("property", "og:image", img);
    setMeta("property", "og:locale", "tr_TR");
    setMeta("property", "og:site_name", SITE_NAME);

    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", fullTitle);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", img);

    setJsonLd(jsonLd);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, description, path, image, type, noindex, rawTitle, jsonLdKey]);
}

// ---------- JSON-LD yardımcıları ----------
export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path === "/" ? "" : it.path}`,
    })),
  };
}

export function truncate(text: string, max = 155): string {
  const clean = (text || "").replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return clean.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
}

/** "15 Nisan 2026" veya ISO tarihini ISO-8601'e çevirir; çözemezse undefined. */
export function toIsoDate(input: string): string | undefined {
  if (!input) return undefined;
  const direct = new Date(input);
  if (!isNaN(direct.getTime()) && /\d{4}-\d{2}-\d{2}/.test(input)) return direct.toISOString().slice(0, 10);
  const months: Record<string, number> = {
    ocak: 0, şubat: 1, mart: 2, nisan: 3, mayıs: 4, haziran: 5,
    temmuz: 6, ağustos: 7, eylül: 8, ekim: 9, kasım: 10, aralık: 11,
  };
  const m = input.trim().toLocaleLowerCase("tr").match(/^(\d{1,2})\s+([a-zçğıöşü]+)\s+(\d{4})$/);
  if (!m || !(m[2] in months)) return undefined;
  const d = new Date(Date.UTC(Number(m[3]), months[m[2]], Number(m[1])));
  return d.toISOString().slice(0, 10);
}
