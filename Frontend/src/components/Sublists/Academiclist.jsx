import React from "react";

const academicItems = [
  {
    label: "Regular Course Registration",
    tab: "regular-course",
    errormsg: "Registration Process is closed",
  },
  {
    label: "Betterment Course Registration",
    tab: "betterment-course",
    errormsg:
      "No Schedule Exists for Betterment Registration(for passed courses only) for Student current academic year 2024-2025 and semster Even Sem",
  },
  {
    label: "Fail/ReCourse Registration",
    tab: "fail-recourse",
    errormsg:
      "Schedule for Re registration(failed courses only) is closed on 2025-02-18 12:10:46",
  },
  {
    label: "Detain Course Registration",
    tab: "detain-course",
    errormsg:
      "In-active Schedule. You cannot continue Detain Registration(for detained Courses only)",
  },
  {
    label: "Certificate Course Registration",
    tab: "certificate-course",
    errormsg:
      "Costing for the following Course Refids not found 64700,64701,64702,64703,64711,64797",
  },
];

const Academiclist = ({ setActiveTab }) => {
  return (
    <>
      {academicItems.map((item, index) => (
        <tr
          key={index}
          className="sublist"
          onClick={() => {
            setActiveTab(item.tab);
            localStorage.setItem("error", item.errormsg);
          }}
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

export default Academiclist;
