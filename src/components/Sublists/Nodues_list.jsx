import React from "react";

const noduesItems = [
  { label: "My Dues/Fines", tab: "dues-fines" },
  { label: "Apply for No Dues", tab: "apply-no-dues" },
  { label: "Application Status", tab: "application-status" },
];

const NoduesList = ({ setActiveTab }) => {
  return (
    <>
      {noduesItems.map((item, index) => (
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

export default NoduesList;
