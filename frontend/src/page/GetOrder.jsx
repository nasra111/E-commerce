import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

const BASE_URL = "http://localhost:2000";
const FALLBACK_IMAGE = `${BASE_URL}/uploads/image.png`;



const getImage = (product) => {
  if (!product?.images?.length) return FALLBACK_IMAGE;

  const img = product.images[0];

  if (typeof img !== "string") return FALLBACK_IMAGE;
  if (img.startsWith("http")) return img;
  if (img.startsWith("/uploads/")) return `${BASE_URL}${img}`;

  return `${BASE_URL}/uploads/${img}`;
};

const formatPrice = (price) => {
  return `$${Number(price || 0).toFixed(2)}`;
};



function ProductItem({ item }) {
  return (
    <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl p-4">
      <img
        src={getImage(item.product)}
        alt={item.product?.name || "Product"}
        className="w-20 h-20 object-cover rounded-xl"
        onError={(e) => (e.currentTarget.src = FALLBACK_IMAGE)}
      />

      <div className="flex-1">
        <p className="font-semibold text-lg">
          {item.product?.name || "Product"}
        </p>
        <p className="text-sm text-gray-400">
          Category: {item.product?.category || "N/A"}
        </p>
        <p className="text-sm text-gray-400">
          Quantity: {item.quantity}
        </p>
        <p className="text-sm text-gray-400">
          Price: {formatPrice(item.price)}
        </p>
      </div>

      <div className="text-right">
        <p className="text-sm text-gray-400">Subtotal</p>
        <p className="font-bold text-orange-500">
          {formatPrice(item.price * item.quantity)}
        </p>
      </div>
    </div>
  );
}



function OrderCard({ order }) {
  return (
    <div className="bg-[#111] border border-white/10 rounded-2xl p-5 shadow-lg">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
        <div>
          <p className="text-sm text-gray-400">Order ID</p>
          <p className="font-semibold break-all">{order._id}</p>
        </div>

        <div className="text-left md:text-right">
          <p className="text-sm text-gray-400">Status</p>
          <p className="font-bold text-orange-500">{order.status}</p>
        </div>
      </div>

      <div className="mb-4 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
        <div>
          <p className="text-sm text-gray-400">Payment Method</p>
          <p className="font-medium">{order.paymentMethod}</p>
        </div>

        <div>
          <p className="text-sm text-gray-400">Total Price</p>
          <p className="font-bold text-xl text-orange-500">
            {formatPrice(order.totalPrice)}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {order.products?.map((item, index) => (
          <ProductItem key={index} item={item} />
        ))}
      </div>

      <div className="mt-4 border-t border-white/10 pt-4">
        <p className="text-sm text-gray-400 mb-1">Customer Info</p>
        <p className="text-sm">
          {order.customerInfo?.name || "No name"} |{" "}
          {order.customerInfo?.email || "No email"} |{" "}
          {order.customerInfo?.phone || "No phone"}
        </p>
      </div>
    </div>
  );
}


function GetOrder() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token");

        let user = null;
        try {
          user = JSON.parse(localStorage.getItem("user"));
        } catch {
          user = null;
        }

        if (!token) {
          throw new Error("Please login first");
        }

        let url = `${BASE_URL}/api/orders/my-orders`;

        if (user?.role === "SELLER") {
          url = `${BASE_URL}/api/orders/seller`;
        } else if (user?.role === "ADMIN") {
          url = `${BASE_URL}/api/orders`;
        }

        const res = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();

        if (res.status === 401) {
          localStorage.clear();
          window.location.href = "/login";
          return;
        }

        if (!res.ok) {
          throw new Error(data.message || "Failed to fetch orders");
        }

        setOrders(Array.isArray(data) ? data : data.orders || []);
      } catch (err) {
        console.error("Order fetch error:", err.message);
        setError(err.message || "Something went wrong");
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div className="flex bg-black text-white min-h-screen">
      
      
      <div className="w-64 min-h-screen border-r border-white/10">
        <Sidebar />
      </div>

      
      <div className="flex-1 p-6">
        <h1 className="text-3xl font-bold mb-6">
          My <span className="text-orange-500">Orders</span>
        </h1>

        {loading && <p className="text-gray-400">Loading orders...</p>}

        {!loading && error && (
          <div className="bg-red-500/10 border border-red-500 text-red-400 px-4 py-3 rounded-xl">
            {error}
          </div>
        )}

        {!loading && !error && orders.length === 0 && (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-gray-400">
            No orders found 😕
          </div>
        )}

        {!loading && !error && orders.length > 0 && (
          <div className="space-y-5">
            {orders.map((order) => (
              <OrderCard key={order._id} order={order} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default GetOrder;