import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import Post from "@/models/Post";

export default async function sitemap() {
  await connectDB();
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const [products, posts] = await Promise.all([
    Product.find({ published: true }).select("slug updatedAt").lean(),
    Post.find({ published: true }).select("slug updatedAt").lean(),
  ]);

  return [
    { url: base, lastModified: new Date() },
    { url: `${base}/products`, lastModified: new Date() },
    { url: `${base}/blog`, lastModified: new Date() },
    ...products.map((p) => ({ url: `${base}/products/${p.slug}`, lastModified: p.updatedAt })),
    ...posts.map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: p.updatedAt })),
  ];
}
