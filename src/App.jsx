import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginSection from "./components/LoginSection";
import Dashboard from "./components/SubPages/Dashboard";
import Register from "./components/Register";
import Loginpage from "./components/Loginpage";
import Main from "./components/Main";
import AdminDashboard from "./components/AdminDashboard";

function App() {
  const [data, setData] = useState([]);
  const [filename, setfilename] = useState([]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginSection />} />
        <Route path="/login" element={<Loginpage />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/main/*" element={<Main />}>
          <Route path="dashboard" element={<Dashboard />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
