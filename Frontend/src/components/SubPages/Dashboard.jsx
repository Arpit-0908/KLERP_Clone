import React from "react";
import "./CSS/dash.css";
const Dashboard = () => {
  const user = localStorage.getItem("Username");
  return (
    <div>
      <div className="dash">
        <p>
          Welcome <span className="id">{user}</span>
        </p>
        <section className="area">
          <div className="c1">
            <div className="logo">
              <i className="fa-regular fa-newspaper"></i>
            </div>
            <p>Journals & Conferences</p>
          </div>
          <div className="c2">
            <div className="logo">
              <i className="fa-solid fa-trophy"></i>
            </div>
            <p>Awards & Recognitions</p>
          </div>
          <div className="c3">
            <div className="logo">
              <i className="fa-solid fa-microphone-lines"></i>
            </div>
            <p>Workshops,Seminars & Guest Lectures</p>
          </div>
          <div className="c4">
            <div className="logo">
              <i className="fa-solid fa-gears"></i>
            </div>
            <p>Projects & Consultancy</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
