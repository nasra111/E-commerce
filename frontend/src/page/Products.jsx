import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
    stock: "",
    image: null,
  });

  const BASE_URL = "http://localhost:2000";
  const FALLBACK_IMAGE = `${BASE_URL}/uploads/image.png`;

  useEffect(() => {
    fetchProducts();
  }, []);

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      category: "",
      price: "",
      stock: "",
      image: null,
    });
    setEditId(null);
    setShowForm(false);
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(`${BASE_URL}/api/products`);
      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Failed to load products");

      setProducts(Array.isArray(data) ? data : data.products || []);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenEdit = (product) => {
    setEditId(product._id);
    setFormData({
      name: product.name || "",
      description: product.description || "",
      category: product.category || "",
      price: product.price || "",
      stock: product.stock || "",
      image: null,
    });
    setShowForm(true);
  };

  const handleSubmitProduct = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first");
        return;
      }

      const form = new FormData();
      form.append("name", formData.name);
      form.append("description", formData.description);
      form.append("category", formData.category);
      form.append("price", formData.price);
      form.append("stock", formData.stock);

      if (formData.image) {
        form.append("image", formData.image);
      }

      const url = editId
        ? `${BASE_URL}/api/products/${editId}`
        : `${BASE_URL}/api/products`;

      const method = editId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: form,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message || (editId ? "Failed to update product" : "Failed to create product")
        );
      }

      alert(editId ? "Product updated successfully" : "Product created successfully");
      resetForm();
      fetchProducts();
    } catch (err) {
      alert(err.message || "Something went wrong");
    }
  };

  const handleDeleteProduct = async (id) => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first");
        return;
      }

      if (!window.confirm("Are you sure you want to delete this product?")) return;

      const res = await fetch(`${BASE_URL}/api/products/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Failed to delete product");

      alert("Product deleted successfully");
      fetchProducts();
    } catch (err) {
      alert(err.message || "Something went wrong");
    }
  };

  const getImage = (product) => {
    if (!product.images || product.images.length === 0) return FALLBACK_IMAGE;

    const img = product.images[0];

    if (!img) return FALLBACK_IMAGE;
    if (img.startsWith("http")) return img;
    if (img.startsWith("/uploads/")) return `${BASE_URL}${img}`;

    return `${BASE_URL}/uploads/${img}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-[#111] to-[#1a1a1a] text-white">
      <Sidebar />

      <main className="ml-64 p-6 md:p-10 overflow-x-hidden">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-black tracking-wide">
              PRODUCTS <span className="text-orange-500">MANAGEMENT</span>
            </h1>
            <p className="text-gray-400 mt-2">
              Create, edit, and delete your products
            </p>
          </div>

          <button
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
            className="bg-orange-500 hover:bg-orange-600 transition px-5 py-3 rounded-xl font-bold shadow-lg"
          >
            + Create Product
          </button>
        </div>

        {loading && <p>Loading products...</p>}

        {!loading && error && (
          <div className="bg-red-500/10 border border-red-500 text-red-400 px-4 py-3 rounded-xl mb-6">
            {error}
          </div>
        )}

        {!loading && !error && products.length === 0 && (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center text-gray-400">
            No products available
          </div>
        )}

        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {products.map((product) => (
              <div
                key={product._id}
                className="bg-[#1a1a1a] border border-white/10 rounded-2xl overflow-hidden shadow-xl"
              >
                <img
                  src={getImage(product)}
                  alt={product.name}
                  className="h-52 w-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                />

                <div className="p-5">
                  <h2 className="text-xl font-bold mb-2">{product.name}</h2>
                  <p className="text-sm text-gray-400 mb-2">{product.category || "No category"}</p>
                  <p className="text-sm text-gray-400 mb-2">{product.description || "No description"}</p>
                  <p className="text-sm text-gray-400 mb-2">Stock: {product.stock ?? 0}</p>

                  <p className="text-2xl font-extrabold text-orange-500 mb-4">
                    ${product.price}
                  </p>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleOpenEdit(product)}
                      className="w-full bg-gray-600 hover:bg-orange-600 transition py-3 rounded-xl font-semibold"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDeleteProduct(product._id)}
                      className="w-full bg-red-600 hover:bg-red-700 transition py-3 rounded-xl font-semibold"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {showForm && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 px-4">
            <div className="bg-[#161616] border border-white/10 rounded-2xl w-full max-w-md p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-2xl font-bold">
                  {editId ? "Edit" : "Add"}{" "}
                  <span className="text-orange-500">Product</span>
                </h2>

                <button
                  onClick={resetForm}
                  className="text-gray-400 hover:text-white text-xl"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubmitProduct} className="space-y-4">
                <input
                  type="text"
                  placeholder="Product Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#222] border border-gray-700 text-white outline-none"
                  required
                />

                <textarea
                  placeholder="Description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-[#222] border border-gray-700 text-white outline-none"
                  required
                />

                <input
                  type="text"
                  placeholder="Category"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#222] border border-gray-700 text-white outline-none"
                  required
                />

                <input
                  type="number"
                  placeholder="Price"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#222] border border-gray-700 text-white outline-none"
                  required
                />

                <input
                  type="number"
                  placeholder="Stock"
                  value={formData.stock}
                  onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#222] border border-gray-700 text-white outline-none"
                  required
                />

                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setFormData({ ...formData, image: e.target.files[0] })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-[#222] border border-gray-700 text-white outline-none"
                />

                <button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 transition py-3 rounded-xl font-bold"
                >
                  {editId ? "Update Product" : "Save Product"}
                </button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default Products;