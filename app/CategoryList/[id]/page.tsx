"use client";
import React, { useState } from "react"; // Added useState
import { useFetchCategoryDetaillist } from "@/app/Api/CategoryDetaillist/Categorydetail";
import { useParams, useRouter } from "next/navigation"; // Added useRouter for navigation
import { useFetchCertificateList } from "@/app/Api/Certificatelist/CertificateList";
import { useFetchReleasedate } from "@/app/Api/ReleaseDate/Releasedate";

const Categorylist = () => {
  const params = useParams();
  const router = useRouter();

  const [selectedId, setSelectedId] = useState(String(params?.id || ""));
  const { data: DatereleaseData } = useFetchReleasedate(String(params?.id));
  const { data: categoryData, isLoading } = useFetchCategoryDetaillist(
    String(params?.id)
  );
  const { data: CertificateData } = useFetchCertificateList(String(params?.id));
  const handleSelectChange = (id: string) => {
    setSelectedId(id);
    if (id) {
      router.push(`/CategoryList/${id}`);
    }
  };

  if (isLoading)
    return (
      <div className="p-10 text-white bg-black">Loading categories........</div>
    );

  return (
    <div className="bg-black min-h-screen">
      <div className="flex justify-center p-4 bg-zinc-900">
        <select
          className="bg-zinc-800 text-white p-2 rounded border border-zinc-700 font-light w-64"
          value={selectedId}
          onChange={(e) => handleSelectChange(e.target.value)}
        >
          <option value="">All Categories Interest List</option>

          {categoryData?.similarInterests?.map((interest) => (
            <option value={interest.id} key={interest.id}>
              {interest.name}
            </option>
          ))}
        </select>
      </div>
      <div className="p-10 text-white">
        {categoryData?.primaryImage?.url && (
          <img
            src={categoryData.primaryImage.url}
            alt={categoryData.name}
            className="mt-1 rounded-lg w-full "
          />
        )}
        <h1 className="text-3xl font-bold text-center py-2.5">
          <h1 className="mask-radial-from-neutral-800">{categoryData?.name}</h1>
        </h1>
        <p className="mt-4 text-white font-stretch-condensed">
          {categoryData?.description}
        </p>
      </div>
      <div className="border p-5 bg-white rounded-xl shadow-sm mt-8">
        <h2 className="text-lg font-black mb-4 border-b pb-2 uppercase tracking-widest text-gray-800">
          Age Ratings / Certificates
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
  );
};

export default Categorylist;
