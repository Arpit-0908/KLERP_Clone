import React from "react";

const TicketSupport_list = ({ setActiveTab }) => {
  return (
    <>
      <tr
        className="sublist"
        onClick={() => setActiveTab("dash")}
        style={{ cursor: "pointer" }}
      >
        <td className="sublist-item" colSpan="2">
          <i class="fa-solid fa-angles-right"></i>Raise a Ticket
        </td>
      </tr>
    </>
  );
};

export default TicketSupport_list;
