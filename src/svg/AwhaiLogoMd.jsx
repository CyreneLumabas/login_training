import { devBaseImgUrl } from "@/components/helpers/functions-general";
import React from "react";

const AwhaiLogoMd = ({
  width = 45,
  height = 40,
  textClassName = "text-base",
}) => {
  return (
    <>
      <div className="flex items-center justify-between gap-2">
        <img
          src={`${devBaseImgUrl}/logo.svg`}
          alt="Awhai Logo"
          loading="eager"
          fetchPriority="high"
          width={width}
          height={height}
        />
        <h1
          className={`w-50 font-extrabold leading-5 text-black text-lg font-dmsans-bold ${textClassName}`}
        >
          Academy for Wholistic Healing Arts, Inc.
        </h1>
      </div>
    </>
  );
};

export default AwhaiLogoMd;
