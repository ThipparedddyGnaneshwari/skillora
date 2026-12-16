import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaHome, FaBolt, FaBrain, FaBook, FaChartBar, FaComments, FaFileAlt } from "react-icons/fa";
import "./Sidebar.css";

function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { path: "/", name: "Dashboard", icon: <FaHome className="icon" /> },
    { path: "/skills", name: "Skills Input", icon: <FaBolt className="icon" /> },
    { path: "/gap", name: "Gap Analysis", icon: <FaBrain className="icon" /> },
    { path: "/roadmap", name: "Learning Roadmap", icon: <FaBook className="icon" /> },
    { path: "/practice", name: "Practice Problems", icon: <FaChartBar className="icon" /> },
    { path: "/chatbot", name: "Interview Chatbot", icon: <FaComments className="icon" /> },
    { path: "/summary", name: "Summarization", icon: <FaFileAlt className="icon" /> },
  ];

  return (
    <div className="sidebar">
      <div className="logo-section">
        <div className="logo-box">🧠</div>
        <h2>Skillora</h2>
      </div>

      <ul className="menu">
        {menuItems.map((item) => (
          <li key={item.path} className={location.pathname === item.path ? "active" : ""}>
            <Link to={item.path}>
              {item.icon} <span>{item.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;