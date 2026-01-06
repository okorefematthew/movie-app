"use client";

import React, { useState } from "react";
import { useFetchListDetails } from "@/app/Api/listDetail/listDetail";
import { useParams } from "next/navigation";
import { useFetchCreditTitle } from "@/app/Api/CreditTitle/creditTitle";
import { useFetchImagelist } from "@/app/Api/lmagelist.tsx/imagelist";
import { useFetchAwardnominationlist } from "@/app/Api/Award/Awardnomination";
import { useFetchSeasonlist } from "@/app/Api/Seasons/Seasons";
import { useFetchParentGuild } from "@/app/Api/Parentguild/parentguild";
import Link from "next/link";
import { useFetchEpisodelist } from "@/app/Api/Episodelist/Episodelist";
// import { useFetchRelationshipForname } from "@/app/Api/Relationship/Relationship";

import { useFetchBoxofficeInfo } from "@/app/Api/BoxOffice/BoxofficeInfo";
import { useFetchCreditCompany } from "@/app/Api/Companycredit/CompanyCredit";
import { useFetchCertificateList } from "@/app/Api/Certificatelist/CertificateList";
import { useFetchAkasTitle } from "@/app/Api/Akas/Akastitle";
import { useFetchReleasedate } from "@/app/Api/ReleaseDate/Releasedate";
import { useFetchFilmography } from "@/app/Api/Filmography/Filmography";
import { useFetchName } from "@/app/Api/Name/Name";

const MovieDetails = () => {
  const params = useParams();
  const movieId = String(params?.id);

  const { data, isLoading, isError, error } = useFetchListDetails(movieId);
  const { data: credit } = useFetchCreditTitle();
  const { data: imageData } = useFetchImagelist(movieId);
  const { data: BoxofficeData } = useFetchBoxofficeInfo(movieId);
  const { data: awardData } = useFetchAwardnominationlist(movieId);
  const { data: seasonData } = useFetchSeasonlist(movieId);
  const [selectedSeason, setSelectedSeason] = useState("1");
  const { data: episodeData, isLoading: episodesLoading } = useFetchEpisodelist(
    movieId,
    selectedSeason
  );

  const { data: guild } = useFetchParentGuild(movieId);
  const { data: NameData } = useFetchName(String(params?.id));
  // const { data: RelationshipData } = useFetchRelationshipForname(movieId);
  const { data: Name } = useFetchName(movieId);
  const { data: CompanyData } = useFetchCreditCompany(movieId);
  const { data: CertificateData } = useFetchCertificateList(movieId);
  const { data: AkasData } = useFetchAkasTitle(movieId);
  const { data: releaseData } = useFetchReleasedate(movieId);
  const { data: FilmographyData } = useFetchFilmography(String(params?.id));
  if (isLoading)
    return (
      <div className="text-center py-20 font-bold">
        Loading movie details...
      </div>
    );
  if (isError)
    return (
      <div className="text-center py-20 text-red-600">
        Error: {(error as Error).message}
      </div>
    );

  const genres = Array.isArray(data?.genres)
    ? data.genres.join(", ")
    : "No genres listed";

  const formatTime = (seconds: number) => {
    if (!seconds) return "N/A";
    return `${Math.floor(seconds / 60)}m`;
  };

  const formatCurrency = (amount?: string, currency: string = "USD") => {
    if (!amount || amount === "0") return "N/A";
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency,
      maximumFractionDigits: 0,
    }).format(Number(amount));
  };

  return (
    <div className="p-2  bg-black">
      <div className="bg-white shadow-lg rounded-lg overflow-hidden border">
        <img
          src={data?.primaryImage?.url || "via.placeholder.com"}
          alt={data?.primaryTitle || "Movie Poster"}
          className="w-full h-[60vh] md:h-[73vh] object-cover"
        />
        <div className="p-6 bg-black text-center text-white">
          <h1 className="text-4xl font-bold mb-2 uppercase tracking-tighter">
            {data?.primaryTitle}
          </h1>
          <p className="text-gray-400 mb-4 italic text-sm">
            {data?.originalTitle}
          </p>
          <div className="space-y-3">
            <div className="flex justify-center gap-4 text-xs font-semibold text-red-500 uppercase">
              <span>{genres}</span>
              <span>•</span>
              <span>{data?.startYear || "2026"}</span>
            </div>
            <p className="max-w-3xl mx-auto text-gray-300 text-sm leading-relaxed">
              {data?.plot}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8 bg ">
        <div className="space-y-8">
          <div className="border p-5 bg-amber-600 rounded-xl shadow-sm">
            <h2 className="text-lg font-black mb-4 border-b pb-2 uppercase tracking-widest">
              Cast & Credits
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {credit?.credits?.slice(0, 8).map((item, idx) => (
                <div
                  key={item.name?.id || idx}
                  className="border-b border-gray-50 pb-2"
                >
                  <p className="font-bold text-xs text-gray-900">
                    {item.name?.displayName}
                  </p>
                  <p className="text-[10px] text-gray-400 uppercase">
                    {item.category}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border p-5 bg-amber-600 rounded-xl shadow-sm">
            <h2 className="text-lg font-black mb-4 border-b pb-2 uppercase tracking-widest text-red-700">
              Box Office
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-gray-400 uppercase">
                  Worldwide
                </span>
                <span className="font-black text-green-600">
                  {formatCurrency(
                    BoxofficeData?.worldwideGross?.amount,
                    BoxofficeData?.worldwideGross?.currency
                  )}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-gray-400 uppercase">
                  Budget
                </span>
                <span className="font-bold text-gray-700">
                  {formatCurrency(
                    BoxofficeData?.productionBudget?.amount,
                    BoxofficeData?.productionBudget?.currency
                  )}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-gray-400 uppercase">
                  Opening
                </span>
                <span className="text-xs font-semibold">
                  {formatCurrency(
                    BoxofficeData?.openingWeekendGross?.gross?.amount,
                    BoxofficeData?.openingWeekendGross?.gross?.currency
                  )}
                </span>
              </div>
            </div>
          </div>

          <div className="border p-5 bg-amber-600 rounded-xl shadow-sm">
            <h2 className="text-lg font-black mb-4 border-b pb-2 uppercase tracking-widest">
              Awards
            </h2>
            <div className="space-y-3">
              {awardData?.awardNominations?.slice(0, 4).map((nom, idx) => (
                <div key={idx} className="text-[11px] leading-snug">
                  <span className="font-black text-red-800 uppercase block">
                    {nom.event.name}
                  </span>
                  <span className="text-gray-600">{nom.text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="">
            <div className="border p-5 bg-white rounded-xl shadow-sm mt-8">
              <h2 className="text-lg font-black mb-4 border-b pb-2 uppercase tracking-widest text-gray-800">
                <h1 className="text-center"> Regional Titles (AKA)</h1>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {AkasData?.akas?.map((aka, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col border-b border-gray-50 pb-2"
                  >
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
                      {aka.country?.name || "Original"}{" "}
                      {aka.attributes?.length ? `(${aka.attributes[0]})` : ""}
                    </span>
                    <span className="text-sm font-semibold text-gray-800">
                      {aka.text}
                    </span>
                  </div>
                )) || (
                  <p className="text-xs text-gray-400 italic">
                    No alternative titles found.
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="border p-5 bg-amber-300 rounded-xl shadow-sm mt-8">
            <h2 className="text-lg font-black mb-4 border-b pb-2 uppercase tracking-widest text-gray-800">
              <h1 className="text-center">Age Ratings / Certificates</h1>
            </h2>
            <div className="flex flex-wrap gap-3">
              {CertificateData?.certificates?.map((cert, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 border px-3 py-1.5 rounded-md bg-gray-50"
                >
                  <span className="text-[10px] font-bold text-gray-400 uppercase">
                    {cert.country.code}
                  </span>
                  <span className="font-black text-sm text-red-700">
                    {cert.rating}
                  </span>
                  {cert.attributes?.[0] && (
                    <span className="text-[9px] text-gray-500 italic">
                      ({cert.attributes[0]})
                    </span>
                  )}
                </div>
              )) || (
                <p className="text-xs text-gray-400">
                  No certificate data available.
                </p>
              )}
            </div>
          </div>
        </div>
        <div className="lg:col-span-2 space-y-8 ">
          <div className="border-2 p-6 rounded-xl shadow-md bg-amber-600">
            <div className="flex flex-col md:flex-row justify-between items-center border-b pb-4 mb-6 gap-4">
              <h2 className="text-2xl font-black uppercase tracking-tighter">
                Episodes
              </h2>
              <div className="flex flex-wrap justify-center gap-2">
                {seasonData?.seasons?.map((s) => (
                  <button
                    key={s.season}
                    onClick={() => setSelectedSeason(s.season)}
                    className={`px-4 py-1 rounded-md text-[10px] font-black transition-all ${
                      selectedSeason === s.season
                        ? "bg-red-700 text-white shadow-lg scale-110"
                        : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                    }`}
                  >
                    S{s.season}
                  </button>
                ))}
              </div>
            </div>

            {episodesLoading ? (
              <div className="text-center py-20 animate-pulse text-gray-400 font-bold uppercase italic">
                Syncing Season {selectedSeason}...
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 max-h-[700px] overflow-y-auto pr-2 custom-scrollbar">
                {episodeData?.episodes?.map((ep) => (
                  <Link
                    href={`/WatchEpisode/${movieId}?season=${selectedSeason}&episode=${ep.episodeNumber}`}
                    key={ep.id}
                    className="flex gap-4 border p-3 rounded-lg hover:border-red-700 hover:shadow-xl transition-all bg-gray-50 group"
                  >
                    <div className="relative flex-shrink-0 w-32 h-20">
                      <img
                        src={ep.primaryImage?.url || "via.placeholder.com"}
                        alt={ep.title}
                        className="w-full h-full object-cover rounded shadow-sm"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-[10px] font-bold text-white uppercase border border-white px-2 py-1">
                          Play
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col justify-center overflow-hidden">
                      <h3 className="font-black text-xs truncate group-hover:text-red-700 uppercase">
                        {ep.episodeNumber}. {ep.title}
                      </h3>
                      <div className="text-[9px] text-gray-400 mt-1 font-bold">
                        <span>{formatTime(ep.runtimeSeconds)}</span>
                        <span>{ep.releaseDate?.year || "2026"}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="border p-5  rounded-xl shadow-sm bg-amber-300">
            <h2 className="text-center font-black text-white mb-6 uppercase border-b pb-2 tracking-widest  text-[1.5rem]">
              Gallery
            </h2>
            <div className="grid grid-cols-3 gap-2">
              {imageData?.images?.slice(0, 12).map((img, idx) => (
                <img
                  key={idx}
                  src={img.url}
                  className="w-full h-50 object-cover rounded hover:scale-105 transition cursor-zoom-in cursor-pointer"
                  alt="Media"
                />
              ))}
            </div>
          </div>
          <div className="">
            <div className="border p-5 bg-amber-300 rounded-xl shadow-sm mt-8">
              <h2 className="text-lg font-black mb-4 border-b pb-2 uppercase tracking-widest text-gray-800">
                Global Release Dates (2026)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {releaseData?.releaseDates?.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center border-b border-gray-50 pb-2"
                  >
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold text-red-700 uppercase">
                        {item.country.name}
                      </span>
                      <span className="text-xs font-semibold text-gray-800">
                        {/* Formatting the DateDetails object */}
                        {item.releaseDate.year}-
                        {String(item.releaseDate.month).padStart(2, "0")}-
                        {String(item.releaseDate.day).padStart(2, "0")}
                      </span>
                    </div>
                    {item.attributes?.[0] && (
                      <span className="text-[9px] bg-gray-100 px-1.5 py-0.5 rounded text-gray-500 italic">
                        {item.attributes[0]}
                      </span>
                    )}
                  </div>
                )) || (
                  <p className="text-xs text-gray-400 italic">
                    No release date data found.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
