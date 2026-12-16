# Snapper catalogue artwork

Source: the user-supplied **Snapper Katalog 2026-1.pdf** (204 PDF pages).

The catalogue contains 220 product/accessory families and 372 cover/technical images. Product metadata and the exact PDF page references are in `src/data/snapper-catalog.json`. Colours and sizes are grouped as variants; catalogue section covers, lifestyle pages and notes do not become products.

The original extracted WebP bytes are stored as a compressed source asset package. `npm run dev` and `npm run build` automatically run `scripts/materialize-catalogue-assets.mjs`, which validates the package checksum and restores the individual images into `public/images/snapper/`. The browser receives ordinary WebP files, and Vercel needs no extra service, credentials or dependencies.

To update the catalogue, update the metadata and regenerate the compressed artwork package and its manifest together. Keep the package filenames and checksum in `manifest.json` consistent. `npm run build && npm run test:catalogue` checks assets, page uniqueness, category reuse, database overrides, inactive products, metadata and sitemap coverage.

Existing database content takes precedence over catalogue defaults. Admin edits are retained, and catalogue products can be deactivated without reappearing. The importer does not assign unverified stock, delivery promises or prices to catalogue products.
