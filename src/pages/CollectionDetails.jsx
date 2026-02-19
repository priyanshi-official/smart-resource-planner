import { useParams } from "react-router-dom";
import { useContext, useState } from "react";
import { PlannerContext } from "../context/PlannerContext";

const CollectionDetails = () => {
  const { id } = useParams();
  const { collections, addResource, toggleResourceStatus } =
    useContext(PlannerContext);

  const collection = collections.find((item) => item.id === id);

  const [title, setTitle] = useState("");
  const [type, setType] = useState("Article");

  if (!collection) return null;

  const handleAddResource = () => {
    if (!title.trim()) return;
    addResource(id, title, type);
    setTitle("");
    setType("Article");
  };

  const total = collection.resources.length;
  const completed = collection.resources.filter(
    (r) => r.status === "Completed"
  ).length;

  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="min-h-screen bg-[#050b08] px-4 sm:px-6 py-10 text-[#E6FFF3] page-enter">

      <div className="max-w-4xl mx-auto">

        <h1 className="text-3xl sm:text-5xl font-bold mb-2">
          {collection.title}
        </h1>
        <p className="text-[#8FBFA5] mb-10">
          {collection.description}
        </p>

        {/* PROGRESS */}
        <div className="bg-[#0f2e21] border border-[#1f3d2e]
                        rounded-xl p-5 mb-10">
          <div className="flex justify-between mb-2 text-sm">
            <span>Progress</span>
            <span>{completed}/{total}</span>
          </div>
          <div className="h-3 bg-[#0b1f16] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#2DCB73] transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* ADD RESOURCE */}
        <div className="bg-[#0f2e21] border border-[#1f3d2e]
                        rounded-2xl p-6 mb-10">
          <h3 className="text-xl font-semibold mb-4">Add Resource</h3>

          <div className="flex flex-col sm:flex-row gap-4">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Resource title"
              className="flex-1 px-4 py-3 rounded-lg bg-[#0b1f16]
                         border border-[#1f3d2e]
                         text-[#E6FFF3] placeholder-[#6FAF93]"
            />

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="px-4 py-3 rounded-lg bg-[#0b1f16]
                         border border-[#1f3d2e]">
              <option>Article</option>
              <option>Video</option>
              <option>PDF</option>
              <option>Notes</option>
              <option>Link</option>
            </select>

            <button
              onClick={handleAddResource}
              className="bg-[#22c55e] hover:bg-[#16a34a]
                         text-black font-semibold px-6 py-3 rounded-lg">
              Add
            </button>
          </div>
        </div>

        {/* RESOURCES */}
        <div className="space-y-5">
          {collection.resources.map((res) => (
            <div
              key={res.id}
              className="bg-[#0f2e21] border border-[#1f3d2e]
                         rounded-2xl p-5 hover:border-[#2DCB73]
                         transition-all">
              <div className="flex justify-between items-center">
                <h4 className="font-semibold">{res.title}</h4>
                <span className={`text-xs px-3 py-1 rounded-full ${
                  res.status === "Completed"
                    ? "bg-[#0b3d26] text-[#6EE7A8]"
                    : "bg-[#3b2f0b] text-[#facc15]"
                }`}>
                  {res.status}
                </span>
              </div>

              <div className="flex gap-4 mt-3 text-sm text-[#8FBFA5]">
                <span>{res.type}</span>
                <button
                  onClick={() => toggleResourceStatus(collection.id, res.id)}
                  className="text-[#2DCB73] hover:underline">
                  Toggle Status
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default CollectionDetails;
