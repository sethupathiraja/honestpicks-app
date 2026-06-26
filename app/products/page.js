import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import ProductCard from "@/components/ProductCard";
import { categoryAccentClass, categoryIcon } from "@/lib/categoryColor";

export const metadata = { title: "All Products" };
export const revalidate = 3600;

export default async function ProductsPage({ searchParams }) {
  await connectDB();
  const filter = { published: true };
  if (searchParams?.category) filter.category = searchParams.category;

  const products = await Product.find(filter).sort({ createdAt: -1 }).lean();
  const categories = await Product.distinct("category", { published: true });

  return (
    <>
      <section style={{ background: "var(--secondary)", padding: "24px 0 20px" }}>
        <div className="container">
          <h1 style={{ color: "#fff", margin: 0, fontSize: "1.6rem" }}>
            {searchParams?.category || "All Products"}
          </h1>
        </div>
      </section>

      <div className="container">
        {categories.length > 0 && (
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", padding: "16px 0" }}>
            <a href="/products" className="category-tag" style={{ padding: "5px 12px" }}>All</a>
            {categories.filter(Boolean).map((c) => (
              <a key={c} href={`/products?category=${encodeURIComponent(c)}`}
                className={`category-tag ${categoryAccentClass(c)}`}
                style={{ padding: "5px 12px" }}>
                {categoryIcon(c)} {c}
              </a>
            ))}
          </div>
        )}
        <div className="grid">
          {products.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
        {products.length === 0 && <p style={{ color: "var(--muted)" }}>No products in this category yet.</p>}
      </div>
    </>
  );
}
