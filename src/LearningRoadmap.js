import React, { useState, useEffect } from "react";
import Confetti from "react-confetti";
import "./LearningRoadmap.css";

function LearningRoadmap({ context }) {
  const [activeStep, setActiveStep] = useState(null);
  const [checkedSteps, setCheckedSteps] = useState([]);
  
  // NEW: State to control if the popup is visible
  const [showPopup, setShowPopup] = useState(false);

  const roadmapData = context.roadmapSteps || [];

  const handleToggle = (id) => {
    setCheckedSteps((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const getProgress = () => {
    if (roadmapData.length === 0 || checkedSteps.length === 0) return 0;
    const highestIndex = Math.max(...roadmapData.map((s, i) => 
      checkedSteps.includes(s.id || i + 1) ? i + 1 : 0
    ));
    return (highestIndex / roadmapData.length) * 100;
  };

  const progressHeight = getProgress();
  
  const isCompleted = roadmapData.length > 0 && checkedSteps.length === roadmapData.length;

  // NEW: Automatically show the popup when isCompleted becomes true
  useEffect(() => {
    if (isCompleted) {
      setShowPopup(true);
    }
  }, [isCompleted]);

  return (
    <div className="roadmap-wrapper">
      
      {/* Confetti */}
      {isCompleted && (
        <Confetti 
          width={window.innerWidth} 
          height={window.innerHeight} 
          recycle={false} 
          numberOfPieces={400} 
          gravity={0.15}
          style={{ zIndex: 10000 }} // Ensure confetti is above the popup
        />
      )}

      {/* NEW: The Popup Overlay */}
      {showPopup && (
        <div 
          onClick={() => setShowPopup(false)} // Clicking the background closes it
          style={{
            position: "fixed",
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: "rgba(15, 23, 42, 0.6)", // Dark semi-transparent background
            backdropFilter: "blur(4px)", // Modern blur effect
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
            cursor: "pointer", // Lets them know they can click
            animation: "fadeIn 0.3s ease-in-out"
          }}
        >
          <div 
            onClick={(e) => e.stopPropagation()} // Prevents clicks inside the white box from closing it
            style={{
              background: "white",
              padding: "40px 30px",
              borderRadius: "24px",
              textAlign: "center",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
              maxWidth: "400px",
              transform: "translateY(-20px)",
              cursor: "default"
            }}
          >
            <h2 style={{ fontSize: "32px", margin: "0 0 15px 0", color: "#1e293b" }}>
              🎉 Fantastic Job! 🎉
            </h2>
            <p style={{ color: "#64748b", fontSize: "18px", lineHeight: "1.6", margin: "0 0 20px 0" }}>
              You have successfully completed your learning roadmap. Keep building and growing!
            </p>
            <p style={{ color: "#cbd5e1", fontSize: "14px", margin: 0 }}>
              (Click anywhere to close)
            </p>
          </div>
        </div>
      )}

      {/* SVG Background Layer */}
      <div className="svg-container">
        <svg 
          width="100%" 
          height="100%" 
          viewBox="0 0 400 800" 
          preserveAspectRatio="none"
          style={{ minHeight: `${roadmapData.length * 150}px` }} 
        >
          <path 
            d="M 200 0 C 200 100, 50 150, 50 250 C 50 350, 350 450, 350 550 C 350 650, 200 700, 200 800" 
            stroke="#cbd5e1" 
            strokeWidth="4" 
            fill="none" 
            strokeDasharray="10,10" 
          />
          <path 
            className="progress-path"
            d="M 200 0 C 200 100, 50 150, 50 250 C 50 350, 350 450, 350 550 C 350 650, 200 700, 200 800" 
            stroke="#4f8cff" 
            strokeWidth="5" 
            fill="none"
            style={{ 
              transition: "stroke-dashoffset 0.8s ease-in-out",
              strokeDasharray: 1000, 
              strokeDashoffset: 1000 - (progressHeight * 10) 
            }}
          />
        </svg>
      </div>

      {/* Content Layer */}
      <div className="roadmap-items">
        {roadmapData.length > 0 ? (
          roadmapData.map((step, index) => {
            const stepId = step.id || index + 1;
            const isChecked = checkedSteps.includes(stepId);
            const isOpen = activeStep === stepId;
            const isLeft = index % 2 === 0;

            const isPreviousStepChecked = index === 0 || checkedSteps.includes(roadmapData[index - 1].id || index);
            const isDisabled = !isPreviousStepChecked;

            return (
              <div key={stepId} className={`roadmap-row ${isLeft ? "left-align" : "right-align"}`}>
                <div 
                  className={`roadmap-card ${isChecked ? "completed" : ""} ${isOpen ? "expanded" : ""} ${isDisabled ? "locked-step" : ""}`}
                  style={{ 
                    position: 'relative', 
                    cursor: isDisabled ? 'not-allowed' : 'pointer',
                    opacity: isDisabled ? 0.7 : 1 
                  }} 
                  onClick={() => !isDisabled && setActiveStep(isOpen ? null : stepId)}
                >
                  <div className={`anchor-node ${isChecked ? "node-done" : ""}`}></div>

                  <input 
                    type="checkbox" 
                    checked={isChecked} 
                    disabled={isDisabled}
                    onChange={() => handleToggle(stepId)}
                    onClick={(e) => e.stopPropagation()} 
                    style={{ 
                      position: 'absolute', 
                      top: '15px', 
                      right: '15px', 
                      cursor: isDisabled ? 'not-allowed' : 'pointer', 
                      transform: 'scale(1.4)',
                      accentColor: '#4f8cff'
                    }}
                  />

                  <div className="card-inner-content">
                    <span className="step-tag">
                      {isDisabled ? "🔒 Locked" : `Step ${stepId} • ${step.time}`}
                    </span>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>

                  {isOpen && (
                    <div className="extra-content">
                      <hr />
                      <p>{step.details}</p>
                      {step.courses && (
                        <ul>{step.courses.map((c, i) => <li key={i}>{c}</li>)}</ul>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })
        ) : (
          <div className="no-roadmap">
            <h2>No Roadmap Found</h2>
            <p>Please complete the Skill Analysis first.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default LearningRoadmap;