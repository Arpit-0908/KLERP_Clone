import React from "react";

const clubItems = [
  { label: "Register to Club", tab: "register-club" },
  { label: "Club Events", tab: "club-events" },
  { label: "Projects/Consultations", tab: "projects-consultations" },
  { label: "Fellowships/Internships", tab: "fellowships-internships" },
  { label: "Training List", tab: "training-list" },
];

const Clublist = ({ setActiveTab }) => {
  return (
    <>
      {clubItems.map((item, index) => (
        <tr
          key={index}
          className="sublist"
          onClick={() => setActiveTab(item.tab)}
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

export default Clublist;
