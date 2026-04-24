import { useState, useEffect } from "react";
import { ShoppingCart, X, Plus, Trash2, Search } from "lucide-react";
import { Link } from "react-router-dom";

function GetProduct() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notification, setNotification] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [search, setSearch] = useState("");

  const [paymentForm, setPaymentForm] = useState({
    name: "",
    email: "",
    phone: "",
    paymentMethod: "Cash",
  });

  const BASE_URL = "http://localhost:2000";
  const FALLBACK_IMAGE = `${BASE_URL}/uploads/image.png`;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`${BASE_URL}/api/products`);
        if (!response.ok) throw new Error("Failed to fetch products");

        const data = await response.json();
        setProducts(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const getImage = (product) => {
    if (!product.images || product.images.length === 0) return FALLBACK_IMAGE;

    const img = product.images[0];

    if (typeof img !== "string") return FALLBACK_IMAGE;
    if (img.includes("img.com")) return FALLBACK_IMAGE;
    if (img.startsWith("http")) return img;
    if (img.startsWith("/uploads/")) return `${BASE_URL}${img}`;

    return `${BASE_URL}/uploads/${img}`;
  };

  const filteredProducts = products.filter((product) => {
    const text = search.toLowerCase();
    return (
      product.name?.toLowerCase().includes(text) ||
      product.category?.toLowerCase().includes(text) ||
      product.description?.toLowerCase().includes(text)
    );
  });

  const addToCart = (product) => {
    setCart((prev) => [
      ...prev,
      { ...product, cartId: Date.now() + Math.random() },
    ]);

    setNotification(`${product.name} added to cart!`);
    setTimeout(() => setNotification(""), 3000);
  };

  const removeFromCart = (cartId) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const totalPrice = cart.reduce(
    (total, item) => total + Number(item.price || 0),
    0
  );

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    setIsCartOpen(false);
    setShowPayment(true);
  };

  const handleConfirmPayment = () => {
    if (
      !paymentForm.name ||
      !paymentForm.email ||
      !paymentForm.phone ||
      !paymentForm.paymentMethod
    ) {
      alert("Please fill all payment fields");
      return;
    }

    alert(`Payment selected: ${paymentForm.paymentMethod}`);

    setCart([]);
    setShowPayment(false);
    setPaymentForm({
      name: "",
      email: "",
      phone: "",
      paymentMethod: "Cash",
    });
  };

  return (
    <div className="flex min-h-screen bg-[#0f172a] text-white font-sans relative">
    
      <div
        className={`fixed inset-y-0 right-0 w-full md:w-96 bg-[#111827] z-[100] shadow-2xl transition-transform duration-500 transform ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 h-full flex flex-col">
          <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4">
            <h2 className="text-2xl font-bold tracking-tight">
              MY <span className="text-orange-500">CART</span>
            </h2>

            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 hover:bg-white/10 rounded-full transition"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto space-y-4 pr-2">
            {cart.length === 0 ? (
              <div className="text-center py-20 text-gray-400 font-medium">
                Your cart is empty
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.cartId}
                  className="flex gap-4 bg-white/5 p-3 rounded-xl border border-white/10"
                >
                  <img
                    src={getImage(item)}
                    className="w-16 h-16 object-cover rounded-lg"
                    alt={item.name}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                  />

                  <div className="flex-1">
                    <h4 className="font-semibold text-sm truncate w-32">
                      {item.name}
                    </h4>
                    <p className="text-orange-500 font-bold text-sm">
                      ${item.price}
                    </p>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.cartId)}
                    className="text-gray-400 hover:text-red-400 transition"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="border-t border-white/10 pt-6 mt-6">
            <div className="flex justify-between items-center mb-6">
              <span className="text-gray-400 font-medium tracking-wide">
                TOTAL
              </span>
              <span className="text-2xl font-bold text-orange-500">
                ${totalPrice.toFixed(2)}
              </span>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full bg-orange-500 text-white font-bold py-4 rounded-xl hover:bg-orange-600 transition-all active:scale-95 shadow-lg shadow-orange-500/20"
            >
              CHECKOUT NOW
            </button>
          </div>
        </div>
      </div>

      {showPayment && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[110] px-4">
          <div className="w-full max-w-md bg-[#111827] border border-white/10 rounded-3xl shadow-2xl overflow-hidden">
            <div className="bg-[#0f172a] text-white px-6 py-5 flex items-center justify-between border-b border-white/10">
              <h2 className="text-2xl font-bold">
                Payment <span className="text-orange-500">Page</span>
              </h2>

              <button
                onClick={() => setShowPayment(false)}
                className="p-2 hover:bg-white/10 rounded-full"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
                <div className="flex justify-between text-sm font-semibold text-gray-400">
                  <span>Total Items</span>
                  <span>{cart.length}</span>
                </div>

                <div className="flex justify-between mt-2 text-lg font-bold text-white">
                  <span>Total Price</span>
                  <span className="text-orange-500">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>
              </div>

              <input
                type="text"
                placeholder="Full Name"
                value={paymentForm.name}
                onChange={(e) =>
                  setPaymentForm({ ...paymentForm, name: e.target.value })
                }
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white outline-none focus:border-orange-500 placeholder:text-gray-400"
              />

              <input
                type="email"
                placeholder="Email Address"
                value={paymentForm.email}
                onChange={(e) =>
                  setPaymentForm({ ...paymentForm, email: e.target.value })
                }
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white outline-none focus:border-orange-500 placeholder:text-gray-400"
              />

              <input
                type="text"
                placeholder="Phone Number"
                value={paymentForm.phone}
                onChange={(e) =>
                  setPaymentForm({ ...paymentForm, phone: e.target.value })
                }
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white outline-none focus:border-orange-500 placeholder:text-gray-400"
              />

              <div className="space-y-3">
                <p className="text-sm font-bold text-gray-300">
                  Choose Payment Method
                </p>

                <button
                  type="button"
                  onClick={() =>
                    setPaymentForm({ ...paymentForm, paymentMethod: "Cash" })
                  }
                  className={`w-full text-left px-4 py-3 rounded-xl border font-semibold transition ${
                    paymentForm.paymentMethod === "Cash"
                      ? "border-orange-500 bg-orange-500/10 text-orange-400"
                      : "border-white/10 bg-white/5 text-gray-300 hover:border-orange-500/50"
                  }`}
                >
                  Cash on Delivery
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setPaymentForm({ ...paymentForm, paymentMethod: "Online" })
                  }
                  className={`w-full text-left px-4 py-3 rounded-xl border font-semibold transition ${
                    paymentForm.paymentMethod === "Online"
                      ? "border-orange-500 bg-orange-500/10 text-orange-400"
                      : "border-white/10 bg-white/5 text-gray-300 hover:border-orange-500/50"
                  }`}
                >
                  Online Payment
                </button>
              </div>

              <button
                onClick={handleConfirmPayment}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition"
              >
                Confirm Payment
              </button>

              <button
                onClick={() => setShowPayment(false)}
                className="w-full bg-white/10 hover:bg-white/20 text-white font-semibold py-3 rounded-xl transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

     
      <main className="flex-1 p-6 md:p-12 mt-16">
        {notification && (
          <div className="fixed top-24 right-10 z-[110] bg-[#111827] text-white px-6 py-4 rounded-xl font-bold shadow-2xl border-l-4 border-orange-500">
            {notification}
          </div>
        )}

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6">
          <div>
            <p className="text-orange-400 font-semibold mb-3">OUR PRODUCTS</p>

            <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              Premium{" "}
              <span className="text-orange-500 underline decoration-orange-500/30">
                Collection
              </span>
            </h1>

            <p className="text-gray-400 text-sm mt-3 font-medium">
              Discover our latest modern products
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center w-full md:w-auto">
            <div className="flex items-center gap-3 bg-white/10 border border-white/10 rounded-2xl px-4 py-3 min-w-[260px]">
              <Search className="w-5 h-5 text-orange-500" />
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-transparent outline-none text-white placeholder:text-gray-400 text-sm w-full"
              />
            </div>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative bg-white/10 p-4 rounded-2xl border border-white/10 hover:border-orange-500 transition-all shadow-sm"
            >
              <ShoppingCart className="w-6 h-6 text-orange-500" />

              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-[10px] font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-[#0f172a] shadow-md">
                  {cart.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {loading && (
          <div className="flex flex-col justify-center items-center h-96 gap-4">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-white/10 border-t-orange-500"></div>
            <p className="text-orange-500 font-bold tracking-widest text-sm">
              FETCHING COLLECTION...
            </p>
          </div>
        )}

        {!loading && error && (
          <div className="bg-red-500/10 text-red-400 border border-red-500/20 rounded-2xl px-4 py-3 mb-8">
            {error}
          </div>
        )}

        {!loading && !error && filteredProducts.length === 0 && (
          <div className="text-center text-gray-400 py-20">
            No products found
          </div>
        )}

        {!loading && !error && filteredProducts.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product._id}
                className="group bg-white/10 rounded-3xl overflow-hidden border border-white/10 hover:border-orange-500/60 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-orange-500/10"
              >
                <div className="h-64 bg-white/5 relative overflow-hidden">
                  <img
                    src={getImage(product)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    alt={product.name}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                  />

                  <div className="absolute top-4 left-4">
                    <span className="bg-black/70 backdrop-blur text-orange-400 text-[10px] font-bold px-3 py-1 rounded-full border border-orange-500/30 shadow-sm uppercase">
                      {product.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg text-white group-hover:text-orange-500 transition-colors truncate pr-2">
                      {product.name}
                    </h3>

                    <span className="text-orange-500 font-bold text-lg">
                      ${product.price}
                    </span>
                  </div>

                  <p className="text-gray-400 text-xs leading-relaxed line-clamp-2 mb-6 h-8 italic">
                    {product.description ||
                      "Elegant design meets superior quality for modern shopping."}
                  </p>

                  <div className="flex items-center gap-3">
                    <Link
                      to={`/product/${product._id}`}
                      className="flex-1 bg-white/10 hover:bg-orange-500 hover:text-white text-gray-200 text-[11px] font-bold py-3.5 rounded-xl transition-all border border-white/10 hover:border-orange-500 tracking-wide text-center"
                    >
                      VIEW DETAILS
                    </Link>

                    <button
                      onClick={() => addToCart(product)}
                      className="bg-orange-500 p-3.5 rounded-xl hover:bg-orange-600 transition-all active:scale-90 shadow-md shadow-orange-500/20"
                    >
                      <Plus className="w-5 h-5 text-white" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default GetProduct;