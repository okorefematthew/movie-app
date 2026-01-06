"use client";

import React from "react";

import { useFetchImagelist } from "@/app/Api/lmagelist.tsx/imagelist";
import { useParams } from "next/navigation";

const Imagelist = () => {
  const params = useParams();

  const { data: imageData, isLoading } = useFetchImagelist(String(params?.id));

  if (isLoading) return <div>Loading movie details.......</div>;
  return (
    <div>
      <div className="grid grid-cols-4 gap-2">
        {imageData?.images?.map((imgObj, idx) => (
          <div key={idx} className="overflow-hidden rounded border">
            <img
              src={imgObj.url}
              alt={`Gallery ${idx}`}
              className="w-full h-full object-cover hover:scale-110 transition-transform cursor-pointer"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Imagelist;
