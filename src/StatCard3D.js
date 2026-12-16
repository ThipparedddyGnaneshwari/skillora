import React from 'react';
import styled from 'styled-components';

const StatCard3D = ({ label, value, trend, icon, colorClass, trendNegative }) => {
  return (
    <StyledWrapper>
      <div className="parent">
        <div className={`card-3d ${colorClass}`}>
          {/* Layer 1: The Glass Overlay */}
          <div className="glass-layer" />
          
          {/* Layer 2: Floating Icon Circles */}
          <div className="icon-group">
            <span className="circle circle1" />
            <span className="circle circle2" />
            <span className="circle circle3">{icon}</span>
          </div>

          {/* Layer 3: The Text Content */}
          <div className="content-layer">
            <span className="stat-label">{label}</span>
            <span className="stat-main-value">{value}</span>
            <div className={`stat-trend-chip ${trendNegative ? 'negative' : ''}`}>
               {trend}
            </div>
          </div>
        </div>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .parent {
    width: 100%;
    height: 180px;
    perspective: 1000px;
  }

  .card-3d {
    height: 100%;
    border-radius: 30px;
    position: relative;
    transition: all 0.5s ease-in-out;
    transform-style: preserve-3d;
    box-shadow: rgba(0, 0, 0, 0.05) 0px 20px 25px -5px;
    display: flex;
    align-items: center;
    padding: 25px;
  }

  /* Color Themes (Matching your Dashboard) */
  .blue { background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); }
  .purple { background: linear-gradient(135deg, #a855f7 0%, #8b5cf6 100%); }
  .green { background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%); }
  .orange { background: linear-gradient(135deg, #f97316 0%, #ea580c 100%); }

  .glass-layer {
    transform-style: preserve-3d;
    position: absolute;
    inset: 8px;
    border-radius: 25px;
    background: linear-gradient(0deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.4) 100%);
    transform: translate3d(0px, 0px, 20px);
    border-left: 1px solid rgba(255, 255, 255, 0.4);
    border-top: 1px solid rgba(255, 255, 255, 0.4);
    pointer-events: none;
  }

  .content-layer {
    display: flex;
    flex-direction: column;
    justify-content: center;
    transform: translate3d(0, 0, 40px);
    z-index: 5;
  }

  .stat-label {
    display: block;
    color: rgba(255, 255, 255, 0.8);
    font-weight: 700;
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 5px;
  }

  .stat-main-value {
    display: block;
    color: #ffffff;
    font-weight: 900;
    font-size: 32px;
    margin-bottom: 10px;
  }

  .stat-trend-chip {
    font-size: 12px;
    font-weight: 700;
    color: #ffffff;
    background: rgba(255, 255, 255, 0.2);
    padding: 4px 10px;
    border-radius: 20px;
    width: fit-content;
  }
  
  .stat-trend-chip.negative {
    background: rgba(239, 68, 68, 0.4);
  }

  /* Icon Layer Logic */
  .icon-group {
    position: absolute;
    right: 20px;
    top: 20px;
    transform-style: preserve-3d;
  }

  .icon-group .circle {
    display: block;
    position: absolute;
    aspect-ratio: 1;
    border-radius: 50%;
    right: 0;
    background: rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(5px);
    transition: all 0.5s ease-in-out;
  }

  .icon-group .circle1 {
    width: 80px;
    transform: translate3d(0, 0, 30px);
  }

  .icon-group .circle2 {
    width: 60px;
    transform: translate3d(10px, 10px, 60px);
    transition-delay: 0.1s;
  }

  .icon-group .circle3 {
    width: 40px;
    transform: translate3d(20px, 20px, 90px);
    display: grid;
    place-content: center;
    font-size: 20px;
    transition-delay: 0.2s;
    background: white;
  }

  /* Hover Animations */
  .parent:hover .card-3d {
    transform: rotate3d(1, -1, 0, 20deg);
    box-shadow: rgba(0, 0, 0, 0.2) 20px 40px 30px -10px;
  }

  .parent:hover .circle2 { transform: translate3d(10px, 10px, 80px); }
  .parent:hover .circle3 { transform: translate3d(20px, 20px, 120px); }
`;

export default StatCard3D;