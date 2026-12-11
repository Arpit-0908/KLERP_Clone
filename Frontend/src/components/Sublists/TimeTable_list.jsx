import React from "react";

const TimeTable_list = ({ setActiveTab }) => {
  return (
    <>
      <tr
        className="sublist"
        onClick={() => setActiveTab("timetable")}
        style={{ cursor: "pointer" }}
      >
        <td className="sublist-item" colSpan="2">
          <i className="fa-solid fa-angles-right"></i> My TimeTable
        </td>
      </tr>
    </>
  );
};

export default TimeTable_list;
