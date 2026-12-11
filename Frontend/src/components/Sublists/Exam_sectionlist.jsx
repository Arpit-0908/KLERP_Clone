import React from "react";

const examItems = [
  { label: "End Exam Result", tab: "exam-result" },
  { label: "Exam Seating Rooms", tab: "exam-seating" },
  { label: "In-Sem Answer Scripts", tab: "answer-scripts" },
  { label: "Take an Exam", tab: "take-exam" },
];

const Exam_sectionlist = ({ setActiveTab }) => {
  return (
    <>
      {examItems.map((item, index) => (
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

export default Exam_sectionlist;
