import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import ProductCard from "@/components/ProductCard";
import { categoryAccentClass, categoryIcon } from "@/lib/categoryColor";
import HeroBanner from "@/components/HeroBanner";

export const revalidate = 3600;

async function getData() {
  await connectDB();
  const [featured, latest, categoryCounts] = await Promise.all([
    Product.find({ published: true, featured: true }).sort({ createdAt: -1 }).limit(8).lean(),
    Product.find({ published: true }).sort({ createdAt: -1 }).limit(16).lean(),
    Product.aggregate([
      { $match: { published: true, category: { $nin: [null, ""] } } },
      { $group: { _id: "$category", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]),
  ]);
  return { featured, latest, categoryCounts };
}

export default async function HomePage() {
  const { featured, latest, categoryCounts } = await getData();

  return (
    <>
      <HeroBanner />

      {/* ── CATEGORIES ── */}
      {categoryCounts.length > 0 && (
        <section className="container">
          <div className="section-heading">
            <span className="section-accent" />
            <h2>Shop by Category</h2>
          </div>
          <div className="category-grid">
            {categoryCounts.map((c) => (
              <a
                key={c._id}
                href={`/products?category=${encodeURIComponent(c._id)}`}
                className={`category-card ${categoryAccentClass(c._id)}`}
              >
                <span style={{ fontSize: "1.8rem", lineHeight: 1, marginBottom: 4 }}>
                  {categoryIcon(c._id)}
                </span>
                <span style={{ fontWeight: 700 }}>{c._id}</span>
                <span className="category-card-count">{c.count} {c.count === 1 ? "pick" : "picks"}</span>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* ── FEATURED ── */}
      {featured.length > 0 && (
        <section className="container">
          <div className="section-heading">
            <span className="section-accent" />
            <h2>🔥 Hot Picks</h2>
          </div>
          <div className="grid">
            {featured.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        </section>
      )}

      {/* ── LATEST ── */}
      <section className="container">
        <div className="section-heading">
          <span className="section-accent" />
          <h2>Latest Deals</h2>
        </div>
        {latest.length === 0 ? (
          <p style={{ color: "var(--muted)" }}>No products yet — add some from the admin panel.</p>
        ) : (
          <div className="grid">
            {latest.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        )}
      </section>
    </>
  );
}
