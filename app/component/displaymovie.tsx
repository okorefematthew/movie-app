"use client";
import React, { useState } from "react";
import { useFetchTittleList } from "../Api/ListTitle/List-Title";
import { FiSearch } from "react-icons/fi";
import { useFetchSearchTitle } from "../Api/Search/Search";
import Link from "next/link"; // For linking to details
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { MdOutlineClose } from "react-icons/md";

const HeaderLinks = [
  { Name: "Movies" },
  { Name: "Tv show" },
  { Name: "Celebs" },
  { Name: "New & event" },
  { Name: "Latest" },
];

const DisplayMovie = () => {
  const { data: list, isLoading } = useFetchTittleList();
  const [search, setSearch] = useState("");
  const [showSearch, setshowSearch] = useState(false);
  const { data: searchResults, isLoading: isSearching } =
    useFetchSearchTitle(search);
  const [isOpen, setIsOpen] = useState(false);
  const handleToggle = () => {
    setIsOpen(!isOpen);
  };
  const [headerLinks, setHeaderLinks] = useState<number | null>(null);
  const handleHeaderlinksClick = (index: number) => {
    setHeaderLinks(index);
  };
  if (isLoading)
    return <div className="text-white p-10">Loading movies...</div>;

  return (
    <div className='bg-[url("/image/img-e.png")] min-h-[70vh] w-full bg-no-repeat bg-cover relative'>
      <nav className="flex items-center justify-around py-4 bg-black/70 px-6 backdrop-blur-sm">
        <img src="/image/imbd.png" alt="IMDb Logo" className="w-20" />

        <div className="hidden md:flex gap-6">
          {HeaderLinks.map((item, idx) => (
            <div
              key={idx}
              className="text-white hover:text-yellow-400 cursor-pointer"
            >
              {item.Name}
            </div>
          ))}
        </div>

        <div className="text-white font-bold cursor-pointer flex gap-4">
          WatchList
          <button onClick={() => setshowSearch((prev) => !prev)}>
            <FiSearch color="white" size={20} />
          </button>
          <div className="flex items-center">
            <div className="lg:hidden">
              <button onClick={handleToggle} className="relative z-50 p-2">
                {isOpen ? (
                  <MdOutlineClose size={25} color="#ffffff" />
                ) : (
                  <HiOutlineMenuAlt3 color="#fff" size={25} />
                )}
              </button>
            </div>

            {isOpen && (
              <ul className="absolute top-full left-0 right-0 z-40 px-2 shadow-md py-10 bg-amber-800 text-black h-[100vh] flex flex-col gap-5 text-[18px] w-full cursor-pointer text-center">
                {HeaderLinks?.map((item, idx) => (
                  <li key={idx} className="list-none">
                    <div
                      className={`px-4 py-1 rounded inline-block ${
                        headerLinks === idx ? "bg-[blue] text-black" : ""
                      } hover:bg-[blue] hover:text-white transition duration-300`}
                      onClick={() => {
                        handleHeaderlinksClick(idx);
                        setIsOpen(false); // Close menu on click
                      }}
                    >
                      <h2 className="text-white font-stretch-semi-expanded">
                        {item?.Name}
                      </h2>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </nav>

      {showSearch && (
        <div className="absolute top-[4rem] left-0 right-0 z-50 px-6">
          <div className="bg-white rounded-lg shadow-2xl overflow-hidden max-w-4xl mx-auto">
            <div className="flex items-center p-3 border-b">
              <input
                type="text"
                placeholder="Search Movies Title here..."
                className="w-full outline-none text-black text-lg "
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <FiSearch className="text-gray-500" size={23} />
            </div>
            <div className="max-h-[60vh] overflow-y-auto bg-white">
              {isSearching && (
                <div className="p-4 text-gray-500">Searching...</div>
              )}

              {searchResults?.titles?.map((movie) => (
                <Link
                  href={`/ListDetail/${movie.id}`}
                  key={movie.id}
                  className="flex items-center gap-4 p-3 hover:bg-gray-100 transition-colors border-b "
                >
                  <img
                    src={movie.primaryImage?.url || "/image/placeholder.png"}
                    className="w-12 h-16 object-cover rounded"
                    alt=""
                  />
                  <div>
                    <p className="font-bold text-black">{movie.primaryTitle}</p>
                    <p className="text-xs text-gray-500">
                      {movie.startYear} • {movie.type}
                    </p>
                  </div>
                </Link>
              ))}

              {search &&
                !isSearching &&
                searchResults?.titles?.length === 0 && (
                  <div className="p-4 text-center text-gray-500">
                    No titles found for {search}
                  </div>
                )}
            </div>
          </div>
        </div>
      )}

      <div className="text-center justify-center pt-20 p-6 max-w-2xl mx-auto">
        <h1 className="text-white text-6xl font-bold uppercase">
          What to watch
        </h1>
        <p className="text-white font-serif py-6 leading-relaxed">
          Paul Atreides unites with Chani and the Fremen while seeking revenge
          against the conspirators who destroyed his family.
        </p>
      </div>
    </div>
  );
};

export default DisplayMovie;
