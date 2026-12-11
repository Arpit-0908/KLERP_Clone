import React from "react";

const hostelItems = [
  { label: "Request Hostel Enrollment", tab: "hostel-enrollment" },
  { label: "Room Registration", tab: "room-registration" },
  { label: "Power Meter Details", tab: "power-meter" },
  { label: "Apply Out Pass", tab: "apply-outpass" },
  { label: "My Hostel Room Info", tab: "hostel-room-info" },
];

const HostelSublist = ({ setActiveTab }) => {
  return (
    <>
      {hostelItems.map((item, index) => (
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

export default HostelSublist;
