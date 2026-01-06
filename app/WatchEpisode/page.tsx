"use client";
import React from "react";
import { useParams, useRouter } from "next/navigation";

import { HiMiniArrowLongLeft } from "react-icons/hi2";

const WatchEpisode = () => {
  const params = useParams();
  const router = useRouter();
  const episodeId = String(params?.id);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* Header / Back Button */}
      <div className="p-4 flex items-center gap-4 bg-zinc-900">
        <button
          onClick={() => router.back()}
          className="text-sm bg-zinc-800 hover:bg-zinc-700 px-4 py-2 rounded-md transition"
        >
          <HiMiniArrowLongLeft size={25} />
        </button>
        <h1 className="text-lg font-bold">Streaming Episode: {episodeId}</h1>
      </div>

      <div className="flex-grow flex items-center justify-center p-2 md:p-10">
        <div className="w-full max-w-6xl aspect-video bg-zinc-900 rounded-xl overflow-hidden shadow-2xl border border-zinc-800">
          <iframe
            src={`vidsrc.to{episodeId}`}
            className="w-full h-full"
            allowFullScreen
            frameBorder="0"
            scrolling="no"
            allow="autoplay; encrypted-media"
          ></iframe>
        </div>
      </div>

      <div className="p-8 text-center text-zinc-500 text-sm">
        <p></p>
        <p className="mt-2">© 2026 MovieStream Platform</p>
      </div>
    </div>
  );
};

export default WatchEpisode;
