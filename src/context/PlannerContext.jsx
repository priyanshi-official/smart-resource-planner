import { createContext, useState, useEffect } from "react";

export const PlannerContext = createContext();


const PlannerProvider = ({ children }) => {
  const [collections, setCollections] = useState(() => {
    const storedData = localStorage.getItem("collections");
    return storedData ? JSON.parse(storedData) : [];
  });


  const addCollection = (title, description) => {
    const newCollection = {
      id: Date.now().toString(),
      title,
      description,
      resources: [],
    };

    setCollections((prev) => [...prev, newCollection]);
  };


  const deleteCollection = (id) => {
    setCollections((prev) => prev.filter((collection) => collection.id !== id));
  };


  const addResource = (collectionId, title, type) => {
    setCollections((prev) =>
      prev.map((collection) =>
        collection.id === collectionId
          ? {
              ...collection,
              resources: [
                ...collection.resources,
                {
                  id: Date.now().toString(),
                  title,
                  type,
                  status: "Planned",
                },
              ],
            }
          : collection,
      ),
    );
  };


  /* Toggle */
  const toggleResourceStatus = (collectionId, resourceId) => {
    setCollections((prev) =>
      prev.map((collection) =>
        collection.id === collectionId
          ? {
              ...collection,
              resources: collection.resources.map((resource) =>
                resource.id === resourceId
                  ? {
                      ...resource,
                      status:
                        resource.status === "Planned" ? "Completed" : "Planned",
                    }
                  : resource,
              ),
            }
          : collection,
      ),
    );
  };


  useEffect(() => {
    localStorage.setItem("collections", JSON.stringify(collections));
  }, [collections]);

  return (
    <PlannerContext.Provider
      value={{ collections, addCollection, deleteCollection, addResource, toggleResourceStatus, }}
    >
      {children}
    </PlannerContext.Provider>
  );
};

export default PlannerProvider;
