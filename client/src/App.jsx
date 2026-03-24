import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Layout from "./layouts/Layout";
import LayoutAdmin from "./layouts/LayoutAdmin";

import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import History from "./pages/user/History";
import Profile from "./pages/user/Profile";
// admin
import Dashboard from "./pages/admin/Dashboard";
import Category from "./pages/admin/Category";
import Product from "./pages/admin/Product";
import EditProduct from "./pages/admin/EditProduct";
import Manage from "./pages/admin/Manage";
import ManageOrders from "./pages/admin/ManageOrders";

function App() {
  return (
    <>
      <Routes>

        {/* user layout */}
        <Route element={<Layout />}>
          <Route path="/shop" element={<Shop />} />
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} /> 
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/user/history" element={<History />} />
          <Route path="/user/profile" element={<Profile />} />
        </Route>

        {/* admin layout */}
        <Route path="/admin" element={<LayoutAdmin />}>
          <Route path="Dashboard" element={<Dashboard />} />
          <Route path="category" element={<Category />} />
          <Route path="product" element={<Product />} />
          <Route path="product/:id" element={<EditProduct />} />
          <Route path="manage" element={<Manage />} />
          <Route path="orders" element={<ManageOrders />} />
        </Route>

      </Routes>

      <ToastContainer position="top-right" autoClose={2000} />
    </>
  );
}

export default App;