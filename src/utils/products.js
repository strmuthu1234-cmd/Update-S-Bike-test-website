import products from '@/data/products.json';
import brands from '@/data/brands.json';
import comparisons from '@/data/comparisons.json';

// NOTE: product/brand/comparison catalogs are not yet migrated into these files -
// today's brand & reviews detail pages still hold their own data inline. These
// helpers are here so that migration (tracked separately) can move data in
// without changing how consumers look it up.

export function getProduct(productId) {
  return products[productId] || null;
}

export function getBrand(brandId) {
  return brands[brandId] || null;
}

export function getAllBrandSlugs() {
  return Object.keys(brands);
}

export function getComparison(comparisonId) {
  return comparisons[comparisonId] || null;
}
