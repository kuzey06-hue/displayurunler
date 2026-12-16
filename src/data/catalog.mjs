import catalogue from './snapper-catalog.json' with { type: 'json' };

export { catalogue };

const normalized = (name) => String(name ?? '').toLocaleLowerCase('tr').normalize('NFKD').replace(/\p{M}/gu, '').replace(/ı/g, 'i').replace(/[^a-z0-9]/g, '');

// Match established category names as well as slugs so an existing category is reused.
// Database rows override bundled defaults; inactive rows remain tombstones.
export function resolveCatalogue(databaseProducts = [], databaseCategories = [], { includeInactive = false } = {}) {
  const aliases = new Map();
  const categories = new Map();
  for (const category of catalogue.categories) {
    const existing = databaseCategories.find((row) => row.slug === category.slug || row.id === category.id)
      ?? databaseCategories.find((row) => normalized(row.name) === normalized(category.name));
    const resolved = existing ? { ...category, ...existing } : { ...category };
    aliases.set(category.slug, resolved);
    categories.set(resolved.slug, resolved);
  }
  for (const category of databaseCategories) categories.set(category.slug, { ...categories.get(category.slug), ...category });

  const products = new Map(catalogue.products.map((product) => {
    const category = aliases.get(product.category_slug);
    return [product.slug, { ...product, category: category.name, category_slug: category.slug }];
  }));
  for (const row of databaseProducts) {
    const previous = products.get(row.slug) ?? [...products.values()].find((product) => product.id === row.id);
    if (previous && previous.slug !== row.slug) products.delete(previous.slug);
    products.set(row.slug, { ...previous, ...row });
  }
  const allProducts = [...products.values()].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
  const visible = allProducts.filter((product) => product.active !== false);
  const counts = new Map();
  for (const product of visible) counts.set(product.category_slug, (counts.get(product.category_slug) ?? 0) + 1);
  return {
    products: includeInactive ? allProducts : visible,
    categories: [...categories.values()].map((category) => ({ ...category, product_count: counts.get(category.slug) ?? 0 }))
      .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)),
  };
}
