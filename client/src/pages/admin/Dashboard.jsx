const Dashboard = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-3 gap-6">
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-gray-500">Products</h2>
          <p className="text-3xl font-bold">12</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-gray-500">Categories</h2>
          <p className="text-3xl font-bold">5</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-gray-500">Orders</h2>
          <p className="text-3xl font-bold">8</p>
        </div>

      </div>
    </div>
  )
}

export default Dashboard