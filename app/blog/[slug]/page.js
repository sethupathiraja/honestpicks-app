import { connectDB } from "@/lib/db";
import Post from "@/models/Post";
import ProductCard from "@/components/ProductCard";
import { notFound } from "next/navigation";

export const revalidate = 3600;

async function getPost(slug) {
  await connectDB();
  return Post.findOne({ slug, published: true }).populate("relatedProducts").lean();
}

export async function generateMetadata({ params }) {
  const post = await getPost(params.slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function PostPage({ params }) {
  const post = await getPost(params.slug);
  if (!post) notFound();

  return (
    <article className="post-content">
      <h1>{post.title}</h1>
      {post.coverImage && <img src={post.coverImage} alt={post.title} />}
      {/* Content is authored by the site owner in the admin panel — not user-submitted,
          so rendering as HTML here is safe in this single-admin context. */}
      <div dangerouslySetInnerHTML={{ __html: post.content }} />

      {post.relatedProducts?.length > 0 && (
        <>
          <h2>Mentioned in this guide</h2>
          <div className="grid">
            {post.relatedProducts.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </>
      )}
    </article>
  );
}
