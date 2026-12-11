import React, { useEffect, useState } from "react";
import "../SubPages/CSS/attendance.css";
import ExcelUpload from "../../ExcelUpload";

const AttendanceRegister = () => {
  const [Attendance, setAttendance] = useState([]);
  const acadyear = sessionStorage.getItem("academicYear");
  const semtype = sessionStorage.getItem("Semester");
  console.log("Academic Year:", acadyear);
  console.log("Semester:", semtype);
  const filteredAttendance = Attendance.filter(
    (item) => item.Year === acadyear && item.Semester === semtype
  );

  return (
    <div className="container">
      <div className="register-section">
        <h1>Attendance</h1>
      </div>

      <ExcelUpload
        setData={setAttendance}
        filename="Attendance_Register.xlsx"
      />
      <div className="atten-table">
        <p className="total">
          Total <b>{filteredAttendance.length}</b> Items
        </p>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Course Code</th>
              <th>Course Name</th>
              <th>LTPS</th>
              <th>Section</th>
              <th>Year</th>
              <th>Semester</th>
              <th className="date">Fr Date</th>
              <th className="no">Total Conducted</th>
              <th className="no">Total Attended</th>
              <th className="no">Total Absent</th>
              <th>Tcbr</th>
              <th>Percentage</th>
              <th className="no">Attendance Register</th>
            </tr>
          </thead>
          <tbody>
            {filteredAttendance.length > 0 ? (
              filteredAttendance.map((result, index) => (
                <tr key={index} style={{ cursor: "pointer" }}>
                  <td>{index + 1}</td>
                  <td>{result["Course Code"] ?? "N/A"}</td>
                  <td>{result["Course Name"] ?? "N/A"}</td>
                  <td>{result["LTPS"] ?? "N/A"}</td>
                  <td>{result["Section"] ?? "N/A"}</td>
                  <td>{acadyear}</td>
                  <td>{semtype}</td>
                  <td>{result["Fr Date"] ?? "N/A"}</td>
                  <td>{result["TC"] ?? "N/A"}</td>
                  <td>{result["TAtten"] ?? "N/A"}</td>
                  <td>{result["TAb"] ?? "N/A"}</td>
                  <td>{result.TCBR ?? "N/A"}</td>
                  <td>
                    {result["Percent"] !== undefined &&
                    result["Percent"] !== null
                      ? `${result["Percent"] * 100}%`
                      : "N/A"}
                  </td>

                  <td>Register</td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="14"
                  style={{ textAlign: "left", fontWeight: "bold" }}
                >
                  No results found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AttendanceRegister;
