import { useState, useEffect } from "react";
import { ShoppingCart, X, Plus, Trash2, Search } from "lucide-react";

function GetProduct() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showPayment, setShowPayment] = useState(false);

  const [paymentForm, setPaymentForm] = useState({
    name: "",
    email: "",
    phone: "",
    paymentMethod: "Cash",
  });

  const BASE_URL = "http://localhost:2000";

  // FETCH PRODUCTS
  useEffect(() => {
    const fetchProducts = async () => {
      const res = await fetch(`${BASE_URL}/api/products`);
      const data = await res.json();
      setProducts(data);
      setLoading(false);
    };

    fetchProducts();
  }, []);

  // SEARCH
  const filteredProducts = products.filter((p) =>
    p.name?.toLowerCase().includes(search.toLowerCase())
  );

  // ADD CART
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  // REMOVE CART
  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  // TOTAL
  const totalPrice = cart.reduce(
    (acc, item) => acc + Number(item.price),
    0
  );

  // CHECKOUT
  const handleCheckout = () => {
    if (cart.length === 0) return alert("Cart empty");
    setShowPayment(true);
  };

  //ORDER CREATE (IMPORTANT)
  const handleConfirmPayment = async () => {
    if (
      !paymentForm.name ||
      !paymentForm.email ||
      !paymentForm.phone
    ) {
      alert("Fill all fields");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`${BASE_URL}/api/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          products: cart.map((item) => ({
            product: item._id,
            quantity: 1,
          })),
          paymentMethod: paymentForm.paymentMethod,
          customerInfo: paymentForm,
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      alert("Order created");

      setCart([]);
      setShowPayment(false);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="bg-[#0f172a] text-white min-h-screen p-6">

     
      <input
        type="text"
        placeholder="Search..."
        className="p-3 rounded bg-gray-800 mb-6 w-full"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

  
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid grid-cols-3 gap-6">
          {filteredProducts.map((p) => (
            <div key={p._id} className="bg-gray-800 p-4 rounded">
              <h2>{p.name}</h2>
              <p>${p.price}</p>

              <button
                onClick={() => addToCart(p)}
                className="bg-orange-500 px-3 py-2 mt-2 rounded"
              >
                Add
              </button>
            </div>
          ))}
        </div>
      )}

     
      <button
        onClick={() => setIsCartOpen(true)}
        className="fixed bottom-10 right-10 bg-orange-500 p-4 rounded-full"
      >
        <ShoppingCart />
      </button>

  
      {isCartOpen && (
        <div className="fixed right-0 top-0 w-80 h-full bg-black p-5">
          <button onClick={() => setIsCartOpen(false)}>X</button>

          {cart.map((item, i) => (
            <div key={i} className="flex justify-between mt-3">
              <p>{item.name}</p>
              <button onClick={() => removeFromCart(i)}>❌</button>
            </div>
          ))}

          <p className="mt-4">Total: ${totalPrice}</p>

          <button
            onClick={handleCheckout}
            className="bg-orange-500 p-2 mt-4 w-full"
          >
            Checkout
          </button>
        </div>
      )}

      
      {showPayment && (
        <div className="fixed inset-0 bg-black/80 flex justify-center items-center">
          <div className="bg-gray-900 p-6 rounded">
            <input
              placeholder="Name"
              className="block mb-2 p-2"
              onChange={(e) =>
                setPaymentForm({ ...paymentForm, name: e.target.value })
              }
            />
            <input
              placeholder="Email"
              className="block mb-2 p-2"
              onChange={(e) =>
                setPaymentForm({ ...paymentForm, email: e.target.value })
              }
            />
            <input
              placeholder="Phone"
              className="block mb-2 p-2"
              onChange={(e) =>
                setPaymentForm({ ...paymentForm, phone: e.target.value })
              }
            />

            <button
              onClick={handleConfirmPayment}
              className="bg-green-500 p-2 w-full"
            >
              Confirm Payment
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default GetProduct;