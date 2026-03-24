import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import useProjectStore from "../../store/Project-store";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const actionLogin = useProjectStore((state) => state.actionLogin);
  const user = useProjectStore((state) => state.user);

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
  });

  // ถ้า login อยู่แล้วไม่ให้เข้า login page
  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user]);

  const handleOnChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const roleRedirect = (role) => {
    if (role === "admin") {
      navigate("/admin");
    } else {
      navigate("/");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await actionLogin(form);

      if (form.remember) {
        localStorage.setItem("rememberEmail", form.email);
      }

      const role = res.data.payload.role;
      toast.success("Welcome Back 🎉");
      roleRedirect(role);
    } catch (err) {
      const errMsg =
        err.response?.data?.message || "Login Failed";
      toast.error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full shadow-md bg-white p-8 max-w-md rounded-lg">
        <h1 className="text-2xl text-center my-4 font-bold">
          Login
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4">

            {/* Email */}
            <input
              placeholder="Email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleOnChange}
              required
              className="border w-full px-3 py-2 rounded
              focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Password + Show/Hide */}
            <div className="relative">
              <input
                placeholder="Password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={handleOnChange}
                required
                className="border w-full px-3 py-2 rounded
                focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2 text-sm text-gray-500"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                name="remember"
                checked={form.remember}
                onChange={handleOnChange}
              />
              <label>Remember me</label>
            </div>

            {/* Button */}
            <button
              disabled={loading}
              className={`w-full py-2 rounded-md font-bold text-white shadow
              ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-500 hover:bg-blue-700"
              }`}
            >
              {loading ? "Logging in..." : "Login"}
            </button>

          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;