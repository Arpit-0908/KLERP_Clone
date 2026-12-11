import React from "react";

const Quiz_list = ({ setActiveTab }) => {
  return (
    <>
      <tr
        className="sublist"
        onClick={() => setActiveTab("dash")}
        style={{ cursor: "pointer" }}
      >
        <td className="sublist-item" colSpan="2">
          <i class="fa-solid fa-angles-right"></i>Start Quiz
        </td>
      </tr>
    </>
  );
};

export default Quiz_list;
