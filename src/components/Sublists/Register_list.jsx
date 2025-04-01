import React from "react";

const Register_list = ({ setActiveTab }) => {
  return (
    <>
      <tr
        className="sublist"
        onClick={() => setActiveTab("dash")}
        style={{ cursor: "pointer" }}
      >
        <td className="sublist-item" colSpan="2">
          <i class="fa-solid fa-angles-right"></i>My Circular List
        </td>
      </tr>
    </>
  );
};

export default Register_list;
