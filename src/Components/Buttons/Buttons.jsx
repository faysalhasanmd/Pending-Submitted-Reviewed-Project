import React from "react";

const Buttons = ({ setToggleStatus, toggleStatus }) => {
  console.log(toggleStatus);
  return (
    <div className="text-right">
      <button
        onClick={() => setToggleStatus("All")}
        className={`common-style rounded-l-[12px] border-1 border-t-0 border-b-0 border-l-0 ${
          toggleStatus === "All" && "!bg-pink-500 !text-white"
        }`}
      >
        All
      </button>
      <button
        onClick={() => setToggleStatus("Pending")}
        className={`common-style border-1 border-t-0 border-b-0 border-l-0 ${
          toggleStatus === "Pending" && "!bg-pink-500 !text-white"
        }`}
      >
        Pending
      </button>
      <button
        onClick={() => setToggleStatus("Submitted")}
        className={`common-style border-1 border-t-0 border-b-0 border-l-0 ${
          toggleStatus === "Submitted" && "!bg-pink-500 !text-white"
        }`}
      >
        Submitted
      </button>
      <button
        onClick={() => setToggleStatus("Reviewed")}
        className={`common-style rounded-r-[12px] border-1 border-t-0 border-b-0 border-r-0 border-l-0 ${
          toggleStatus === "Reviewed" && "!bg-pink-500 !text-white"
        }`}
      >
        Reviewed
      </button>
    </div>
  );
};

export default Buttons;
