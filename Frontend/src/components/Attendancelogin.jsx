import React, { useEffect, useState } from "react";
import "./CSS/Attendancelogn.css";
import AttendanceRegister from "./SubPages/AttendanceRegister";

const Attendancelogin = () => {
  useEffect(() => {
    sessionStorage.removeItem("academicYear");
    sessionStorage.removeItem("Semester");
  }, []);

  const [selectedYear, setSelectedYear] = useState(
    sessionStorage.getItem("academicYear") || ""
  );
  const [selectedSem, setSelectedSem] = useState(
    sessionStorage.getItem("Semester") || ""
  );
  const [submitted, setSubmitted] = useState(false);
  const [disabled, setDisabled] = useState(false); // New state to control select fields

  useEffect(() => {
    sessionStorage.setItem("academicYear", selectedYear);
    sessionStorage.setItem("Semester", selectedSem);
  }, [selectedYear, selectedSem]);

  const generateAcademicYears = () => {
    const years = [];
    for (let start = 2025; start >= 2010; start--) {
      years.push(`${start}-${start + 1}`);
    }
    return years;
  };

  const handleSubmit = () => {
    if (selectedYear && selectedSem) {
      setSubmitted(true);
      setDisabled(true); // Disable dropdowns on submit
    }
  };

  const Reset = () => {
    setSelectedYear("");
    setSelectedSem("");
    setSubmitted(false);
    setDisabled(false); // Enable dropdowns on reset
  };

  return (
    <div className="container">
      <div className="heading-year">
        <h1>Attendance Register</h1>
      </div>
      <div className="year-sem">
        <div className="acad-year">
          <label
            htmlFor="academicYear"
            style={{
              color: selectedYear ? "Green" : "",
              fontWeight: selectedYear ? "bolder" : "",
            }}
          >
            Academic Year:
          </label>
          <select
            id="academicYear"
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            disabled={disabled} // Disabling condition
            style={{
              border: selectedYear ? "2px solid green" : "",
              boxShadow: selectedYear ? "0 0 5px green" : "none",
              borderRadius: "4px",
            }}
          >
            <option value="" disabled>
              Select Academic Year
            </option>
            {generateAcademicYears().map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
        <div className="sem-choice">
          <label
            htmlFor="Semester"
            style={{
              color: selectedSem ? "Green" : "",
              fontWeight: selectedSem ? "bolder" : "",
            }}
          >
            SemesterID:
          </label>
          <select
            id="SemID"
            value={selectedSem}
            onChange={(e) => setSelectedSem(e.target.value)}
            disabled={disabled} // Disabling condition
            style={{
              border: selectedSem ? "2px solid green" : "",
              boxShadow: selectedSem ? "0 0 5px green" : "none",
              borderRadius: "4px",
            }}
          >
            <option value="" disabled>
              Select Semester
            </option>
            <option value="Odd Sem">Odd Sem</option>
            <option value="Even Sem">Even Sem</option>
            <option value="Summer Term">Summer Term</option>
          </select>
        </div>
        <div className="button-grp">
          <button className="submit-btn" onClick={handleSubmit}>
            Search
          </button>
          <button className="Reset-btn" onClick={Reset}>
            Reset
          </button>
        </div>
      </div>
      {submitted && (
        <div className="register">
          <AttendanceRegister Year={selectedYear} Sem={selectedSem} />
        </div>
      )}
    </div>
  );
};

export default Attendancelogin;
