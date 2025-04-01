import React from "react";

const coursesItems = [
  { label: "Assignments", tab: "Assignments" },
  { label: "Handouts", tab: "Handout" },
  { label: "Material", tab: "Material" },
  { label: "Internals", tab: "Internals" },
  { label: "Session Feedback", tab: "Assignments" },
];

const Courseslist = ({ setActiveTab }) => {
  return (
    <>
      {coursesItems.map((item, index) => (
        <tr
          key={index}
          className="sublist"
          onClick={() => item.tab && setActiveTab(item.tab)}
          style={{ cursor: "pointer" }}
        >
          <td className="sublist-item" colSpan="2">
            <i className="fa-solid fa-angles-right"></i> {item.label}
          </td>
        </tr>
      ))}
    </>
  );
};

export default Courseslist;
