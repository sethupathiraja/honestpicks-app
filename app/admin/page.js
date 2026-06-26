import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import Post from "@/models/Post";
import Click from "@/models/Click";
import LogoutButton from "@/components/LogoutButton";

// Admin pages show live counts and must never be served from a stale cache.
export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  await connectDB();
  const [productCount, postCount, clickCount] = await Promise.all([
    Product.countDocuments(),
    Post.countDocuments(),
    Click.countDocuments(),
  ]);

  return (
    <div className="admin-wrap">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Dashboard</h1>
        <LogoutButton />
      </div>

      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))" }}>
        <div className="card"><div className="card-body"><strong>{productCount}</strong><span>Products</span></div></div>
        <div className="card"><div className="card-body"><strong>{postCount}</strong><span>Guides</span></div></div>
        <div className="card"><div className="card-body"><strong>{clickCount}</strong><span>Affiliate clicks logged</span></div></div>
      </div>

      <div style={{ display: "flex", gap: 16, marginTop: 24 }}>
        <a className="btn-primary" href="/admin/products">Manage Products</a>
        <a className="btn-primary" href="/admin/posts">Manage Guides</a>
      </div>
    </div>
  );
}
