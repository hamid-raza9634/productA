import { useEffect, useState } from "react";
import { X } from "lucide-react";

const emptyProduct = { name: "", description: "", price: "", category: "", image: "", stock: "" };

export default function ProductModal({ product, onClose, onSave, saving }) {
  const [form, setForm] = useState(emptyProduct);
  const [error, setError] = useState("");

  useEffect(() => {
    if (product) setForm({
      name: product.name || "",
      description: product.description || "",
      price: product.price ?? "",
      category: product.category || "",
      image: product.image || product.imageUrl || "",
      stock: product.stock ?? ""
    });
    else setForm(emptyProduct);
  }, [product]);

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function submit(event) {
    event.preventDefault();
    if (!form.name.trim() || form.price === "" || !form.category.trim()) {
      setError("Please enter product name, price and category.");
      return;
    }
    if (Number(form.price) < 0 || Number(form.stock || 0) < 0) {
      setError("Price and stock cannot be negative.");
      return;
    }
    setError("");
    onSave({
      name: form.name.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      category: form.category.trim(),
      image: form.image.trim(),
      stock: Number(form.stock || 0)
    });
  }

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <section className="modal" onMouseDown={e => e.stopPropagation()}>
        <div className="modal-head"><div><div className="eyebrow">CATALOGUE</div><h2>{product ? "Edit product" : "Add a product"}</h2></div><button className="icon-button" onClick={onClose}><X size={19}/></button></div>
        <form onSubmit={submit} className="product-form">
          <label>Product name<input name="name" value={form.name} onChange={change} placeholder="e.g. Signature jacket"/></label>
          <div className="form-grid">
            <label>Price (PKR)<input name="price" type="number" min="0" step="0.01" value={form.price} onChange={change} placeholder="0"/></label>
            <label>Stock quantity<input name="stock" type="number" min="0" value={form.stock} onChange={change} placeholder="0"/></label>
          </div>
          <label>Category<input name="category" value={form.category} onChange={change} placeholder="e.g. Clothing"/></label>
          <label>Image URL<input name="image" value={form.image} onChange={change} placeholder="https://example.com/product.jpg"/></label>
          <label>Description<textarea name="description" rows="3" value={form.description} onChange={change} placeholder="Describe the product..."/></label>
          {error && <div className="alert error">{error}</div>}
          <div className="modal-actions"><button type="button" className="button secondary" onClick={onClose}>Cancel</button><button className="button primary" disabled={saving}>{saving ? "Saving..." : product ? "Save changes" : "Create product"}</button></div>
        </form>
      </section>
    </div>
  );
}