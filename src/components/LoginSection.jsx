import React, { useEffect, useRef, useState } from "react";
import "./CSS/Login.css";
import LoginPopup from "./Loginpage";
const LoginSection = () => {
  const [popupId, setPopupId] = useState(null);

  const openPopup = (id) => {
    setPopupId(id);
    document.body.classList.add("popup-active");
  };

  const closePopup = () => {
    setPopupId(null);
    document.body.classList.remove("popup-active");
  };
  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.key === "Escape") {
        console.log("Escape detected, closing popup...");
        closePopup();
      }
    };

    document.addEventListener("keydown", handleKeyPress);
    return () => {
      document.removeEventListener("keydown", handleKeyPress);
    };
  }, []);
  return (
    <div>
      <div className="page">
        <section className="header1">
          <div className="login-but">
            <button
              className="login-button"
              onClick={() => openPopup("popup1")}
            >
              <i className="fa-solid fa-lock"></i> Login
            </button>
          </div>
          <div className="more-info">
            <button>About</button>
            <button>Contact Us</button>
          </div>
        </section>
        <section className="main">
          <div className="left-column">
            <i className="fa-solid fa-book"></i>
            <p>
              <span className="count">30206</span>
              <br />
              Journals and Conference
            </p>

            <i className="fa-solid fa-display"></i>
            <p>
              <span className="count">13936</span>
              <br />
              Workshops, Seminars & Guest Lectures
            </p>

            <i className="fa-solid fa-user-graduate"></i>
            <p>
              <span className="count">1630</span>
              <br />
              Doctoral Faculty
            </p>

            <i className="fa-solid fa-people-group"></i>
            <p>
              <span className="count">3521</span>
              <br />
              Non-Teaching Staff
            </p>

            <i className="fa-solid fa-chalkboard-user"></i>
            <p>
              <span className="count">2385</span>
              <br />
              Faculty (VJA)
            </p>

            <i className="fa-solid fa-chalkboard-user"></i>
            <p>
              <span className="count">306</span>
              <br />
              Faculty (HYD)
            </p>
          </div>

          <div className="center-column">
            <div className="login-btn" onClick={() => openPopup("popup1")}>
              hello
            </div>
          </div>
          <div className="right-column">
            <i className="fa-solid fa-award"></i>
            <p>
              <span className="count">3106</span>
              <br />
              Awards & Recognitions
            </p>

            <i className="fa-solid fa-diagram-project"></i>
            <p>
              <span className="count">1201</span>
              <br />
              Projects & Consultancy
            </p>

            <i className="fa-solid fa-chalkboard-user"></i>
            <p>
              <span className="count">2830</span>
              <br />
              Faculty
            </p>

            <i className="fa-solid fa-user-group"></i>
            <p>
              <span className="count">72806</span>
              <br />
              Students
            </p>

            <i className="fa-solid fa-people-group"></i>
            <p>
              <span className="count">2825</span>
              <br />
              Non-Teaching Staff (VJA)
            </p>

            <i className="fa-solid fa-people-group"></i>
            <p>
              <span className="count">506</span>
              <br />
              Non-Teaching Staff (HYD)
            </p>
          </div>
        </section>
        <section className="footer">
          <p>
            &copy; Copyright 2021 by K L Deemed to be University. All Rights
            Reserved. <i className="fa-solid fa-database"></i> erp1
          </p>
    
        </section>
      </div>
      {popupId && <LoginPopup onClose={closePopup} />}
    </div>
  );
};

export default LoginSection;
