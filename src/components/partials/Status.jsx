import React from "react";

const Status = ({ text = "active" }) => {
  return text === "inactive" ? (
    <span className="inline-flex items-center gap-x-1.5 py-0.5 px-1 rounded-full text-xs font-bold text-gray-400 uppercase">
      {text}
    </span>
  ) : (
    <span className="inline-flex items-center gap-x-1.5 py-0.5 px-1 rounded-full text-xs font-bold text-green-800 uppercase">
      {text}
    </span>
  );
};

export default Status;
