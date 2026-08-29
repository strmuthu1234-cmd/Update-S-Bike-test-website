import imageMap from '@/data/image-map.json';

// Resolves a stable image ID (e.g. "home.hero.banner") to its current URL.
// Never throws: falls back to `fallback` (default: empty string) and warns in
// development if the ID is missing, so a bad/renamed ID never crashes a page.
export function getImage(imageId, fallback = '') {
  const url = imageMap[imageId];
  if (!url) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn(`[getImage] Missing image ID: "${imageId}"`);
    }
    return fallback;
  }
  return url;
}
