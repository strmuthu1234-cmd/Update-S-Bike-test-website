import posts from '@/data/blog-posts.json';

export function getBlogPost(slug) {
  return posts[slug] || null;
}

export function getAllBlogSlugs() {
  return Object.keys(posts);
}
