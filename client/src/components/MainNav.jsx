import { useState } from "react";
import { Link } from "react-router-dom";
import useProjectStore from "../store/Project-store";
import { ChevronDown } from "lucide-react";

export default function MainNav() {
  const user = useProjectStore((state) => state.user);
  const carts = useProjectStore((state) => state.carts);
  const logout = useProjectStore((state) => state.logout);

  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white relative z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-xl md:text-2xl font-semibold">
          Crave Bakery
        </h1>

        {/* Menu */}
        <div className="hidden md:flex gap-8 text-sm text-gray-600">
          <Link to="/" className="hover:text-black transition">Home</Link>
          <Link to="/shop" className="hover:text-black transition">Shop</Link>
          <Link to="/about" className="hover:text-black transition">About Us</Link>
          <Link to="/contact" className="hover:text-black transition">Contact us</Link>
          <Link to="/cart" className="hover:text-black transition">
            cart({carts.length})
          </Link>
        </div>

        {/* User */}
        {user ? (
          <div className="relative">
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-2 font-medium text-gray-900 hover:bg-gray-100 px-4 py-2 rounded-lg transition"
            >
              {user.email}
              <ChevronDown size={18} />
            </button>

            {open && (
              <div className="absolute right-0 mt-2 w-44 bg-white border rounded-lg shadow-lg z-50">

                <Link
                  to="/user/profile"
                  className="block px-4 py-2 text-sm hover:bg-gray-100"
                >
                  Profile
                </Link>
                  <Link
              to="/user/history"
              className="block px-4 py-2 text-sm hover:bg-gray-100"
               >   
               History
                </Link>

                <button
                  onClick={logout}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 text-red-500"
                >
                  Logout
                </button>

              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="border border-gray-900 text-gray-900 px-4 py-2 rounded-full hover:bg-gray-900 hover:text-white transition"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="bg-gray-900 text-white px-4 py-2 rounded-full hover:bg-gray-700 transition"
            >
              Register
            </Link>
          </div>
        )}

      </div>
    </nav>
  );
}