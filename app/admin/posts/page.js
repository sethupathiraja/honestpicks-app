"use client";
import { useEffect, useState } from "react";
import RichTextEditor from "@/components/RichTextEditor";

const emptyForm = {
  title: "", coverImage: "", excerpt: "", content: "", relatedProducts: [], published: true,
};

export default function AdminPostsPage() {
  const [posts, setPosts] = useState([]);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadAll() {
    const [postsRes, productsRes] = await Promise.all([
      fetch("/api/admin/posts"),
      fetch("/api/admin/products"),
    ]);
    setPosts(await postsRes.json());
    setProducts(await productsRes.json());
  }

  useEffect(() => { loadAll(); }, []);

  function startEdit(p) {
    setEditingId(p._id);
    setForm({
      title: p.title || "", coverImage: p.coverImage || "", excerpt: p.excerpt || "",
      content: p.content || "",
      relatedProducts: (p.relatedProducts || []).map((rp) => (typeof rp === "string" ? rp : rp._id)),
      published: p.published !== false,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
  }

  function toggleRelated(id) {
    setForm((f) => ({
      ...f,
      relatedProducts: f.relatedProducts.includes(id)
        ? f.relatedProducts.filter((x) => x !== id)
        : [...f.relatedProducts, id],
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await fetch(
      editingId ? `/api/admin/posts/${editingId}` : "/api/admin/posts",
      {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      }
    );

    setLoading(false);
    if (res.ok) {
      cancelEdit();
      loadAll();
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Something went wrong");
    }
  }

  async function handleDelete(id) {
    if (!confirm("Delete this guide?")) return;
    await fetch(`/api/admin/posts/${id}`, { method: "DELETE" });
    loadAll();
  }

  return (
    <div className="admin-wrap">
      <p><a href="/admin">← Dashboard</a></p>
      <h1>{editingId ? "Edit Guide" : "Add Guide"}</h1>

      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label>Title *</label>
          <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
        </div>
        <div className="form-field">
          <label>Cover image URL</label>
          <input value={form.coverImage} onChange={(e) => setForm({ ...form, coverImage: e.target.value })} />
        </div>
        <div className="form-field">
          <label>Excerpt</label>
          <textarea rows={2} value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} />
        </div>
        <div className="form-field">
          <label>Content</label>
          <RichTextEditor
            key={editingId || "new"}
            initialValue={form.content}
            onChange={(html) => setForm((f) => ({ ...f, content: html }))}
            placeholder="Write your guide here…"
          />
        </div>
        <div className="form-field">
          <label>Related products (shown at the bottom of the guide)</label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {products.map((p) => (
              <label key={p._id} style={{ display: "flex", gap: 4, alignItems: "center", border: "1px solid var(--line)", padding: "4px 8px", borderRadius: 4 }}>
                <input type="checkbox" checked={form.relatedProducts.includes(p._id)} onChange={() => toggleRelated(p._id)} />
                {p.name}
              </label>
            ))}
          </div>
        </div>
        <div className="form-field" style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          <input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} id="published" />
          <label htmlFor="published" style={{ margin: 0 }}>Published</label>
        </div>

        {error && <p className="error-text">{error}</p>}

        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn-primary" type="submit" disabled={loading}>
            {loading ? "Saving…" : editingId ? "Update Guide" : "Add Guide"}
          </button>
          {editingId && <button type="button" className="btn-danger" onClick={cancelEdit}>Cancel</button>}
        </div>
      </form>

      <h2 style={{ marginTop: 40 }}>All Guides ({posts.length})</h2>
      <table className="admin-table">
        <thead><tr><th>Title</th><th>Published</th><th></th></tr></thead>
        <tbody>
          {posts.map((p) => (
            <tr key={p._id}>
              <td>{p.title}</td>
              <td>{p.published ? "Yes" : "No"}</td>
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
