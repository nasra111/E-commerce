import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaGithub,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-[#0f0f0f] text-gray-300 mt-12 border-t border-orange-500/20">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
       
        <div>
          <h2 className="text-3xl font-extrabold text-white tracking-wide">
            My<span className="text-orange-500">Shop</span>
          </h2>
          <p className="mt-4 text-sm leading-7 text-gray-400">
            MyShop is a modern e-commerce platform designed to make shopping
            easier, faster, and more secure for customers and sellers.
          </p>

          <div className="flex gap-3 mt-6">
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-[#1a1a1a] hover:bg-orange-500 hover:text-black transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-[#1a1a1a] hover:bg-orange-500 hover:text-black transition"
            >
              <FaTwitter />
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-[#1a1a1a] hover:bg-orange-500 hover:text-black transition"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-[#1a1a1a] hover:bg-orange-500 hover:text-black transition"
            >
              <FaGithub />
            </a>
          </div>
        </div>

       
        <div>
          <h3 className="text-white text-lg font-bold mb-5">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <Link to="/" className="hover:text-orange-500 transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/GetProduct" className="hover:text-orange-500 transition">
                getbroducts
              </Link>
            </li>
            <li>
              
          
              <Link to="/login" className="hover:text-orange-500 transition">
                Login
              </Link>
            </li>
          </ul>
        </div>

        
        <div>
          <h3 className="text-white text-lg font-bold mb-5">Customer Services</h3>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-orange-500 transition cursor-pointer">
              Help Center
            </li>
            <li className="hover:text-orange-500 transition cursor-pointer">
              Shipping Information
            </li>
            <li className="hover:text-orange-500 transition cursor-pointer">
              Return Policy
            </li>
            <li className="hover:text-orange-500 transition cursor-pointer">
              Privacy Policy
            </li>
            <li className="hover:text-orange-500 transition cursor-pointer">
              Terms & Conditions
            </li>
          </ul>
        </div>

        
        <div>
          <h3 className="text-white text-lg font-bold mb-5">Contact Us</h3>
          <div className="space-y-4 text-sm">
            <p className="flex items-start gap-3 text-gray-400">
              <FaMapMarkerAlt className="mt-1 text-orange-500" />
              Mogadishu, Somalia
            </p>
            <p className="flex items-center gap-3 text-gray-400">
              <FaPhoneAlt className="text-orange-500" />
              +252 61 2345678
            </p>
            <p className="flex items-center gap-3 text-gray-400">
              <FaEnvelope className="text-orange-500" />
              support@myshop.com
            </p>
          </div>

          <div className="mt-6">
            <p className="text-sm text-gray-400 mb-3">Subscribe to our newsletter</p>
            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-xl bg-[#1a1a1a] text-white border border-gray-700 focus:outline-none focus:border-orange-500"
              />
              <button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 text-black font-bold px-5 py-3 rounded-xl transition"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} MyShop. All rights reserved.</p>
          
        </div>
      </div>
    </footer>
  );
}

export default Footer;