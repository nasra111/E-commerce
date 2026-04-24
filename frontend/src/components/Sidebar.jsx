import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  Settings,
} from "lucide-react";

function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const menu = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Products", path: "/product", icon: Package },
    { name: "Orders", path: "/orders", icon: ShoppingBag },
    { name: "Users", path: "/users", icon: Users },
    { name: "Settings", path: "/settings", icon: Settings },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-slate-950 via-slate-900 to-black text-white flex flex-col shadow-2xl z-50">
      
     
      <div className="px-6 py-5 border-b border-slate-800 flex items-center gap-2">
        <div className="bg-orange-500 p-2 rounded-xl shadow-lg shadow-orange-500/30">
          🛍️
        </div>
        <h1 className="text-lg font-black tracking-tight">
          Saas<span className="text-orange-500">E-commerce</span>
        </h1>
      </div>

      <div className="flex-1 px-3 py-6 space-y-2">
        {menu.map((item, i) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;

          return (
            <Link
              key={i}
              to={item.path}
              className={`relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${
                isActive
                  ? "bg-orange-500/10 text-orange-400"
                  : "text-slate-300 hover:bg-slate-800 hover:text-orange-400"
              }`}
            >
              {isActive && (
                <span className="absolute left-0 top-2 h-8 w-1 bg-orange-500 rounded-r-full"></span>
              )}

              <div
                className={`p-2 rounded-lg transition-all ${
                  isActive
                    ? "bg-orange-500 text-white shadow-md"
                    : "bg-slate-800 group-hover:bg-orange-500/20"
                }`}
              >
                <Icon size={18} />
              </div>

              <span className="font-semibold text-sm">{item.name}</span>
            </Link>
          );
        })}
      </div>

   
      <div className="p-4 border-t border-slate-800">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 bg-slate-800 p-3 rounded-xl hover:bg-red-600 transition"
        >
          <div className="h-10 w-10 rounded-xl bg-red-500 flex items-center justify-center font-bold">
            ⎋
          </div>

          <div className="text-sm text-left">
            <p className="font-semibold">Logout</p>
            <p className="text-xs text-slate-300">Sign out account</p>
          </div>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;