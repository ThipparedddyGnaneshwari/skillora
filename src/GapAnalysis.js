import React, { useState } from 'react';
import { supabase } from './supabaseClient'; 
import './GapAnalysis.css';

const GapAnalysis = ({ context }) => {
  const [isSyncing, setIsSyncing] = useState(false);

  // 1. Pull dynamic data from AI Context
  const missingSkills = context.topGaps || [];
  const timelinePhases = context.roadmapSteps || [];
  const targetRole = context.stream || "Target Role";

  // 2. Dynamic Stats Calculation
  const highPriorityCount = missingSkills.filter(s => s.priority.toLowerCase().includes('high')).length;
  const avgRelevance = missingSkills.length > 0 
    ? Math.round(missingSkills.reduce((acc, curr) => acc + curr.relevance, 0) / missingSkills.length) 
    : 0;

  const syncToAgentMemory = async () => {
    setIsSyncing(true);
    try {
      const { error } = await supabase
        .from('agent_sessions')
        .insert([
          { 
            task_input: `Career Analysis for ${targetRole}`,
            status: "Success",
            plan: { skills_identified: missingSkills.length, details: missingSkills }, 
            agent_logs: [{ message: "Llama 3.3 dynamically identified skill gaps." }]
          }
        ]);

      if (error) throw error;
      alert("Agent Memory Updated Successfully! ✅");
    } catch (error) {
      console.error("Sync Error:", error.message);
      alert("Sync Failed: " + error.message);
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <div className="gap-analysis-container">
      <header className="gap-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="header-text">
          <h1>Skill Gap Analysis: {targetRole}</h1>
          <p>Market requirements for 2026 based on your profile</p>
        </div>

        <button 
          onClick={syncToAgentMemory} 
          disabled={isSyncing}
          className="sync-btn"
          style={{
            padding: '10px 20px',
            backgroundColor: isSyncing ? '#64748b' : '#10b981',
            color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
          }}
        >
          {isSyncing ? "Saving to Cloud..." : "Sync Agent Memory"}
        </button>
      </header>

      <div className="stats-grid">
        <div className="stat-card pop-effect">
          <div className="stat-info">
            <span>Skills to Acquire</span>
            <h2>{missingSkills.length}</h2>
          </div>
          <div className="stat-icon alert">!</div>
        </div>
        <div className="stat-card pop-effect">
          <div className="stat-info">
            <span>High Priority</span>
            <h2>{highPriorityCount}</h2>
          </div>
          <div className="stat-icon trend">↗</div>
        </div>
        <div className="stat-card pop-effect">
          <div className="stat-info">
            <span>Avg. Relevance</span>
            <h2>{avgRelevance}%</h2>
          </div>
          <div className="stat-icon check">✓</div>
        </div>
      </div>

      <section className="missing-skills-section">
        <h3 className="section-title">Missing Skills by Priority</h3>
        {missingSkills.length > 0 ? missingSkills.map((skill, index) => (
          <div key={index} className="skill-item-card pop-effect">
            <div className="skill-header">
              <div className="skill-title-group">
                <span className="skill-name">{skill.name}</span>
                <span className={`badge-pill priority-${skill.priority.toLowerCase().replace(/\s+/g, '-')}`}>
                  {skill.priority}
                </span>
                <span className="badge-pill category-tag">{skill.category}</span>
              </div>
              <a href={skill.url} target="_blank" rel="noopener noreferrer">
                <button className="learn-now-btn">Learn Now</button>
              </a>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${skill.relevance}%` }}></div>
            </div>
            <p className="relevance-label">{skill.relevance}% relevance to your target role</p>
          </div>
        )) : <p>No gaps identified. You're ready!</p>}
      </section>

      <div className="roadmap-summary-grid">
        <div className="summary-card pop-effect">
          <h3 className="card-title">Recommended Learning Order</h3>
          <ul className="learning-list">
            {missingSkills.slice(0, 5).map((skill, index) => (
              <li key={index} className="learning-list-item">
                <span className="order-number pop-dot">{index + 1}</span>
                <div className="list-text">
                  <p className="list-skill-name">{skill.name}</p>
                  <p className="list-skill-cat">{skill.category}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="summary-card pop-effect">
          <h3 className="card-title">Learning Timeline</h3>
          <div className="timeline-container">
            {timelinePhases.map((item, i) => (
              <div key={i} className="timeline-row pop-effect">
                <div className="timeline-content">
                  <span className="phase-label">Phase {item.id || i + 1}</span>
                  <span className="phase-title">{item.title}</span>
                </div>
                <span className="timeline-duration-badge">{item.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="quick-stats-section">
        <h3 className="section-title">Quick Stats</h3>
        <div className="quick-stats-footer">
          <div className="footer-card pop-effect">
            <p className="footer-val blue">8-12 Weeks</p>
            <p className="footer-label">Estimated Learning Time</p>
          </div>
          <div className="footer-card pop-effect">
            <p className="footer-val purple">15+ Hours</p>
            <p className="footer-label">Recommended Weekly Study</p>
          </div>
          <div className="footer-card pop-effect">
            <p className="footer-val green">90% Success</p>
            <p className="footer-label">Success Rate with Our Path</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GapAnalysis;