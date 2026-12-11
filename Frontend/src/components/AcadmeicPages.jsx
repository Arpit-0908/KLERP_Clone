import React from "react";
import "./CSS/Acadmeics.css";
const AcadmeicPages = () => {
  const errormessage = localStorage.getItem("error");
  return (
    <div className="acadcontainer">
      <div className="acadhead">
        <h4>Report Status</h4>
      </div>
      <div className="acadcontent">
        <p>{errormessage}</p>
      </div>
    </div>
  );
};

export default AcadmeicPages;
