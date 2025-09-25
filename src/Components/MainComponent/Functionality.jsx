import React, { use, useState } from "react";
import CountBox from "../CountBox/CountBox";
import Card from "../Card/Card";
import Buttons from "../Buttons/Buttons";

const Functionality = ({
  setToggleStatus,
  toggleStatus,
  fetchDataResponse,
}) => {
  const initialData = use(fetchDataResponse);
  const [initial, setInitial] = useState(initialData);
  const filterData =
    toggleStatus === "All"
      ? initial
      : initial.filter((singleData) => singleData.status === toggleStatus);
  console.log(filterData);
  return (
    <div className="w-[1200px] mx-auto mb-3">
      <CountBox initial={initial}></CountBox>
      {/* btn-----------------------btn */}

      <Buttons
        toggleStatus={toggleStatus}
        setToggleStatus={setToggleStatus}
      ></Buttons>
      <Card
        initial={initial}
        setInitial={setInitial}
        filterData={filterData}
      ></Card>
    </div>
  );
};

export default Functionality;
