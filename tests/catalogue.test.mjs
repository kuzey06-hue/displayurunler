import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { catalogue, resolveCatalogue } from '../src/data/catalog.mjs';

const get = (slug) => catalogue.products.find((product) => product.slug === slug);

test('all 220 catalogue families have unique pages, valid categories and original artwork', () => {
  assert.equal(catalogue.products.length, 220);
  assert.equal(new Set(catalogue.products.map((p) => p.id)).size, 220);
  assert.equal(new Set(catalogue.products.map((p) => p.slug)).size, 220);
  const categorySlugs = new Set(catalogue.categories.map((category) => category.slug));
  for (const product of catalogue.products) {
    assert.ok(categorySlugs.has(product.category_slug), product.slug);
    assert.match(product.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.equal(product.catalog.brand, 'Snapper');
    assert.ok(product.catalog.pdf_pages.every((page) => page >= 6 && page <= 202));
    assert.ok(product.description.length >= 35, product.slug);
    for (const image of product.images) {
      const bytes = fs.readFileSync(`public${image}`);
      assert.equal(bytes.subarray(0, 4).toString(), 'RIFF', image);
      assert.equal(bytes.subarray(8, 12).toString(), 'WEBP', image);
    }
  }
});

test('source tables distinguish poster size from outside dimensions', () => {
  assert.deepEqual(get('opti-cerceve-14-mm').variants[0].options, ['148 × 210 mm', '105 × 148 mm']);
  assert.equal(get('duvar-isimligi-duz-kenarli-ve-emniyet-kenarli').catalog.codes.length, 56);
  assert.ok(get('eco-cerceve-25-mm').catalog.codes.length > 0);
  assert.ok(get('a-pano').catalog.codes.includes('UAB3250NA2'));
  assert.deepEqual(get('crown-truss-masa').catalog.codes, ['UCT15BS010X1400', 'UCT15BSP00X1400']);
});

test('all six new categories are populated and category counts reflect real products', () => {
  const result = resolveCatalogue();
  for (const category of result.categories) {
    assert.equal(category.product_count, result.products.filter((product) => product.category_slug === category.slug).length);
  }
  for (const slug of ['bariyer-sistemleri', 'kapi-isimlikleri', 'menu-panolari', 'totem-sistemleri', 'sunum-panolari', 'ofis-urunleri']) {
    assert.ok(result.categories.find((c) => c.slug === slug)?.product_count > 0, slug);
  }
});

test('database edits override defaults without losing catalogue references', () => {
  const product = get('opti-cerceve-14-mm');
  const result = resolveCatalogue([{ ...product, name: 'Özel Başlık', description: 'Düzenlenen ürün açıklaması', catalog: undefined }]);
  // Real database rows have no catalog column.
  const row = { ...product, name: 'Özel Başlık' }; delete row.catalog;
  const edited = resolveCatalogue([row]).products.find((p) => p.slug === product.slug);
  assert.equal(edited.name, 'Özel Başlık');
  assert.deepEqual(edited.catalog, product.catalog);
  assert.equal(result.products.length, 220);
});

test('deactivated products do not reappear; renamed products retain one page', () => {
  const product = get('opti-cerceve-14-mm');
  const hidden = resolveCatalogue([{ id: product.id, slug: product.slug, active: false }]);
  assert.ok(!hidden.products.some((p) => p.id === product.id));
  assert.equal(hidden.products.length, 219);
  assert.equal(resolveCatalogue([{ id: product.id, slug: product.slug, active: false }], [], { includeInactive: true }).products.length, 220);
  const renamed = resolveCatalogue([{ id: product.id, slug: 'yeni-urun-adresi', active: true }]);
  assert.equal(renamed.products.length, 220);
  assert.ok(!renamed.products.some((p) => p.slug === product.slug));
  assert.ok(renamed.products.some((p) => p.slug === 'yeni-urun-adresi'));
});

test('an existing equivalent category is reused even when its slug differs', () => {
  const result = resolveCatalogue([], [{ id: 'menu-id', slug: 'restoran-menu', name: 'Menü Panoları', sort_order: 1 }]);
  assert.ok(!result.categories.some((c) => c.slug === 'menu-panolari'));
  assert.equal(result.categories.filter((c) => c.name === 'Menü Panoları').length, 1);
  assert.equal(result.products.filter((p) => p.category_slug === 'restoran-menu').length, 12);
});

test('existing products remain alongside the imported catalogue', () => {
  const result = resolveCatalogue([{ id: 'custom', slug: 'ozel-urun', name: 'Özel Ürün', category_slug: 'stand-sistemleri', active: true }]);
  assert.equal(result.products.length, 221);
  assert.ok(result.products.some((p) => p.slug === 'ozel-urun'));
});

test('every catalogue URL is included in the sitemap and has its own metadata', () => {
  const sitemap = fs.readFileSync('out/sitemap.xml', 'utf8');
  for (const product of catalogue.products) {
    assert.ok(sitemap.includes(`/urun/${product.slug}</loc>`), product.slug);
    const html = fs.readFileSync(`out/urun/${product.slug}/index.html`, 'utf8');
    assert.ok(html.includes(`href="https://displayurunler.com/urun/${product.slug}"`), product.slug);
    assert.ok(html.includes('"@type":"Product"'), product.slug);
    assert.ok(html.includes('"name":"Snapper"'), product.slug);
    assert.ok(html.includes(`<h1>${product.name.replaceAll('&', '&amp;')}</h1>`), product.slug);
  }
  for (const category of catalogue.categories) assert.ok(sitemap.includes(`/urunler/${category.slug}</loc>`), category.slug);
});
