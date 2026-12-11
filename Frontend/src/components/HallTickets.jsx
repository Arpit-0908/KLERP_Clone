import React, { useState } from "react";
import "./CSS/Schedular.css";
import "./CSS/hallticket.css";

const HallTicket = ({ data }) => {
  const [submitted, setSubmitted] = useState(false);
  const [display, setDisplay] = useState(false);
  const [year, setYear] = useState("");
  const [sem, setSem] = useState("");
  const [errors, setErrors] = useState({ year: "", sem: "" });

  const handleSubmit = () => {
    console.log("Button clicked"); // Debugging log

    let newErrors = { year: "", sem: "" };

    if (!year) newErrors.year = "Please select a study year.";
    if (!sem) newErrors.sem = "Please select an exam type.";

    setErrors(newErrors);

    if (!newErrors.year && !newErrors.sem) {
      console.log("Form submitted successfully"); // Debugging log
      setSubmitted(true);
      setDisplay(true);
    }
  };

  const displayContent = () => {
    return display ? <p>No Schedules exist. Contact Exam Section.</p> : null;
  };

  return (
    <div className="schedule-contain">
      <div className="schedule-head">
        <h3>Hallticket</h3>
      </div>
      <div className="schedule">
        <div className="acad-year">
          <label htmlFor="academicYear">Study Year:</label>
          <select
            id="academicYear"
            value={year}
            onChange={(e) => setYear(e.target.value)}
          >
            <option value="" disabled>Select Year</option>
            <option value="y1o">Year 1 - Odd Sem</option>
            <option value="y1e">Year 1 - Even Sem</option>
            <option value="y1s">Year 1 - Summer Term</option>
            <option value="y2o">Year 2 - Odd Sem</option>
            <option value="y2e">Year 2 - Even Sem</option>
          </select>
          {errors.year && <p className="error-message">{errors.year}</p>}
        </div>
        <div className="sem-choice">
          <label htmlFor="Semester">Regular Supply</label>
          <select
            id="SemID"
            value={sem}
            onChange={(e) => setSem(e.target.value)}
          >
            <option value="" disabled>Select Exam Type</option>
            <option value="Odd Sem">Regular</option>
            <option value="Even Sem">Supplementary</option>
          </select>
          {errors.sem && <p className="error-message">{errors.sem}</p>}
        </div>
        <div className="button-grp">
          <button className="submit-btn" onClick={handleSubmit}>
            Get Hallticket
          </button>
        </div>
      </div>
      <div className="content">
        <div className="message">{displayContent()}</div>
      </div>
    </div>
  );
};

export default HallTicket;
