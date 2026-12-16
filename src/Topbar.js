import React from "react";
import { useLocation, Link } from "react-router-dom"; // Add Link here
import { FaBell, FaCog, FaUserCircle } from "react-icons/fa";
import "./Topbar.css";

function Topbar() {
  const location = useLocation();

  const titleMap = {
    "/": "Dashboard Overview",
    "/skills": "Skills Input & Analysis",
    "/gap": "Skill Gap Analysis",
    "/roadmap": "Personalized Learning Roadmap",
    "/practice": "Practice Arena",
    "/chatbot": "AI Interview Coach",
    "/summary": "Smart Summarization",
    "/profile": "My Profile", // Added profile to title map
  };

  const currentTitle = titleMap[location.pathname] || "Skillora";

  return (
    <div className="topbar">
      <h1 className="topbar-title">{currentTitle}</h1>

      <div className="topbar-actions">
        <div className="action-icon">
          <FaBell />
          <span className="badge"></span>
        </div>
        <div className="action-icon">
          <FaCog />
        </div>
        {/* Wrap this in a Link to Profile */}
        <Link to="/profile" style={{ textDecoration: 'none' }}>
          <div className="profile-box">
            <FaUserCircle className="profile-avatar" />
          </div>
        </Link>
      </div>
    </div>
  );
}

export default Topbar;