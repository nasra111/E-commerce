import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import { Package, ShoppingCart, Users, DollarSign } from "lucide-react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

function Dashboard() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalUsers: 0,
    totalRevenue: 0,
  });

  const [loading, setLoading] = useState(true);
  const BASE_URL = "http://localhost:2000";

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`${BASE_URL}/api/dashboard`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to load dashboard");
      }

      setStats(data);
    } catch (err) {
      console.log("Dashboard error:", err.message);
    } finally {
      setLoading(false);
    }
  };

  const cards = [
    { title: "Total Products", value: stats.totalProducts, icon: <Package size={22} /> },
    { title: "Total Orders", value: stats.totalOrders, icon: <ShoppingCart size={22} /> },
    { title: "Total Users", value: stats.totalUsers, icon: <Users size={22} /> },
    {
      title: "Total Revenue",
      value: `$${stats.totalRevenue}`,
      icon: <DollarSign size={22} />,
    },
  ];

  const barData = [
    { name: "Products", value: stats.totalProducts },
    { name: "Orders", value: stats.totalOrders },
    { name: "Users", value: stats.totalUsers },
  ];

  const lineData = [
    { month: "Jan", revenue: 120 },
    { month: "Feb", revenue: 300 },
    { month: "Mar", revenue: 450 },
    { month: "Apr", revenue: stats.totalRevenue || 600 },
  ];

  const pieData = [
    { name: "Products", value: stats.totalProducts || 1 },
    { name: "Orders", value: stats.totalOrders || 1 },
    { name: "Users", value: stats.totalUsers || 1 },
  ];

  const colors = ["#f97316", "#3b82f6", "#22c55e"];

  return (
    <div className="min-h-screen bg-gray-100 overflow-x-hidden ">
      <Sidebar />

      <main className="ml-64 p-4 overflow-x-hidden">
        <h1 className="text-xl font-bold text-gray-900 mb-1">Dashboard</h1>

        <p className="text-sm text-gray-500 mb-4">
          Welcome back, here is your store overview.
        </p>

        {loading ? (
          <p className="text-gray-600">Loading dashboard...</p>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
              {cards.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-3 shadow border border-gray-200"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-500 text-xs">{item.title}</p>
                      <h2 className="text-xl font-bold text-gray-900 mt-1">
                        {item.value}
                      </h2>
                    </div>

                    <div className="bg-orange-100 text-orange-600 p-2 rounded-lg">
                      {item.icon}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mt-4">
              <div className="bg-white rounded-xl p-3 shadow border border-gray-200">
                <h2 className="text-base font-bold text-gray-900 mb-2">
                  Store Overview
                </h2>

                <div className="h-44">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={barData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" fontSize={11} />
                      <YAxis fontSize={11} />
                      <Tooltip />
                      <Bar
                        dataKey="value"
                        fill="#f97316"
                        radius={[5, 5, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white rounded-xl p-3 shadow border border-gray-200">
                <h2 className="text-base font-bold text-gray-900 mb-2">
                  Revenue Chart
                </h2>

                <div className="h-44">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={lineData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" fontSize={11} />
                      <YAxis fontSize={11} />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="revenue"
                        stroke="#f97316"
                        strokeWidth={2}
                        dot={{ r: 3 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-3 shadow border border-gray-200 mt-4">
              <h2 className="text-base font-bold text-gray-900 mb-2">
                Data Distribution
              </h2>

              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={60}
                      label
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={index} fill={colors[index]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default Dashboard;