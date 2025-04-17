import React, { useState, useEffect } from "react";
import "./CSS/base.css";
import { BrowserRouter as Router, Link } from "react-router-dom";
import klh from "../assets/klh-logo.png";
import klu from "../assets/klu.png";
import profile from "../assets/images.jpg";
import "./CSS/Loader-page.css";
import HostelSublist from "./Sublists/HostelSublist";
import Academiclist from "./Sublists/Academiclist";
import Courseslist from "./Sublists/Courseslist";
import Clublist from "./Sublists/Clublist";
import Library_list from "./Sublists/Library_list";
import Exam_sectionlist from "./Sublists/Exam_sectionlist";
import Nodues_list from "./Sublists/Nodues_list";
import Transport_list from "./Sublists/Transport_list";
import Fees_list from "./Sublists/Fees_list";
import TimeTable_list from "./Sublists/TimeTable_list";
import TicketSupport_list from "./Sublists/TicketSupport_list";
import Register_list from "./Sublists/Register_list";
import Quiz_list from "./Sublists/Quiz_list";
import Profile_list from "./Sublists/Profile_list";
import RenderContent from "./RenderContent";

const Main = () => {
  useEffect(() => {
    sessionStorage.removeItem("academicYear");
    sessionStorage.removeItem("Semester");
  }, []);
  const [activeTab, setActiveTab] = useState("default");
  const [loading, setLoading] = useState(false);
  const [activeSublist, setActiveSublist] = useState(null);
  const [sublist, setSublist] = useState(activeSublist); // Corrected here

  localStorage.setItem("activeTab", activeTab);
  localStorage.setItem("Sublist activeTab", sublist);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, [activeTab]);

  const toggleSublist = (sublistName) => {
    setActiveSublist((prev) => (prev === sublistName ? null : sublistName));
    setSublist(sublistName);
  };
  const user = localStorage.getItem("Username");
  const [profile, setProfile] = useState('');

  useEffect(() => {
    fetch(`http://localhost:3000/users?username=${user}`)
      .then(res => res.json())
      .then(data => {
        if (data.length > 0) {
          setProfile(data[0].image);
        }
      })
      .catch(err => console.error(err));
  }, [user]);

  return (
    <div className="main-page-area">
      <section className="parent">
        <section className="header">
          <div className="nav1">
            <div className="logoimage">
              <img src={klu}></img>
              <img src={klh} className="klh-logo"></img>
            </div>
            <div className="portal">
              <p className="stu">
                Student Portal{" "}
                <i>
                  <span className="erp">-ERP</span>
                </i>
              </p>
            </div>
            <div className="rollno">
            <img src={profile} alt="User Profile" />
              <p>{user}</p>
            </div>
          </div>
          <div className="logout">
            <div className="klu-box">KLU ERP</div>
            <div className="traingle"> </div>
            <div className="out-but">
              <p>
                <Link to="/">
                  <button
                    style={{
                      all: "unset",
                      cursor: "pointer",
                      fontSize: "14px  ",
                      color: "white",
                    }}
                  >
                    <i className="fa-solid fa-user-lock"></i>Logout
                  </button>
                </Link>
              </p>
            </div>
          </div>
        </section>
        <section className="leftmenu">
          <table className="menu">
            <tbody>
              <tr
                onClick={() => setActiveTab("default")}
                style={{ cursor: "pointer" }}
              >
                <td className="menu-item">
                  <i className="fa-solid fa-house"></i> Home
                </td>
                <td className="arrow-cell"></td>
              </tr>
              <tr
                onClick={() => toggleSublist("Academic")}
                style={{ cursor: "pointer" }}
              >
                <td className="menu-item">
                  <i className="fa-solid fa-landmark"></i> Academic Registration
                </td>
                <td className="arrow-cell">
                  <i className="fa-solid fa-chevron-right"></i>
                </td>
              </tr>
              {activeSublist === "Academic" && (
                <Academiclist setActiveTab={setActiveTab} />
              )}
              <tr
                className={
                  activeTab === "Attendance" ? "menu-row active" : "menu-row"
                }
                onClick={() => setActiveTab("Attendance")}
                style={{ cursor: "pointer" }}
              >
                <td className="menu-item">
                  <i className="fa-solid fa-clock"></i> Attendance register
                </td>
                <td className="arrow-cell"></td>
              </tr>
              <tr>
                <td className="menu-item">
                  <i className="fa-solid fa-clock"></i> Career Choice
                </td>
                <td className="arrow-cell"></td>
              </tr>
              <tr
                className={
                  sublist === "Courses" ? "menu-row active" : "menu-row"
                }
                onClick={() => toggleSublist("Courses")}
                style={{ cursor: "pointer" }}
              >
                <td className="menu-item">
                  <i className="fa-solid fa-list-check"></i> Courses
                </td>
                <td className="arrow-cell">
                  <i className="fa-solid fa-chevron-right"></i>
                </td>
              </tr>
              {activeSublist === "Courses" && (
                <Courseslist setActiveTab={setActiveTab} />
              )}
              <tr>
                <td className="menu-item">
                  <i className="fa-solid fa-lock"></i> Counselling Diary
                </td>
                <td className="arrow-cell"></td>
              </tr>
              <tr
                onClick={() => toggleSublist("Clubs")}
                style={{ cursor: "pointer" }}
              >
                <td className="menu-item">
                  <i className="fa-solid fa-list-check"></i> Clubs/Activities
                </td>
                <td className="arrow-cell">
                  <i className="fa-solid fa-chevron-right"></i>
                </td>
              </tr>
              {activeSublist === "Clubs" && (
                <Clublist setActiveTab={setActiveTab} />
              )}
              <tr
                className={
                  sublist === "Exam-Section" ? "menu-row active" : "menu-row"
                }
                onClick={() => toggleSublist("Exam-Section")}
                style={{ cursor: "pointer" }}
              >
                <td className="menu-item">
                  <i className="fa-solid fa-list-check"></i> Exam Section
                </td>
                <td className="arrow-cell">
                  <i className="fa-solid fa-chevron-right"></i>
                </td>
              </tr>
              {activeSublist === "Exam-Section" && (
                <Exam_sectionlist setActiveTab={setActiveTab} />
              )}
              <tr>
                <td className="menu-item">
                  <i className="fa-solid fa-lock"></i> Feedback
                </td>
                <td className="arrow-cell"></td>
              </tr>
              <tr
                onClick={() => toggleSublist("Fees")}
                style={{ cursor: "pointer" }}
              >
                <td className="menu-item">
                  <i className="fa-solid fa-landmark"></i> Fee Payments
                </td>
                <td className="arrow-cell">
                  <i className="fa-solid fa-chevron-right"></i>
                </td>
              </tr>
              {activeSublist === "Fees" && (
                <Fees_list setActiveTab={setActiveTab} />
              )}

              <tr
                onClick={() => toggleSublist("Hostel")}
                style={{ cursor: "pointer" }}
              >
                <td className="menu-item">
                  <i className="fa-solid fa-hotel"></i> Hostel Management
                </td>
                <td className="arrow-cell">
                  <i className="fa-solid fa-chevron-right"></i>
                </td>
              </tr>
              {activeSublist === "Hostel" && (
                <HostelSublist setActiveTab={setActiveTab} />
              )}
              <tr
                className={
                  activeTab === "HallTicket" ? "menu-row active" : "menu-row"
                }
                onClick={() => setActiveTab("HallTicket")}
                style={{ cursor: "pointer" }}
              >
                <td className="menu-item">
                  <i className="fa-solid fa-clock"></i> Hallticket
                </td>
                <td className="arrow-cell"></td>
              </tr>
              <tr>
                <td className="menu-item">
                  <i className="fa-solid fa-industry"></i> Infrastructure
                  Related
                </td>
                <td className="arrow-cell"></td>
              </tr>
              <tr
                onClick={() => toggleSublist("Library")}
                style={{ cursor: "pointer" }}
              >
                <td className="menu-item">
                  <i className="fa-solid fa-industry"></i> Library
                </td>
                <td className="arrow-cell">
                  <i className="fa-solid fa-chevron-right"></i>
                </td>
              </tr>
              {activeSublist === "Library" && (
                <Library_list setActiveTab={setActiveTab} />
              )}
              <tr
                className={
                  activeTab === "CGPA" ? "menu-row active" : "menu-row"
                }
                onClick={() => setActiveTab("CGPA")}
                style={{ cursor: "pointer" }}
              >
                <td className="menu-item">
                  <i className="fa-solid fa-clock"></i> My CGPA
                </td>
                <td className="arrow-cell"></td>
              </tr>
              <tr
                onClick={() => toggleSublist("Nodue")}
                style={{ cursor: "pointer" }}
              >
                <td className="menu-item">
                  <i className="fa-solid fa-landmark-dome"></i> Nodue
                </td>
                <td className="arrow-cell">
                  <i className="fa-solid fa-chevron-right"></i>
                </td>
              </tr>
              {activeSublist === "Nodue" && (
                <Nodues_list setActiveTab={setActiveTab} />
              )}
              <tr
                onClick={() => toggleSublist("Profile")}
                style={{ cursor: "pointer" }}
              >
                <td className="menu-item">
                  <i className="fa-solid fa-circle-user"></i> Profile
                </td>
                <td className="arrow-cell">
                  <i className="fa-solid fa-chevron-right"></i>
                </td>
              </tr>
              {activeSublist === "Profile" && (
                <Profile_list setActiveTab={setActiveTab} />
              )}
              <tr>
                <td className="menu-item">
                  <i className="fa-solid fa-circle-user"></i> Psychometric Tests
                </td>
                <td className="arrow-cell"></td>
              </tr>
              <tr
                onClick={() => toggleSublist("Quiz")}
                style={{ cursor: "pointer" }}
              >
                <td className="menu-item">
                  <i className="fa-solid fa-question"></i> Quizes
                </td>
                <td className="arrow-cell">
                  <i className="fa-solid fa-chevron-right"></i>
                </td>
              </tr>
              {activeSublist === "Quiz" && (
                <Quiz_list setActiveTab={setActiveTab} />
              )}
              <tr
                onClick={() => toggleSublist("Office")}
                style={{ cursor: "pointer" }}
              >
                <td className="menu-item">
                  <i className="fa-solid fa-file"></i> Registrar Office
                </td>
                <td className="arrow-cell">
                  <i className="fa-solid fa-chevron-right"></i>
                </td>
              </tr>
              {activeSublist === "Office" && (
                <Register_list setActiveTab={setActiveTab} />
              )}
              <tr
                onClick={() => toggleSublist("Transport")}
                style={{ cursor: "pointer" }}
              >
                <td className="menu-item">
                  <i className="fa-solid fa-train-subway"></i> My Transportation
                </td>
                <td className="arrow-cell">
                  <i className="fa-solid fa-chevron-right"></i>
                </td>
              </tr>
              {activeSublist === "Transport" && (
                <Transport_list setActiveTab={setActiveTab} />
              )}
              <tr
                onClick={() => toggleSublist("Support")}
                style={{ cursor: "pointer" }}
              >
                <td className="menu-item">
                  <i className="fa-solid fa-book"></i> Ticketing Support
                </td>
                <td className="arrow-cell">
                  <i className="fa-solid fa-chevron-right"></i>
                </td>
              </tr>
              {activeSublist === "Support" && (
                <TicketSupport_list setActiveTab={setActiveTab} />
              )}
              <tr
                onClick={() => toggleSublist("Timetable")}
                style={{ cursor: "pointer" }}
              >
                <td className="menu-item">
                  <i className="fa-solid fa-clock"></i> Time Tables
                </td>
                <td className="arrow-cell">
                  <i className="fa-solid fa-chevron-right"></i>
                </td>
              </tr>
              {activeSublist === "Timetable" && (
                <TimeTable_list setActiveTab={setActiveTab} />
              )}
            </tbody>
          </table>
        </section>
        <section className="mainarea">
          <div className="content">
            <RenderContent
              activeTab={activeTab}
              loading={loading}
              setActiveTab={setActiveTab}
              setactivesublist={setActiveSublist}
            />
          </div>
        </section>
        <section className="footer-main">
          <p>
            &copy; Copyright 2021 by K L Deemed to be University. All Rights
            Reserved. <i class="fa-solid fa-database"></i>erp1
          </p>
        </section>
      </section>
    </div>
  );
};

export default Main;
