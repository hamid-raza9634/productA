import { useEffect, useState } from "react";
import { Package, Layers3, Boxes, RefreshCw, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import api, { getErrorMessage } from "../services/api";

function unwrapProducts(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.products)) return data.products;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.data?.products)) return data.data.products;
  return [];
}

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  function loadProducts() {
    setLoading(true);
    setError("");
    api.get("/api/products")
      .then(res => setProducts(unwrapProducts(res.data)))
      .catch(err => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }

  useEffect(() => { loadProducts(); }, []);

  const categories = new Set(products.map(p => p.category).filter(Boolean)).size;
  const stock = products.reduce((sum, p) => sum + Number(p.stock || 0), 0);
  const lowStock = products.filter(p => Number(p.stock || 0) <= 5).length;

  return (
    <Layout title="Dashboard" subtitle="A clear view of your store's catalogue and inventory.">
      {error && <div className="alert error">{error} <button onClick={loadProducts}>Retry</button></div>}
      <div className="stats-grid">
        <Stat icon={<Package/>} label="Total products" value={loading ? "—" : products.length} note="Products in catalogue"/>
        <Stat icon={<Layers3/>} label="Categories" value={loading ? "—" : categories} note="Distinct categories"/>
        <Stat icon={<Boxes/>} label="Units in stock" value={loading ? "—" : stock.toLocaleString()} note="Combined inventory"/>
        <Stat icon={<RefreshCw/>} label="Low stock items" value={loading ? "—" : lowStock} note="5 units or fewer"/>
      </div>
      <div className="content-card">
        <div className="card-heading"><div><h2>Recent products</h2><p>Your latest catalogue items</p></div><Link className="text-link" to="/products">Manage products <ArrowUpRight size={16}/></Link></div>
        {loading ? <div className="empty-state">Loading your products...</div> : products.length === 0 ? <div className="empty-state">No products found. Add your first product from the Products page.</div> :
          <div className="table-wrap"><table><thead><tr><th>PRODUCT</th><th>CATEGORY</th><th>PRICE</th><th>STOCK</th></tr></thead><tbody>
            {products.slice(0, 6).map(p => <tr key={p._id || p.id}><td><div className="product-cell"><div className="mini-product">{(p.name || "P").charAt(0).toUpperCase()}</div><strong>{p.name}</strong></div></td><td>{p.category || "—"}</td><td>PKR {Number(p.price || 0).toLocaleString()}</td><td><span className={Number(p.stock || 0) <= 5 ? "stock low" : "stock"}>{p.stock ?? "—"}</span></td></tr>)}
          </tbody></table></div>}
      </div>
    </Layout>
  );
}

function Stat({ icon, label, value, note }) {
  return <div className="stat-card"><div className="stat-top"><div className="stat-icon">{icon}</div><span className="stat-dot"></span></div><div className="stat-value">{value}</div><div className="stat-label">{label}</div><div className="stat-note">{note}</div></div>;
}