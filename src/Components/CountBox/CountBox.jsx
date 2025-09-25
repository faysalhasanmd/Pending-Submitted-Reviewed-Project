import React from "react";

const CountBox = ({ initial }) => {
  const pendingData = initial.filter((element) => element.status === "Pending");
  const reviewedData = initial.filter(
    (element) => element.status === "Reviewed"
  );
  const submittedData = initial.filter(
    (element) => element.status === "Submitted"
  );

  return (
    <div className="h-[220px] grid grid-cols-3 gap-4 text-white">
      <div className="bg-blue-600 text-4xl flex flex-col items-center justify-center rounded-2xl">
        <h1>Pending</h1>
        <p>{pendingData.length}</p>
      </div>
      <div className="h-[220px] bg-purple-500 text-4xl flex flex-col items-center justify-center rounded-2xl">
        <h1>Submitted</h1>
        <p>{submittedData.length}</p>
      </div>
      <div className="h-[220px] bg-pink-500 text-4xl flex flex-col items-center justify-center rounded-2xl">
        <h1>Reviewed</h1>
        <p>{reviewedData.length}</p>
      </div>
    </div>
  );
};

export default CountBox;
