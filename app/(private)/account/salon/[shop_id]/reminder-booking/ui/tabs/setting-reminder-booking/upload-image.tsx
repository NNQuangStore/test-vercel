import React, { useState } from "react";
import { UploadOutlined } from "@ant-design/icons";
import Image from "next/image";

interface UploadImgProps {
  imageUrl?: string | null;
}

const UploadImg: React.FC<UploadImgProps> = ({ imageUrl }) => {
  return (
    <div className="w-52 h-60 border-dashed border-2 border-gray-300 p-6 text-center rounded-lg cursor-pointer bg-gray-100 hover:border-gray-400 transition duration-300">
      {imageUrl ? (
        <div className="flex flex-col items-center justify-center h-full">
          <Image
            src={imageUrl}
            alt="Uploaded"
            className="w-40 h-40 object-cover rounded-lg"
          />
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-full">
          <UploadOutlined className="text-4xl text-gray-500 mb-4" />
          <p className="text-lg text-gray-700">
            Drag your banner here to start uploading.
          </p>
          <p className="text-sm text-gray-500 mb-4">OR</p>
          <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition duration-300">
            Choose Image
          </button>
        </div>
      )}
    </div>
  );
};

export default UploadImg;
