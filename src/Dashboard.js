import React from 'react';
import StatCard3D from './StatCard3D';
import SkillBar from './SkillBar';
import SessionHistory from './SessionHistory'; 
import './Dashboard.css';

const Dashboard = ({ context }) => {
  const currentSkills = context.skills || [];
  const gaps = context.topGaps || [];
  const roadmap = context.roadmapSteps || [];
  const selectedRole = context.stream || "No Role Selected";

  const skillsCount = currentSkills.length;
  const gapsCount = gaps.length;
  const progressValue = roadmap.length > 0 ? 35 : 0;

  const gradients = [
    "linear-gradient(90deg, #00f260, #0575e6)", 
    "linear-gradient(90deg, #8e2de2, #4a00e0)", 
    "linear-gradient(90deg, #ff9a9e, #fecfef)", 
    "linear-gradient(90deg, #f093fb, #f5576c)", 
    "linear-gradient(90deg, #5ee7df, #b490d2)"
  ];

  return (
    <div className="dashboard-container-fluid">
      {/* HEADER: No box */}
      <header className="page-header-minimal">
        <div className="header-content">
          <h1>Dashboard <span className="wave">👋</span></h1>
          <p>Your personalized skill-building command center</p>
        </div>
        <div className="header-date">
          {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
        </div>
      </header>

      {/* 3D STATS: Naturally floating */}
      <div className="stats-grid-standalone">
        <StatCard3D label="Skills Analyzed" value={skillsCount} trend="+2 this week" icon="⚡" colorClass="blue" />
        <StatCard3D label="Skill Gaps" value={gapsCount} trend="Action Required" icon="🎯" colorClass="purple" trendNegative={gapsCount > 0} />
        <StatCard3D label="Overall Progress" value={`${progressValue}%`} trend="On Track" icon="📈" colorClass="green" />
        <StatCard3D label="Streak" value="12 days" trend="Personal Best!" icon="🔥" colorClass="orange" />
      </div>

      <div className="dashboard-layout-split">
        {/* LEFT: CYBER SKILLS (No white box) */}
        <section className="expertise-clean-section">
          <div className="section-title-row">
            <h2>Expertise Levels <span className="pulse-dot-small"></span></h2>
            <button className="view-all-link">View All Expertise →</button>
          </div>
          <div className="skills-list-minimal">
            {currentSkills.length > 0 ? currentSkills.map((skill, index) => (
              <SkillBar 
                key={index}
                name={skill}
                percentage={85} 
                gradient={gradients[index % gradients.length]}
              />
            )) : (
              <p className="no-data-text">No skills analyzed yet.</p>
            )}
          </div>
        </section>

        {/* RIGHT: PATH & ACTIVITY (Small floating cards) */}
        <section className="side-panel-standalone">
          <div className="path-card-standalone">
            <p className="tiny-label">Target Path</p>
            <h3>{selectedRole}</h3>
            <div className="path-icon-float">🚀</div>
            <button className="path-edit-btn" onClick={() => window.location.href='/skills'}>Change</button>
          </div>
          
          <div className="activity-log-standalone">
            <h4>Recent Activity</h4>
            <SessionHistory />
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;