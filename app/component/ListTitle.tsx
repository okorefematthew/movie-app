"use client";
import React, { useState } from "react";
import { useFetchTittleList } from "../Api/ListTitle/List-Title";
import Link from "next/link";
import WatchtrailerModal from "../components/Watchtrailer";
import { useFetchListinterestCategory } from "../Api/Listinterest.ts/Listcategoryinterest";
import { useRouter } from "next/router";

const ListTitle = () => {
  const { data: list, isLoading, isError, error } = useFetchTittleList();
  const { data: category } = useFetchListinterestCategory();
  const [categorylist, setCategorylist] = useState("");

  const [showConfirmationModal, setshowConfirmationModal] = useState(false);
  const [showWatchtrailerModal, setShowWatchtrailerModal] = useState(false);
  const [trailerId, setTrailerId] = useState("");
  const handleCloseWatchtrailerModal = () => {
    setShowWatchtrailerModal(false);
  };

  if (isLoading)
    return <div className="text-white p-10">Loading movies...</div>;
  if (isError)
    return (
      <div className="text-red-500 p-10">Error: {(error as Error).message}</div>
    );

  return (
    <div className="">
      <div className="flex justify-center p-4 bg-zinc-900">
        <div className="flex justify-center p-4 bg-zinc-900">
          <div className="relative group">
            <button className="bg-zinc-800 text-white p-2 px-6 rounded border border-zinc-700 font-light flex items-center gap-2 hover:bg-zinc-700 transition-colors">
              All Categories Interest List <span className="text-xs">▼</span>
            </button>

            <div className="absolute hidden group-hover:block z-50 mt-1 w-64 bg-zinc-800 border border-zinc-700 rounded shadow-2xl max-h-[70vh] overflow-y-auto">
              {category?.categories?.map((cat, catIdx) => (
                <div
                  key={catIdx}
                  className="border-b border-zinc-700/50 last:border-0"
                >
                  <div className="bg-zinc-900/80 px-4 py-1.5 text-[10px] font-black text-blue-400 uppercase tracking-widest">
                    {cat.category}
                  </div>

                  {cat.interests.map((interest) => (
                    <Link
                      key={interest.id}
                      href={`/CategoryList/${interest.id}`}
                      className="block px-4 py-2 text-sm text-zinc-200 hover:bg-blue-600 hover:text-white transition-all"
                    >
                      {interest.name}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex px-10 space-x-3 text-white py-4 bg-black text-center justify-center "></div>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 px-10 pt-8 bg-black   ">
        {list?.titles?.map((movie) => (
          <div
            key={movie.id}
            className="bg-zinc-900 rounded-lg overflow-hidden shadow-lg border border-zinc-800 hover:scale-90 transition-transform"
          >
            <Link href={`/ListDetail/${movie?.id}`}>
              {movie.primaryImage && (
                <img
                  src={movie.primaryImage.url}
                  alt={movie.primaryTitle}
                  className="w-full h-70 object-cover"
                />
              )}
              <div className="p-4">
                <h3 className="text-white font-bold truncate text-center justify-center ">
                  {movie.primaryTitle}
                </h3>
                <div className="flex justify-between items-center mt-2 ">
                  <span className="text-yellow-400 text-sm">
                    ★ {movie.rating?.aggregateRating || "N/A"}
                  </span>
                  <span className="text-white text-xs">{movie.startYear}</span>
                </div>
              </div>
            </Link>
            <div className="text-center text-white flex  justify-center hover:text-amber-500 py-5 ">
              <button
                className="flex px-2 gap-1 bg-[#170790] rounded items-center justify-items-center hover:bg-red-700 transition-colors"
                onClick={() => {
                  setTrailerId(movie?.id);
                  setShowWatchtrailerModal(true);
                }}
              >
                <img src="/image/imag.png" alt="Play" className="w-5 h-4 " />
                <h1 className="font-extralight mt-1 text-white">
                  watch trailer
                </h1>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div>
        {showWatchtrailerModal && (
          <WatchtrailerModal
            setShowWatchtrailerModal={setShowWatchtrailerModal}
            trailerId={trailerId}
          />
        )}
      </div>
    </div>
  );
};

export default ListTitle;
