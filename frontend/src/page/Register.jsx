import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("CUSTOMER");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("http://localhost:2000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
          role,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Guul! Account waa la sameeyay.");

        setTimeout(() => {
          navigate("/login");
        }, 1500);
      } else {
        setMessage(data.message || "Diiwaangelin ma shaqeyn.");
      }
    } catch (error) {
      setMessage("Cilad: Server-ka ma shaqaynayo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f0f0f] p-4 mt-20">
      <div className="bg-[#1a1a1a] border border-orange-600/30 rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-black text-white uppercase tracking-widest">
            SIGN <span className="text-orange-500">UP</span>
          </h2>
          <div className="h-1 w-12 bg-orange-500 mx-auto mt-2"></div>
        </div>

        {message && (
          <div
            className={`p-4 rounded-lg mb-6 text-sm font-medium text-center ${
              message.includes("Guul")
                ? "bg-green-500/20 text-green-400"
                : "bg-red-500/20 text-red-400"
            }`}
          >
            {message}
          </div>
        )}

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">
              Name
            </label>
            <input
              required
              type="text"
              className="w-full mt-2 p-4 bg-[#252525] border border-transparent rounded-xl text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all shadow-inner"
              placeholder="Geli magacaaga"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">
              Email
            </label>
            <input
              required
              type="email"
              className="w-full mt-2 p-4 bg-[#252525] border border-transparent rounded-xl text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all shadow-inner"
              placeholder="Geli email-kaaga"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">
              Password
            </label>
            <input
              required
              type="password"
              className="w-full mt-2 p-4 bg-[#252525] border border-transparent rounded-xl text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all shadow-inner"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">
              Role
            </label>
            <select
              className="w-full mt-2 p-4 bg-[#252525] border border-transparent rounded-xl text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all shadow-inner"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="CUSTOMER">CUSTOMER</option>
              <option value="SELLER">SELLER</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-500 hover:bg-orange-600 text-black font-extrabold py-4 rounded-xl shadow-lg shadow-orange-500/20 uppercase tracking-widest transition-all active:scale-95 disabled:opacity-50"
          >
            {loading ? "Wuu Diiwaangelinayaa..." : "ISDIWAANGELI"}
          </button>
        </form>

        <p className="text-gray-500 text-center mt-8 text-sm">
          Hore account ma u leedahay?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-orange-500 cursor-pointer hover:text-orange-400 font-bold ml-1"
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

export default Register;