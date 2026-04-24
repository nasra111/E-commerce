import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="bg-[#0f172a] fixed top-0 left-0 w-full text-white shadow-xl z-50 border-b border-white/10">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-black tracking-tighter text-orange-500">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-orange-500 text-white p-1 rounded-md">E-C</div>
            <span>
              E-commerce <span className="text-white font-light">STORE</span>
            </span>
          </Link>
        </div>

        <nav className="hidden md:flex space-x-8 font-medium">
          <Link to="/" className="text-gray-300 hover:text-orange-400 transition relative group">
            Home
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-400 transition-all duration-300 group-hover:w-full"></span>
          </Link>

          <Link to="/GetProduct" className="text-gray-300 hover:text-orange-400 transition relative group">
            Products
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-400 transition-all duration-300 group-hover:w-full"></span>
          </Link>

          <Link to="/contact" className="text-gray-300 hover:text-orange-400 transition relative group">
            Contact
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-400 transition-all duration-300 group-hover:w-full"></span>
          </Link>
        </nav>

        <div className="flex items-center space-x-4">
          <Link
            to="/login"
            className="text-sm font-semibold text-gray-300 hover:text-orange-400 transition"
          >
            Login
          </Link>

          <div className="md:hidden p-2 hover:bg-white/10 rounded-full cursor-pointer transition">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;