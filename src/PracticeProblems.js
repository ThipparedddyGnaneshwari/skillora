import React, { useState, useEffect, useMemo } from 'react';
import './PracticeProblems.css';

function PracticeProblems({ context }) {
  const [expandedCategory, setExpandedCategory] = useState(null);
  const dynamicData = context.practiceData || [];

  const [completedIds, setCompletedIds] = useState(() => {
    const saved = localStorage.getItem('practiceProgress');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('practiceProgress', JSON.stringify(completedIds));
  }, [completedIds]);

  const toggleProblem = (id) => {
    setCompletedIds(prev => 
      prev.includes(id) ? prev.filter(pId => pId !== id) : [...prev, id]
    );
  };

  const totalProblems = useMemo(() => {
    return dynamicData.reduce((acc, cat) => acc + (cat.problems?.length || 0), 0);
  }, [dynamicData]);

  const progressPercentage = totalProblems > 0 
    ? Math.round((completedIds.length / totalProblems) * 100) 
    : 0;

  return (
    <div className="practice-arena-container">
      <h1 className="arena-title">Practice Arena</h1>

      {/* Mastery Progress Card */}
      <div className="mastery-card">
        <div className="mastery-header">
          <h2>Mastery Progress</h2>
          <span className="solved-badge">{completedIds.length} / {totalProblems} Solved</span>
        </div>
        <div className="progress-container">
          <div className="progress-track">
            <div className="progress-fill-gradient" style={{ width: `${progressPercentage}%` }}></div>
          </div>
        </div>
      </div>

      {/* Topics List */}
      <div className="topics-list">
        {dynamicData.length > 0 ? dynamicData.map((topic) => {
          const completedInTopic = topic.problems ? topic.problems.filter(p => completedIds.includes(p.id)).length : 0;
          const totalInTopic = topic.problems ? topic.problems.length : 0;
          const isOpen = expandedCategory === topic.category;

          return (
            <div key={topic.category} className="topic-group">
              <div 
                className={`topic-row-card ${isOpen ? 'active' : ''}`}
                onClick={() => setExpandedCategory(isOpen ? null : topic.category)}
              >
                <div className="topic-info-left">
                  <span className="topic-icon-box">{topic.icon || "🎯"}</span>
                  <span className="topic-name-text">{topic.category}</span>
                </div>
                <div className="topic-info-right">
                  <span className="topic-count-text">{completedInTopic} / {totalInTopic}</span>
                  <span className={`chevron ${isOpen ? 'up' : 'down'}`}>▼</span>
                </div>
              </div>

              {isOpen && topic.problems && (
                <div className="expanded-problems-panel">
                  {topic.problems.map((prob) => (
                    <div key={prob.id} className="individual-problem-row">
                      <div className="prob-left">
                        <input 
                          type="checkbox" 
                          className="prob-checkbox"
                          checked={completedIds.includes(prob.id)}
                          onChange={() => toggleProblem(prob.id)}
                          onClick={(e) => e.stopPropagation()}
                        />
                        <span className={`difficulty-tag ${prob.diff}`}>{prob.diff}</span>
                        <span className="prob-title">{prob.title}</span>
                      </div>
                      <button className="solve-btn-action" onClick={() => window.open(prob.url, '_blank')}>
                        Solve
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        }) : (
          <div className="empty-state">
            <p>Analyze your skills to generate personalized practice tasks.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default PracticeProblems;
