"use client";
import { useEffect, useState } from "react";

const emptyForm = {
  name: "", image: "", originalPrice: "", amazonPrice: "",
  rating: "", category: "", amazonUrl: "", featured: false, published: true,
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadProducts() {
    const res = await fetch("/api/admin/products");
    setProducts(await res.json());
  }

  useEffect(() => { loadProducts(); }, []);

  function startEdit(p) {
    setEditingId(p._id);
    setForm({
      name: p.name || "",
      image: p.image || "",
      originalPrice: p.originalPrice || "",
      amazonPrice: p.amazonPrice || "",
      rating: p.rating ?? "",
      category: p.category || "",
      amazonUrl: p.amazonUrl || "",
      featured: !!p.featured,
      published: p.published !== false,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const payload = {
      ...form,
      rating: form.rating ? Number(form.rating) : undefined,
    };

    const res = await fetch(
      editingId ? `/api/admin/products/${editingId}` : "/api/admin/products",
      {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );

    setLoading(false);
    if (res.ok) {
      cancelEdit();
      loadProducts();
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Something went wrong");
    }
  }

  async function handleDelete(id) {
    if (!confirm("Delete this product?")) return;
    await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    loadProducts();
  }

  return (
    <div className="admin-wrap">
      <p><a href="/admin">← Dashboard</a></p>
      <h1>{editingId ? "Edit Product" : "Add Product"}</h1>

      <form onSubmit={handleSubmit}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 20px" }}>

          <div className="form-field" style={{ gridColumn: "1 / -1" }}>
            <label>Product Name *</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required placeholder="e.g. Noise Pulse 2 Max Smartwatch" />
          </div>

          <div className="form-field" style={{ gridColumn: "1 / -1" }}>
            <label>Image URL *</label>
            <input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} required placeholder="https://m.media-amazon.com/images/..." />
          </div>

          <div className="form-field">
            <label>MRP / Original Price</label>
            <input value={form.originalPrice} onChange={(e) => setForm({ ...form, originalPrice: e.target.value })} placeholder="₹5,999" />
          </div>

          <div className="form-field">
            <label>Amazon Price (current) *</label>
            <input value={form.amazonPrice} onChange={(e) => setForm({ ...form, amazonPrice: e.target.value })} required placeholder="₹1,199" />
          </div>

          <div className="form-field">
            <label>Category</label>
            <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="e.g. Smartwatches" />
          </div>

          <div className="form-field">
            <label>Rating (0–5)</label>
            <input type="number" min="0" max="5" step="0.1" value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} placeholder="4.2" />
          </div>

          <div className="form-field" style={{ gridColumn: "1 / -1" }}>
            <label>Amazon Affiliate URL *</label>
            <input value={form.amazonUrl} onChange={(e) => setForm({ ...form, amazonUrl: e.target.value })} required placeholder="https://www.amazon.in/dp/XXXXXXXXXX?tag=honestpicks-21" />
          </div>

        </div>

        <div style={{ display: "flex", gap: 20, marginTop: 4 }}>
          <div className="form-field" style={{ flexDirection: "row", alignItems: "center", gap: 8, margin: 0 }}>
            <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} id="featured" />
            <label htmlFor="featured" style={{ margin: 0 }}>🔥 Featured (Hot Pick)</label>
          </div>
          <div className="form-field" style={{ flexDirection: "row", alignItems: "center", gap: 8, margin: 0 }}>
            <input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} id="published" />
            <label htmlFor="published" style={{ margin: 0 }}>Published</label>
          </div>
        </div>

        {error && <p className="error-text" style={{ marginTop: 12 }}>{error}</p>}

        <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
          <button className="btn-primary" type="submit" disabled={loading}>
            {loading ? "Saving…" : editingId ? "Update Product" : "Add Product"}
          </button>
          {editingId && (
            <button type="button" className="btn-danger" onClick={cancelEdit}>Cancel</button>
          )}
        </div>
      </form>

      <h2 style={{ marginTop: 40 }}>All Products ({products.length})</h2>
      <table className="admin-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>MRP</th>
            <th>Amazon Price</th>
            <th>Featured</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p._id}>
              <td style={{ maxWidth: 280 }}>{p.name}</td>
              <td>{p.category}</td>
              <td style={{ color: "var(--muted)", textDecoration: "line-through" }}>{p.originalPrice}</td>
              <td style={{ fontWeight: 700 }}>{p.amazonPrice}</td>
              <td>{p.featured ? "🔥" : "—"}</td>
              <td style={{ display: "flex", gap: 8 }}>
                <button className="btn-primary" onClick={() => startEdit(p)}>Edit</button>
                <button className="btn-danger" onClick={() => handleDelete(p._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
