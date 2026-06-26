import { connectDB } from "@/lib/db";
import Post from "@/models/Post";

export const metadata = { title: "Guides" };
export const revalidate = 3600;

export default async function BlogPage() {
  await connectDB();
  const posts = await Post.find({ published: true }).sort({ createdAt: -1 }).lean();

  return (
    <>
      <section className="hero" style={{ padding: "40px 0 32px" }}>
        <div className="container">
          <h1>Guides &amp; Comparisons</h1>
        </div>
      </section>
      <div className="container" style={{ paddingTop: 24 }}>
        <div className="grid">
          {posts.map((post) => (
            <div className="card" key={post._id}>
              {post.coverImage && <img src={post.coverImage} alt={post.title} />}
              <div className="card-body">
                <h3><a href={`/blog/${post.slug}`}>{post.title}</a></h3>
                <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>{post.excerpt}</p>
              </div>
            </div>
          ))}
        </div>
        {posts.length === 0 && <p>No guides published yet.</p>}
      </div>
    </>
  );
}
