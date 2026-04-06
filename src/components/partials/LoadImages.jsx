import React from "react";
import { FaFile, FaUserCircle } from "react-icons/fa";
import { devBaseImgUrl, googleHDViewLink } from "../helpers/functions-general";
import FetchingSpinner from "./spinners/FetchingSpinner";

const LoadImages = ({
  url,
  className,
  count = 0,
  isTableSpinner = false,
  isErrorUserImage = false,
}) => {
  if (!url || url === "") return;
  const [isLoading, setIsLoading] = React.useState(true);
  const [isImageError, setIsImageError] = React.useState(false);
  const isLocalFile = url instanceof File || url instanceof Blob;
  const isLocalImage = isLocalFile && url.type.split("/").includes("image");
  const blobFile = new Blob([url], { type: url.type });
  const urlObjectFile = URL.createObjectURL(blobFile);

  return (
    <>
      {isLoading && (
        <>
          {isTableSpinner ? (
            <div className="bg-gray-300 h-full w-full rounded-md relative loading-bar overflow-hidden z-20"></div>
          ) : (
            <FetchingSpinner />
          )}
        </>
      )}
      <img
        src={
          isLocalImage
            ? urlObjectFile
            : url.id
            ? googleHDViewLink + url.id
            : devBaseImgUrl + "/" + url
        }
        onLoad={({ currentTarget }) => {
          setIsLoading(false);
          setIsImageError(false);
          currentTarget.classList = className;
        }}
        onError={({ currentTarget }) => {
          currentTarget.classList = "hidden";
          //   currentTarget.onerror = null; // prevents looping
          setIsLoading(false);
          setIsImageError(true);
        }}
        alt={`${
          isLocalImage
            ? urlObjectFile
            : url.id
            ? googleHDViewLink + url.id
            : devBaseImgUrl + "/" + url
        }`}
        className={className}
      />
      <div className="absolute top-0 bottom-0 left-0 right-0">
        <div className="flex flex-col gap-4 justify-center items-center h-full">
          {isImageError && isErrorUserImage && (
            <FaUserCircle className="w-full h-full fill-gray-400" />
          )}
          {isImageError && !isErrorUserImage && (
            <FaFile className="text-5xl fill-gray-300" />
          )}
          {isImageError && !isErrorUserImage && (
            <span className="text-xs">File could not preview.</span>
          )}
        </div>
      </div>
    </>
  );
};

export default LoadImages;
