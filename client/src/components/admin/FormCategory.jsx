import React, { useState, useEffect } from "react";
import useProjectStore from "../../store/Project-store";

const FormCategory = () => {

  const token = useProjectStore((state) => state.token);
  console.log("TOKEN =", token)
  const categories = useProjectStore((state) => state.categories);
  const getCategory = useProjectStore((state) => state.getCategory);
  const addCategory = useProjectStore((state) => state.addCategory);
  const removeCategory = useProjectStore((state) => state.removeCategory);
  
  const [name, setName] = useState("");

  useEffect(() => {
    getCategory();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name) return;

    await addCategory(token, { name });
    await getCategory();

    setName("");
  };


const handleRemove = async (id) => {

  const confirmDelete = window.confirm("ต้องการลบหมวดหมู่หรือไม่ ?");
  if (!confirmDelete) return;

  await removeCategory(token, id);

};
  return (
    <div className="bg-white p-6 shadow rounded-md">

      <h2 className="text-xl mb-4">
        Category Management
      </h2>

      <form onSubmit={handleSubmit} className="flex gap-2 mb-4">

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="เพิ่มหมวดหมู่"
          className="border px-3 py-2 rounded w-60"
        />

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Add Category
        </button>

      </form>

      {categories.map((item) => (
        <div
          key={item.id}
          className="flex justify-between border-b py-2"
        >
          <p>{item.name}</p>

         <button
  onClick={() => handleRemove(item.id)}
  className="bg-red-500 text-white px-3 py-1 rounded"
>
  Delete
          </button>

        </div>
      ))}

    </div>
  );
};

export default FormCategory;