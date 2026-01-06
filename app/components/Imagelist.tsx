import React from "react";
import { IoCloseOutline } from "react-icons/io5";
import { useFetchImagelist } from "../Api/lmagelist.tsx/imagelist";

interface prop {
  setShowImagelistModal: React.Dispatch<React.SetStateAction<boolean>>;
  listId: string;
}
const ImagelistModal = ({ setShowImagelistModal, listId }: prop) => {
  const {
    data: lmage,
    isLoading,
    isError,
    error,
  } = useFetchImagelist(String(listId));
  // console.log(Image)
  // console.log

  if (isLoading)
    return <div className="text-white p-10">Loading movies...</div>;
  if (isError)
    return (
      <div className="text-red-500 p-10">Error: {(error as Error).message}</div>
    );
  return (
    <div className="fixed inset-0 z-50 flex  bg-blackfixed   bg-opacity-50  justify-center items-center border-2 border-[#777575] bg-[#010922] w-full max-w-md p-6 rounded-lg shadow-xl text-white ">
      <button
        onClick={() => setShowImagelistModal(false)}
        className="absolute top-4 right-4 z-50 transition-transform hover:scale-110"
      >
        <IoCloseOutline
          size={32}
          className="text-white bg-black/40 rounded-full p-1 hover:bg-red-600"
        />
      </button>
      <div className="text-white">
        <p>{}</p>
      </div>
    </div>
  );
};

export default ImagelistModal;
