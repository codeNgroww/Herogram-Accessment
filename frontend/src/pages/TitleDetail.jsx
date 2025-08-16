// frontend/src/pages/TitleDetail.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getTitle, getReferences } from "../api/apiService";
import PaintingGenerator from "../components/PaintingGenerator";

const TitleDetail = () => {
  const { id } = useParams();
  const [title, setTitle] = useState(null);
  const [references, setReferences] = useState([]);

  useEffect(() => {
    getTitle(id)
      .then((res) => setTitle(res.data))
      .catch((err) => console.error("Failed to fetch title", err));

    getReferences(id)
      .then((res) => setReferences(res.data))
      .catch((err) => console.error("Failed to fetch references", err));
  }, [id]);

  if (!title) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-2">{title.title}</h2>
      <p className="text-gray-700 mb-4">{title.instructions}</p>

      <h3 className="text-xl font-semibold mb-2">References</h3>
      {references.length > 0 ? (
        <div className="grid grid-cols-3 gap-4 mb-6">
          {references.map((ref) => (
            <img
              key={ref._id}
              src={ref.imageUrl}
              alt="Reference"
              className="w-full h-32 object-cover rounded-lg border"
            />
          ))}
        </div>
      ) : (
        <p className="text-gray-500 mb-6">No references added yet.</p>
      )}

      <h3 className="text-xl font-semibold mb-2">Paintings</h3>
      <PaintingGenerator titleId={id} />
    </div>
  );
};

export default TitleDetail;
