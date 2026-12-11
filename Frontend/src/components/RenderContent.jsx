import React, { useEffect, useState } from "react";
import Dashboard from "./SubPages/Dashboard";
import CGPA_page from "./SubPages/CGPA_page";
import Attendancelogin from "./Attendancelogin";
import SchedulerSelect from "./SchedulerSelect";
import ExcelUpload from "../ExcelUpload";
import AcadmeicPages from "./AcadmeicPages";
import HallTickets from "./HallTickets";

const Loader = () => {
  return <span className="loader">Loading...</span>;
};

const RenderContent = ({
  activeTab,
  loading,
  setActiveTab,
  setactivesublist,
}) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    setactivesublist(null);
  }, [activeTab]);

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <>
          <ExcelUpload setData={setData} filename="CGPA_data.xlsx" />
          {(() => {
            switch (activeTab) {
              case "Attendance":
                return <Attendancelogin setActiveTab={setActiveTab} />;
              case "CGPA":
                return <CGPA_page setActiveTab={setActiveTab} />;
              case "Assignments":
              case "Handout":
              case "Material":
              case "Internals":
              case "exam-result":
                return <SchedulerSelect data={data} />;
              case "regular-course":
              case "betterment-course":
              case "fail-recourse":
              case "detain-course":
              case "certificate-course":
                return <AcadmeicPages />;
              case "HallTicket":
                return <HallTickets />;
              default:
                return <Dashboard />;
            }
          })()}
        </>
      )}
    </>
  );
};

export default RenderContent;
