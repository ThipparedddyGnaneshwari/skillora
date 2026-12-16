import React from 'react';
import styled, { keyframes } from 'styled-components';

// 1. Move the grow animation OUTSIDE and make it generic
const growAnimation = keyframes`
  0% { width: 0; opacity: 0; }
  100% { opacity: 1; }
`;

const ripple = keyframes`
  0% { transform: translate(-50%, -50%) scale(0.5); opacity: 0.6; }
  100% { transform: translate(-50%, -50%) scale(1.8); opacity: 0; }
`;

const SkillBar = ({ name, percentage, gradient }) => {
  return (
    <BarWrapper>
      <div className="skill-labels">
        <span className="skill-name">{name}</span>
        <span className="skill-perc-tag">{percentage}%</span>
      </div>
      
      <div className="progress-container-cyber">
        {/* Pass percentage and gradient as PROPS to the styled component */}
        <ProgressFillCyber 
          $width={percentage} 
          $bg={gradient} 
        >
          <div className="ripple-overlay" />
        </ProgressFillCyber>
        <div className="glass-shine" />
      </div>
    </BarWrapper>
  );
};

// 2. This Styled Component now handles the animation logic safely
const ProgressFillCyber = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  border-radius: 50px;
  z-index: 1;
  box-shadow: 0 0 20px rgba(0,0,0,0.1);
  
  /* Use props to set dynamic width and background */
  width: ${props => props.$width}%;
  background: ${props => props.$bg};
  
  /* Use the keyframe here instead of inline style */
  animation: ${growAnimation} 1.5s cubic-bezier(0.17, 0.67, 0.83, 0.67) forwards;
`;

const BarWrapper = styled.div`
  margin-bottom: 35px;
  width: 100%;

  .skill-labels {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
  }

  .skill-name {
    font-weight: 800;
    color: #1e293b;
    font-size: 16px;
    letter-spacing: -0.5px;
  }

  .skill-perc-tag {
    font-weight: 900;
    font-size: 12px;
    color: #3b82f6;
    background: #eff6ff;
    padding: 3px 12px;
    border-radius: 50px;
    border: 1px solid #dbeafe;
  }

  .progress-container-cyber {
    position: relative;
    width: 100%;
    height: 16px;
    background: #e2e8f0; 
    border-radius: 50px;
    overflow: hidden;
    box-shadow: inset 0 2px 4px rgba(0,0,0,0.05);
  }

  .ripple-overlay {
    position: absolute;
    top: 50%;
    left: 30%;
    width: 80px;
    height: 80px;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.6), transparent);
    animation: ${ripple} 3s infinite ease-out;
    z-index: 2;
  }

  .glass-shine {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 50%;
    background: linear-gradient(to bottom, rgba(255,255,255,0.2), transparent);
    z-index: 3;
    pointer-events: none;
  }
`;

export default SkillBar;