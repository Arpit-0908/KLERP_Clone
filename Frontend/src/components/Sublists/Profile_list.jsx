import React from "react";

const Profile_list = ({ setActiveTab }) => {
  return (
    <>
      <tr
        className="sublist"
        onClick={() => setActiveTab("dash")}
        style={{ cursor: "pointer" }}
      >
        <td className="sublist-item" colSpan="2">
          <i class="fa-solid fa-angles-right"></i>View Your Profile
        </td>
      </tr>
    </>
  );
};

export default Profile_list;
