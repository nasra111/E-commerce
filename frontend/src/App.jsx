import { Route, Routes, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./page/Dashboard";
import Login from "./page/Login";
import Products from "./page/Products";
import Users from "./page/Users";
import Header from "./components/Header";
import Home from "./page/Home";
import GetProduct from "./page/getProduct";
import Register from "./page/Register";
import GetOrder from "./page/GetOrder";
import Settings from "./page/Settings";
import Footer from "./components/Footer";
import Contact from "./page/Contact";
import ProductDetails from "./page/ProductDetails";

function App() {
  const location = useLocation();

 
  const hideHeaderRoutes = [
    "/dashboard",
    "/product",
    "/orders",
    "/users",
    "/settings",
  ];

  const hideHeader = hideHeaderRoutes.includes(location.pathname);

  return (
    <div className="flex flex-col min-h-screen">
      
     
      {!hideHeader && <Header />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/orders" element={<GetOrder />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/product" element={<Products />} />
        <Route path="/users" element={<Users />} />
        <Route path="/home" element={<Home />} />
        <Route path="/footer" element={<Footer />} />
        <Route path="/GetProduct" element={<GetProduct />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/contacts" element={<Contact />} />
        <Route path="/product/:id" element={<ProductDetails />} />
      </Routes>
    </div>
  );
}

export default App;