import React from "react";

const Card = ({ filterData, initial, setInitial }) => {
  const cardClick = (p) => {
    const expectedData = initial.find((singleVal) => {
      return singleVal.ticketId === p.ticketId;
    });
    console.log(expectedData);
    if (expectedData.status === "Pending") {
      expectedData.status = "Submitted";
    } else if (expectedData.status === "Submitted") {
      expectedData.status = "Reviewed";
    }
    const currentData = initial.filter((singleVal) => {
      return singleVal.ticketId !== p.ticketId;
    });
    console.log(expectedData, currentData);

    setInitial([...currentData, expectedData]);
  };

  return (
    <div className="grid grid-cols-3 gap-3.5 mt-5">
      {filterData.map((data, ind) => {
        return (
          <div
            onClick={() => cardClick(data)}
            key={ind}
            className="shadow-md rounded-md bg-slate-100 cursor-pointer p-4"
          >
            <div className="">
              <img
                className="w-[80px] h-[80px] rounded-full "
                src={data.userImg}
                alt=""
              />
            </div>
            <div>
              <h3 className="text-2xl font-bold">{data.requestedBy}</h3>
              <div className="flex justify-between items-center">
                <h3 className="text-[18px] font-semibold">{data.subject}</h3>
                <div className="flex gap-2">
                  <p
                    className={`shadow font-semibold rounded-[8px] p-2
                    ${
                      data.priority === "High"
                        ? "text-red-500 bg-red-200"
                        : data.priority === "Medium"
                        ? "text-yellow-500 bg-yellow-200"
                        : "text-green-500 bg-green-100"
                    }`}
                  >
                    {data.priority}
                  </p>
                  {/* ------------ */}
                  <p
                    className={`shadow font-semibold rounded-[8px] p-2
                    ${
                      data.status === "Pending"
                        ? "text-red-500 bg-red-200"
                        : data.status === "Reviewed"
                        ? "text-yellow-500 bg-yellow-200"
                        : "text-green-500 bg-green-100"
                    }`}
                  >
                    {data.status}
                  </p>
                </div>
              </div>
              <p className="text-gray-700">{data.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Card;
