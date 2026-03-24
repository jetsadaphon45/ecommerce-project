import { Outlet } from "react-router-dom"
import SidebarAdmin from "../components/admin/SidebarAdmin"  // 
import HeaderAdmin from "../components/admin/HeaderAdmin"

const LayoutAdmin = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">

      <SidebarAdmin />

      <div className="flex-1 flex flex-col">
        <HeaderAdmin />

        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>

    </div>
  )
}

export default LayoutAdmin