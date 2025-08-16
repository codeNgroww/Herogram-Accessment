import React, { useEffect, useState, useCallback } from "react";
import { generatePaintings, getPaintings } from "../api/apiService";

const PaintingGenerator = ({ titleId }) => {
  const [paintings, setPaintings] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState(null);

  // Fetch paintings with automatic refresh
  const fetchPaintings = useCallback(async () => {
    try {
      const response = await getPaintings(titleId);
      setPaintings(response.data.paintings || []);
    } catch (err) {
      console.error("Failed to fetch paintings:", err);
      setError("Failed to fetch paintings");
    }
  }, [titleId]);

  // Initial fetch and setup polling
  useEffect(() => {
    fetchPaintings();
    
    // Set up polling every 2 seconds to get real-time updates
    const interval = setInterval(fetchPaintings, 2000);
    
    return () => clearInterval(interval);
  }, [fetchPaintings]);

  const handleGenerate = async () => {
    if (isGenerating) return;
    
    setIsGenerating(true);
    setError(null);
    
    try {
      await generatePaintings(titleId, 5);
      // Fetch updated paintings immediately after starting generation
      await fetchPaintings();
    } catch (err) {
      console.error("Failed to generate paintings:", err);
      setError("Failed to generate paintings");
    } finally {
      setIsGenerating(false);
    }
  };

  const getStatusDisplay = (status) => {
    switch (status) {
      case 'creating_prompt':
        return { text: 'Creating Prompt', progress: 25, color: 'bg-blue-500' };
      case 'prompt_created':
        return { text: 'Prompt Ready', progress: 50, color: 'bg-green-500' };
      case 'creating_image':
        return { text: 'Generating Image', progress: 75, color: 'bg-yellow-500' };
      case 'completed':
        return { text: 'Completed', progress: 100, color: 'bg-green-600' };
      case 'failed':
        return { text: 'Failed', progress: 100, color: 'bg-red-500' };
      default:
        return { text: 'Pending', progress: 0, color: 'bg-gray-400' };
    }
  };

  const getProgressBar = (status) => {
    const statusInfo = getStatusDisplay(status);
    
    if (status === 'completed') {
      return (
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className={`h-2 rounded-full ${statusInfo.color}`} style={{ width: '100%' }}></div>
        </div>
      );
    }
    
    if (status === 'failed') {
      return (
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className={`h-2 rounded-full ${statusInfo.color}`} style={{ width: '100%' }}></div>
        </div>
      );
    }
    
    return (
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div className={`h-2 rounded-full ${statusInfo.color} transition-all duration-500`} style={{ width: `${statusInfo.progress}%` }}></div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold">Paintings</h3>
        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            isGenerating
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          {isGenerating ? 'Generating...' : 'Generate Paintings'}
        </button>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {paintings.length === 0 && !isGenerating && (
        <p className="text-gray-500 text-center py-8">
          No paintings generated yet. Click "Generate Paintings" to get started.
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {paintings.map((painting) => {
          const statusInfo = getStatusDisplay(painting.status);
          
          return (
            <div key={painting.id} className="border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="space-y-3">
                {/* Status and Progress */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className={`text-sm font-medium px-2 py-1 rounded-full ${
                      statusInfo.color === 'bg-green-600' ? 'bg-green-100 text-green-800' :
                      statusInfo.color === 'bg-red-500' ? 'bg-red-100 text-red-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {statusInfo.text}
                    </span>
                    {painting.status === 'completed' && (
                      <span className="text-green-600 text-2xl">✓</span>
                    )}
                    {painting.status === 'failed' && (
                      <span className="text-red-600 text-2xl">✗</span>
                    )}
                  </div>
                  
                  {getProgressBar(painting.status)}
                </div>

                {/* Painting Content */}
                {painting.status === 'completed' && painting.image_url && (
                  <div className="aspect-square overflow-hidden rounded-lg">
                    <img
                      src={painting.image_url}
                      alt="Generated painting"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {painting.status === 'failed' && (
                  <div className="bg-red-50 border border-red-200 rounded p-3">
                    <p className="text-red-700 text-sm">
                      {painting.error_message || 'Generation failed'}
                    </p>
                  </div>
                )}

                {/* Painting Details */}
                {painting.summary && (
                  <div className="text-sm text-gray-600">
                    <p className="font-medium text-gray-800 mb-1">Summary:</p>
                    <p>{painting.summary}</p>
                  </div>
                )}

                {/* Timestamp */}
                <div className="text-xs text-gray-400">
                  {new Date(painting.created_at).toLocaleString()}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Loading Placeholders */}
      {isGenerating && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(5)].map((_, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4 shadow-sm animate-pulse">
              <div className="space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="h-6 bg-gray-200 rounded-full w-24"></div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2"></div>
                </div>
                <div className="aspect-square bg-gray-200 rounded-lg"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </div>
                <div className="h-3 bg-gray-200 rounded w-20"></div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PaintingGenerator;
