// frontend/src/components/PaintingCard.jsx
import React from "react";

const PaintingCard = ({ painting }) => {
  const renderContent = () => {
    switch (painting.status) {
      case "pending":
        return (
          <>
            <p className="text-gray-500">Waiting to start…</p>
            <progress className="w-full" value="0" max="100" />
          </>
        );

      case "creating_prompt":
        return (
          <>
            <p className="text-blue-600">Creating prompt…</p>
            <progress className="w-full" value="30" max="100" />
          </>
        );

      case "creating_image":
        return (
          <>
            <p className="text-purple-600">Generating image…</p>
            <progress className="w-full" value="70" max="100" />
          </>
        );

      case "done":
        return (
          <>
            {painting.imageUrl ? (
              <img
                src={painting.imageUrl}
                alt="Generated painting"
                className="w-full h-48 object-cover rounded-lg"
              />
            ) : (
              <p className="text-green-600">Completed ✅</p>
            )}
          </>
        );

      case "failed":
        return <p className="text-red-600">❌ Failed to generate</p>;

      default:
        return <p className="text-gray-400">Unknown status</p>;
    }
  };

  return (
    <div className="border rounded-xl shadow-md p-4 flex flex-col items-center gap-2">
      <h4 className="font-semibold text-lg">Painting {painting.id}</h4>
      {renderContent()}
    </div>
  );
};

export default PaintingCard;
