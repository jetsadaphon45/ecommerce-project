import { useState } from "react";

export default function Profile() {
  const [form, setForm] = useState({
    name: "Your Name",
    username: "username",
    status: "Available",
    about: "Write something about yourself...",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-10">
      <div className="bg-white w-full max-w-5xl rounded-xl shadow-md flex">

        {/* Sidebar */}
        <div className="w-1/4 border-r p-6">
          <h2 className="text-lg font-semibold mb-6">Settings</h2>
          <ul className="space-y-3 text-sm">
            <li className="text-blue-600 font-medium">Profile</li>
            <li className="text-gray-500">Account</li>
            <li className="text-gray-500">Security</li>
          </ul>
        </div>

        {/* Content */}
        <div className="w-3/4 p-8 space-y-6">

          {/* Profile picture */}
          <div>
            <p className="text-sm mb-2">Profile picture</p>
            <div className="flex items-center gap-4">
              <img
                src="https://i.pravatar.cc/100"
                className="w-16 h-16 rounded-full"
              />
              <button className="bg-blue-500 text-white px-4 py-1 rounded-md text-sm">
                Change
              </button>
              <button className="bg-red-100 text-red-500 px-4 py-1 rounded-md text-sm">
                Delete
              </button>
            </div>
          </div>

          {/* Name */}
          <div>
            <label className="text-sm">Profile name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full mt-1 border px-3 py-2 rounded-md"
            />
          </div>

          {/* Username */}
          <div>
            <label className="text-sm">Username</label>
            <input
              name="username"
              value={form.username}
              onChange={handleChange}
              className="w-full mt-1 border px-3 py-2 rounded-md"
            />
          </div>

          {/* Status */}
          <div>
            <label className="text-sm">Status</label>
            <input
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full mt-1 border px-3 py-2 rounded-md"
            />
          </div>

          {/* About */}
          <div>
            <label className="text-sm">About</label>
            <textarea
              name="about"
              value={form.about}
              onChange={handleChange}
              className="w-full mt-1 border px-3 py-2 rounded-md"
            />
          </div>

          {/* Save */}
          <div className="text-right">
            <button className="bg-gray-900 text-white px-5 py-2 rounded-md">
              Save
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}