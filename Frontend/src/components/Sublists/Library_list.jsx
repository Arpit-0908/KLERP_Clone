import React from "react";

const libraryItems = [
  { label: "My Book Borrowings", tab: "book-borrowings" },
  { label: "My Dues History", tab: "dues-history" },
  { label: "Title List", tab: "title-list" },
];

const LibraryList = ({ setActiveTab }) => {
  return (
    <>
      {libraryItems.map((item, index) => (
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

export default LibraryList;
