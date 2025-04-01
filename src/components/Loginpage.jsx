import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./CSS/Login-content.css";
import logo from "../assets/logo-image.jpeg";
import * as XLSX from "xlsx";

const Loginpage = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState("default");
  const ref1 = useRef(null);
  const ref2 = useRef(null);
  const navigate = useNavigate();

  const errormessage = () => {
    let message = document.getElementsByClassName("error")[0];
    if (message) {
      message.style.display = "block";
    }
    let userInput = document.getElementById("user-input");
    let passwordInput = document.getElementById("Password-input");
    let passwordLabel = document.getElementById("password-label");
    let userLabel = document.getElementById("user-label");

    if (userInput) {
      userInput.style.border = "2px solid rgb(52, 112, 37)";
      userInput.style.boxShadow = "0 0 5px rgb(52, 112, 37)";
    }
    if (passwordInput) {
      passwordInput.style.border = "2px solid rgb(210,0,0)";
      passwordInput.style.boxShadow = "0 0 5px rgb(210,0,0)";
    }
    if (passwordLabel) {
      passwordLabel.style.color = "rgb(210,0,0)";
    }
    if (userLabel) {
      userLabel.style.color = "rgb(52, 112, 37)";
    }
  };

  const handleLogin = async () => {
    const username = ref1.current.value.trim();
    const password = ref2.current.value.trim();

    try {
      const response = await fetch("/LoginDetails.xlsx");
      const arrayBuffer = await response.arrayBuffer();

      const workbook = XLSX.read(arrayBuffer, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];

      const users = XLSX.utils.sheet_to_json(sheet);

      const userExists = users.some(
        (user) =>
          user.username?.toString() === username &&
          user.password?.toString() === password
      );

      if (userExists) {
        localStorage.setItem("Username", username);
        navigate("/Main");
      } else {
        errormessage();
      }
    } catch (error) {
      console.error("Error reading Excel file:", error);
    }
  };
  useEffect(() => {
    const handlepress = (event) => {
      if (event.key === "Enter") {
        handleLogin();
      }
    };

    window.addEventListener("keydown", handlepress);

    return () => {
      window.removeEventListener("keydown", handlepress);
    };
  }, [navigate]);

  const renderContent = () => {
    switch (activeTab) {
      case "forget":
        return (
          <div className="login-page">
            <button className="back" onClick={() => setActiveTab("default")}>
              <i class="fa-solid fa-arrow-left"></i>
            </button>
            <div className="heading">
              <p>Request Password Reset</p>
            </div>
            <div className="matter">
              <p>
                Please fill out your email. A link to reset password will be
                sent there
              </p>
            </div>
            <label>Uname: </label>
            <input type="email" placeholder="Enter Your Username" />
            <label>Email: </label>
            <input type="email" placeholder="Enter Your Email" />
            <div className="log-but">
              <button onClick={() => alert("Reset Link Sent!")}>
                Send Link
              </button>
            </div>
          </div>
        );
      case "parent":
        return (
          <div className="login-page">
            <button className="back" onClick={() => setActiveTab("default")}>
              <i className="fa-solid fa-arrow-left"></i>
            </button>
            <div className="heading">
              <p>Parent User Sign up</p>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Registered Successfully!");
              }}
              style={{ textAlign: "left" }}
            >
              <label>Name: </label>
              <input type="text" placeholder="Enter Your Name" required />

              <label>Contact: </label>
              <input
                type="tel"
                pattern="[0-9]{10}"
                placeholder="Enter Your Contact Details"
                required
              />

              <label>Email Id: </label>
              <input type="email" placeholder="Enter Your Email" required />

              <label>Communication Address: </label>
              <textarea
                name="message"
                placeholder="Enter Your Address"
                required
              ></textarea>

              <div className="log-but">
                <button type="submit">Register</button>
              </div>
            </form>
          </div>
        );
      default:
        return (
          <div className="login-page">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleLogin();
              }}
              style={{ textAlign: "left" }}
            >
              <label id="user-label">Username:</label>
              <input
                id="user-input"
                type="text"
                ref={ref1}
                placeholder="Enter Your Username"
                required
              />

              <label id="password-label">Password:</label>
              <input
                id="Password-input"
                type="password"
                ref={ref2}
                placeholder="Enter Your Password"
                required
              />
              <p className="error">Incorrect Username or Password</p>
              <div className="check">
                <input type="checkbox" style={{ left: 0 }} />
                <p>Remember Me</p>
              </div>

              <div className="regi-types">
                <button type="button" onClick={() => setActiveTab("forget")}>
                  Forget Registration
                </button>
                |
                <button type="button" onClick={() => setActiveTab("parent")}>
                  Parent Registration?
                </button>
                <p className="reg-link">
                  || Don't have Account - <a href="/register">Register Here</a>{" "}
                  ||
                </p>
              </div>
              <div className="log-but" style={{ cursor: "pointer" }}>
                <button type="submit">Login</button>
              </div>
            </form>
          </div>
        );
    }
  };
  return (
    <>
      <div className="login-overlay"></div>
      <div className="login-container">
        <div className="header-design">
          <div className="image">
            <img src={logo} alt="Logo" />
          </div>
          <button className="close" onClick={onClose}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="main-design">{renderContent()}</div>
        <div className="footer-design">
          <p>
            &copy; Copyright 2021 by K L Deemed to be University. All Rights
            Reserved.
          </p>
        </div>
      </div>
    </>
  );
};

export default Loginpage;
