import { useState } from "react";
import Sidebar from "../components/Sidebar";
import { User, Mail, Save, Settings as SettingsIcon } from "lucide-react";

function Settings() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [loading, setLoading] = useState(false);

  const handleUpdate = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:2000/api/users/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, email }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Update failed");

      alert("Profile updated ");
      localStorage.setItem("user", JSON.stringify(data.user));
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Sidebar />

      <main className="ml-64 min-h-screen p-6 overflow-x-hidden">
        <div className="mb-8">
          <h1 className="text-3xl font-black text-gray-900 flex items-center gap-3">
            <SettingsIcon className="text-orange-500" />
            Settings
          </h1>
          <p className="text-gray-500 mt-2">
            Manage your account profile information.
          </p>
        </div>

        <div className="max-w-2xl bg-white rounded-2xl shadow border border-gray-200 overflow-hidden">
          <div className="bg-gradient-to-r from-slate-950 to-slate-800 p-6 text-white">
            <div className="h-20 w-20 rounded-2xl bg-orange-500 flex items-center justify-center text-3xl font-black mb-4">
              {name ? name.charAt(0).toUpperCase() : "U"}
            </div>

            <h2 className="text-2xl font-bold">{name || "User Name"}</h2>
            <p className="text-slate-300">{email || "user@email.com"}</p>
          </div>

          <div className="p-6 space-y-5">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Full Name
              </label>
              <div className="flex items-center gap-3 border rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-orange-500">
                <User size={20} className="text-gray-400" />
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full outline-none text-gray-800"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Email Address
              </label>
              <div className="flex items-center gap-3 border rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-orange-500">
                <Mail size={20} className="text-gray-400" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full outline-none text-gray-800"
                />
              </div>
            </div>

            <button
              onClick={handleUpdate}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white px-5 py-3 rounded-xl font-bold transition"
            >
              <Save size={20} />
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Settings;