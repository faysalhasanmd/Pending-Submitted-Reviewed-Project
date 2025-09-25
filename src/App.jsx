import "./App.css";
import Footer from "./Components/Footer/Footer";
import Navbar from "./Components/Navbar/Navbar";
import Functionality from "./Components/MainComponent/Functionality";
import { Suspense, useState } from "react";

const fetchData = async () => {
  const res = await fetch("/data.json");
  return res.json();
};

const fetchDataResponse = fetchData();
function App() {
  const [toggleStatus, setToggleStatus] = useState("All");
  console.log(toggleStatus);
  return (
    <>
      <Navbar></Navbar>
      <Suspense fallback="Loading...">
        <Functionality
          toggleStatus={toggleStatus}
          setToggleStatus={setToggleStatus}
          fetchDataResponse={fetchDataResponse}
        ></Functionality>
      </Suspense>
      <Footer></Footer>
    </>
  );
}

export default App;
