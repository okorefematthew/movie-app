"use client";
import React from "react";
import { IoCloseOutline } from "react-icons/io5";
import { useFetchVideoDetails } from "@/app/Api/ListvideoDetail/ListvideoDetail";

interface prop {
  setShowWatchtrailerModal: React.Dispatch<React.SetStateAction<boolean>>;
  trailerId: string; // This should be the movie ID or video ID
}

const WatchtrailerModal = ({ setShowWatchtrailerModal, trailerId }: prop) => {
  const { data, isLoading, isError, error } = useFetchVideoDetails(
    String(trailerId)
  );

  if (isLoading)
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-white"></div>
      </div>
    );

  const videoList = data?.videos || [];

  // Helper function to build the correct embed URL for 2026 players
  const getEmbedUrl = (videoId: string) => {
    // 1. Check if it's an IMDb video (usually starts with "vi")
    if (videoId.startsWith("vi")) {
      return `www.imdb.com{videoId}`;
    }
    // 2. Fallback to YouTube embed (assuming the ID is a YT ID)
    return `www.youtube.com{videoId}?autoplay=1`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-5xl bg-[#1a1a1a] rounded-xl overflow-hidden shadow-2xl border border-white/10 max-h-[90vh] overflow-y-auto">
        <button
          onClick={() => setShowWatchtrailerModal(false)}
          className="absolute top-4 right-4 z-50 transition-transform hover:scale-110"
        >
          <IoCloseOutline
            size={32}
            className="text-white bg-black/40 rounded-full p-1 hover:bg-red-600"
          />
        </button>

        <div className="p-0">
          {isError ? (
            <div className="p-20 text-center text-red-400">
              Error: {(error as Error).message}
            </div>
          ) : videoList.length > 0 ? (
            <div className="w-full">
              {videoList.slice(0, 1).map((item) => (
                <div key={item.id} className="w-full">
                  <div className="aspect-video w-full bg-black">
                    <iframe
                      className="w-full h-full"
                      src={getEmbedUrl(item.id)}
                      title={item.name}
                      allowFullScreen
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    />
                  </div>
                  <div className="p-6 text-white bg-gradient-to-b from-[#1a1a1a] to-black">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="bg-yellow-500 text-black text-[10px] font-black px-2 py-0.5 rounded uppercase">
                        {item.type || "Trailer"}
                      </span>
                      <span className="text-gray-500 text-xs font-bold uppercase tracking-tighter">
                        {/* {item.contentType?.displayName || "Official Video"} */}
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold tracking-tight">
                      {item.name}
                    </h2>
                    <p className="text-gray-400 mt-2 text-sm leading-relaxed max-w-2xl">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-20 text-center text-gray-400">
              No trailers found for this title.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WatchtrailerModal;
