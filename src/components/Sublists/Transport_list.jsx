import React from "react";

const transportItems = [
  { label: "Student Bus Registration", tab: "bus-registration" },
  { label: "Student Bus Seat Info", tab: "bus-seat-info" },
];

const TransportList = ({ setActiveTab }) => {
  return (
    <>
      {transportItems.map((item, index) => (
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

export default TransportList;
