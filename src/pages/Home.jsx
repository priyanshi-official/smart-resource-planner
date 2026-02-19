import { useContext, useState } from "react";
import { PlannerContext } from "../context/PlannerContext";
import { Link } from "react-router-dom";

const Home = () => {
  const { collections, addCollection, deleteCollection } =
    useContext(PlannerContext);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleAdd = () => {
    if (!title.trim()) return;
    addCollection(title, description);
    setTitle("");
    setDescription("");
  };

  return (
    <div className="min-h-screen bg-[#050b08] px-4 sm:px-8 lg:px-10 py-12 page-enter">

      <h1 className="text-3xl sm:text-4xl font-bold text-[#E6FFF3] mb-8 sm:mb-12">
        Your Collections
      </h1>

      <div className="flex flex-col lg:flex-row gap-10">

        {/* Create Collection */}
        <div className="w-full lg:w-[40%] bg-[#0f2e21] border border-[#1f3d2e]
                        rounded-2xl p-6 sm:p-8 shadow-lg">
          <h2 className="text-xl sm:text-2xl font-semibold text-[#6EE7A8] mb-6">
            Create New Collection
          </h2>

          <div className="space-y-5">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Collection title"
              className="w-full px-4 py-3 rounded-lg bg-[#0b1f16]
                         border border-[#1f3d2e]
                         text-[#E6FFF3] placeholder-[#6FAF93]
                         focus:ring-2 focus:ring-[#2DCB73] outline-none"
            />

            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description"
              className="w-full px-4 py-3 rounded-lg bg-[#0b1f16]
                         border border-[#1f3d2e]
                         text-[#E6FFF3] placeholder-[#6FAF93]
                         focus:ring-2 focus:ring-[#2DCB73] outline-none"
            />

            <button
              onClick={handleAdd}
              className="w-full sm:w-auto bg-[#22c55e] hover:bg-[#16a34a]
                         text-black font-semibold px-6 py-3 rounded-lg
                         transition hover:scale-105">
              Add Collection
            </button>
          </div>
        </div>

        {/* COLLECTION LIST */}
        <div className="w-full lg:w-[60%] space-y-6">
          {collections.map((collection) => (
            <div
              key={collection.id}
              className="bg-[#0f2e21] border border-[#1f3d2e]
                         rounded-2xl p-6
                         hover:border-[#2DCB73]
                         hover:-translate-y-1 transition-all">
              <h3 className="text-xl sm:text-2xl font-semibold text-[#E6FFF3]">
                <Link to={`/collection/${collection.id}`}>
                  {collection.title}
                </Link>
              </h3>

              <p className="text-sm text-[#8FBFA5] mt-2">
                {collection.description}
              </p>

              <div className="mt-4 flex justify-between text-xs text-[#6FAF93]">
                <span>📚 View collection</span>
                <button
                  onClick={() => deleteCollection(collection.id)}
                  className="text-red-400 hover:underline">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Home;
