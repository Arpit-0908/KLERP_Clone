import React, { useEffect, useState } from "react";
import "./CSS/Schedular.css";

const SchedulerSelect = ({ data }) => {
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedSem, setSelectedSem] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [disabled, setDisabled] = useState(false);

  const Sublist = localStorage.getItem("Sublist activeTab");
  const active = localStorage.getItem("activeTab");
  const uniqueYears = [
    ...new Set(data.map((item) => item["Reg Academic Year"])),
  ];

  useEffect(() => {
    setSelectedYear("");
    setSelectedSem("");
    setSubmitted(false);
    setDisabled(false);
  }, []);

  const handleSubmit = () => {
    if (selectedYear && selectedSem) {
      setSubmitted(true);
      setDisabled(true);
    }
  };

  const Reset = () => {
    setSelectedYear("");
    setSelectedSem("");
    setSubmitted(false);
    setDisabled(false);
  };
  const heading = () => {
    switch (active) {
      case "Assignments":
      case "Handout":
      case "Material":
      case "Internals":
        return `Course ${active}`;
      case "exam-result":
        return `Student Marks Info`;
    }
  };
  return (
    <div className="schedule-contain">
      <div className="schedule-head">
        <h3>{heading()}</h3>
      </div>
      <div className="schedule">
        <div className="acad-year">
          <label
            htmlFor="academicYear"
            style={{
              color: selectedYear ? "Green" : "",
              fontWeight: selectedYear ? "bolder" : "",
              fontSize: "14px",
            }}
          >
            Academic Year:
          </label>
          <select
            id="academicYear"
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            disabled={disabled}
            style={{
              border: selectedYear ? "2px solid green" : "",
              boxShadow: selectedYear ? "0 0 5px green" : "none",
              borderRadius: "4px",
            }}
          >
            <option value="" disabled>
              Select Academic Year
            </option>
            {uniqueYears.map((year, index) => (
              <option key={index} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
        <div className="sem-choice">
          <label
            htmlFor="Semester"
            style={{
              color: selectedYear ? "Green" : "",
              fontWeight: selectedYear ? "bolder" : "",
              fontSize: "14px",
            }}
          >
            SemesterID:
          </label>
          <select
            id="SemID"
            value={selectedSem}
            onChange={(e) => setSelectedSem(e.target.value)}
            disabled={disabled} // Disable on submit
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
    </div>
  );
};

export default SchedulerSelect;
