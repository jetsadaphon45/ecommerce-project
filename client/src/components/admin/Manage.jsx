import TableUsers from "../../components/admin/TableUsers"

const Manage = () => {
  return (
    <div className="bg-white rounded shadow p-6">
      <h2 className="text-lg font-semibold mb-4">
        Manage Users
      </h2>

      <TableUsers />
    </div>
  )
}

export default Manage