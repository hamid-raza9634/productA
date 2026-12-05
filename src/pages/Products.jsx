import { useEffect, useMemo, useState } from "react";
import { Plus, Search, Pencil, Trash2, PackageOpen, RefreshCw } from "lucide-react";
import Layout from "../components/Layout";
import ProductModal from "../components/ProductModal";
import api, { getErrorMessage } from "../services/api";

function unwrapProducts(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.products)) return data.products;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.data?.products)) return data.data.products;
  return [];
}

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");

  function loadProducts() {
    setLoading(true);
    setError("");
    api.get("/api/products")
      .then(res => setProducts(unwrapProducts(res.data)))
      .catch(err => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }

  useEffect(() => { loadProducts(); }, []);

  const filtered = useMemo(() => products.filter(p =>
    (p.name || "").toLowerCase().includes(query.toLowerCase()) ||
    (p.category || "").toLowerCase().includes(query.toLowerCase())
  ), [products, query]);

  function saveProduct(payload) {
    setSaving(true);
    const request = editing
      ? api.put("/api/products/" + (editing._id || editing.id), payload)
      : api.post("/api/products", payload);
    request.then(() => {
      setNotice(editing ? "Product updated successfully." : "Product created successfully.");
      setModalOpen(false);
      setEditing(null);
      loadProducts();
    }).catch(err => setError(getErrorMessage(err)))
      .finally(() => setSaving(false));
  }

  function deleteProduct(product) {
    const id = product._id || product.id;
    if (!id || !window.confirm("Delete " + product.name + "? This cannot be undone.")) return;
    api.delete("/api/products/" + id)
      .then(() => {
        setNotice("Product deleted successfully.");
        setProducts(current => current.filter(p => (p._id || p.id) !== id));
      })
      .catch(err => setError(getErrorMessage(err)));
  }

  function openEdit(product) { setEditing(product); setModalOpen(true); }
  function openAdd() { setEditing(null); setModalOpen(true); }

  return (
    <Layout title="Products" subtitle="Create, organise and maintain your product catalogue.">
      <div className="toolbar"><div className="search-box"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by product or category..."/></div><button className="button primary" onClick={openAdd}><Plus size={17}/> Add product</button></div>
      {notice && <div className="alert success">{notice}<button onClick={() => setNotice("")}>Dismiss</button></div>}
      {error && <div className="alert error">{error}<button onClick={loadProducts}>Retry</button></div>}
      <div className="content-card product-list-card">
        <div className="card-heading"><div><h2>All products</h2><p>{filtered.length} product{filtered.length === 1 ? "" : "s"} displayed</p></div><button className="icon-button" onClick={loadProducts} title="Refresh"><RefreshCw size={17}/></button></div>
        {loading ? <div className="empty-state">Loading products...</div> : filtered.length === 0 ? <div className="empty-state"><PackageOpen size={30}/><strong>No products found</strong><span>Try another search or add a product.</span></div> :
          <div className="table-wrap"><table><thead><tr><th>PRODUCT</th><th>CATEGORY</th><th>PRICE</th><th>STOCK</th><th>STATUS</th><th>ACTIONS</th></tr></thead><tbody>
            {filtered.map(p => <tr key={p._id || p.id}><td><div className="product-cell"><div className="product-thumb">{p.image || p.imageUrl ? <img src={p.image || p.imageUrl} alt="" onError={e => {e.currentTarget.style.display="none";}}/> : (p.name || "P").charAt(0).toUpperCase()}</div><div><strong>{p.name}</strong><small>{(p.description || "").slice(0, 48)}</small></div></div></td><td>{p.category || "—"}</td><td>PKR {Number(p.price || 0).toLocaleString()}</td><td>{p.stock ?? "—"}</td><td><span className={Number(p.stock || 0) <= 5 ? "status-badge warning" : "status-badge"}>{Number(p.stock || 0) <= 5 ? "Low stock" : "In stock"}</span></td><td><div className="action-buttons"><button className="icon-button" onClick={() => openEdit(p)} title="Edit"><Pencil size={16}/></button><button className="icon-button danger-icon" onClick={() => deleteProduct(p)} title="Delete"><Trash2 size={16}/></button></div></td></tr>)}
          </tbody></table></div>}
      </div>
      {modalOpen && <ProductModal product={editing} saving={saving} onClose={() => {setModalOpen(false); setEditing(null);}} onSave={saveProduct}/>}
    </Layout>
  );
}