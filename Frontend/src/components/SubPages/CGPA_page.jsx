import React, { useEffect, useState } from "react";
import ExcelUpload from "../../ExcelUpload";
import "./CSS/cgpa.css";

const CGPA_page = ({ setActiveTab }) => {
  const [resultData, setResultData] = useState([]);
  const [cgpa, setCGPA] = useState(0.0);
  const unregisteredCoursesList = resultData.filter(
    (item) => item["Grade"] === undefined
  );
  const gradedCourses = resultData.filter(
    (item) => item["Grade"] !== undefined
  );

  const calculateCGPA = () => {
    const registeredcredits = document.querySelector(".result-credits");
    const obtainedcredits = document.querySelector(".ob-credit");
    let total = 0;
    let credittotal = 0;

    gradedCourses.forEach((item) => {
      total += (item["Grade Point"] || 0) * (item["Credits"] || 0);
      credittotal += item["Credits"] || 0;
    });

    if (credittotal === 0) {
      setCGPA(0.0);
    } else {
      setCGPA((total / credittotal).toFixed(2));
      registeredcredits.innerHTML = `Result Declared Credits: ${credittotal}`;
      obtainedcredits.innerHTML = `Obtained Credits: ${credittotal}`;
    }
  };

  const nonregistered = () => {
    const nonRegisteredElement = document.querySelector(".non-registered");
    const notdeclaredcredits = document.querySelector(".ndeclare-credits");

    let unregisteredCourses = unregisteredCoursesList
      .map((item) => item["Course Code"])
      .join(", ");
    let ncredits = unregisteredCoursesList.reduce(
      (sum, item) => sum + (item["Credits"] || 0),
      0
    );

    if (unregisteredCoursesList.length > 0) {
      nonRegisteredElement.innerHTML = `Result not Yet Declared: ${unregisteredCourses}`;
      notdeclaredcredits.innerHTML = `Result Awaiting Credits : ${ncredits}`;
    } else {
      nonRegisteredElement.innerHTML = "Result not Yet Declared: None";
      notdeclaredcredits.innerHTML = `Result Awaiting Credits : 0000`;
    }
  };

  useEffect(() => {
    calculateCGPA();
    nonregistered();
  }, [resultData]);
  return (
    <div className="container">
      <div className="goback-op">
        <button
          onClick={() => setActiveTab("default")}
          style={{ cursor: "pointer" }}
        >
          Home &nbsp;  / &nbsp;
        </button>
        <button
          onClick={() => setActiveTab("default")}
          style={{ cursor: "pointer" }}
        >
          Go Back
        </button>

      </div>

      <div className="heading-part">
        <h1>SEM END SEM RESULT</h1>
      </div>
      <ExcelUpload setData={setResultData} filename="CGPA_data.xlsx"/>

      <div className="cgpa-section">
        <div className="information-courses">
          <p className="reg-credit">
            Registered Credits:{" "}
            {resultData.reduce((sum, item) => sum + (item["Credits"] || 0), 0)}
          </p>
          <p className="result-credits"></p>
          <p className="ob-credit"> </p>
          <p className="ndeclare-credits"></p>
        </div>
        <p className="non-registered"></p>
        <p className="CGPA-score">CGPA: {cgpa}</p>
        <p className="beta-msg">
          (This is a beta version. In case of any descripencies please raise a
          ticket in erp under Ticketing/Grieviences section)
        </p>
        <p className="total">
          Total <b>{resultData.length - unregisteredCoursesList.length}</b>{" "}
          Items
        </p>
        <div className="cgpa-table">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>University ID</th>
                <th>Student Name</th>
                <th>Course Code</th>
                <th>Course Name</th>
                <th>Grade</th>
                <th>Grade Point</th>
                <th>Credits</th>
                <th>Promotion</th>
                <th>Reg Sem</th>
                <th>Reg Academic Year</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {resultData
                .filter((result) => result["Grade"] !== undefined)
                .map((result, index) => (
                  <tr key={index} style={{ cursor: "pointer" }}>
                    <td>{index + 1}</td>
                    <td>{"2300033545"}</td>
                    <td>{"ARPIT GUPTA"}</td>
                    <td>{result["Course Code"]}</td>
                    <td>{result["Course Name"]}</td>
                    <td>{result["Grade"]}</td>
                    <td>{result["Grade Point"]}</td>
                    <td>{result["Credits"]}</td>
                    <td>{result["Promotion"] || "P"}</td>
                    <td>{result["Reg Sem"]}</td>
                    <td>{result["Reg Academic Year"]}</td>
                    <td>
                      <button style={{ all: "unset" }}>
                        <i className="fa-solid fa-eye"></i>
                      </button> 
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CGPA_page;
