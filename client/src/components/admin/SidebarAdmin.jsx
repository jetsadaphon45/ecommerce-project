import { NavLink } from "react-router-dom"

const SidebarAdmin = () => {
  return (
    <div className="w-64 bg-slate-900 text-white flex flex-col">

      <div className="p-6 text-xl font-bold border-b border-slate-700">
        Admin Panel
      </div>

      <div className="flex-1 p-4 space-y-2">

        <NavLink to="/admin/dashboard" className="block p-3 rounded hover:bg-slate-800">
          Dashboard
        </NavLink>

        <NavLink to="/admin/manage" className="block p-3 rounded hover:bg-slate-800">
          Manage
        </NavLink>

        <NavLink to="/admin/category" className="block p-3 rounded hover:bg-slate-800">
          Category
        </NavLink>

        <NavLink to="/admin/product" className="block p-3 rounded hover:bg-slate-800">
          Product
        </NavLink>

        <NavLink to="/admin/orders" className="block p-3 rounded hover:bg-slate-800">
          Orders
        </NavLink>

      </div>

      <div className="p-4 border-t border-slate-700">
        <button className="w-full bg-red-500 hover:bg-red-600 p-2 rounded">
          Logout
        </button>
      </div>

    </div>
  )
}

export default SidebarAdmin