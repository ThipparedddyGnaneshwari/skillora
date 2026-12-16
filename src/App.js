import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { supabase } from "./supabaseClient";

// Component Imports
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import Auth from "./Auth";
import LearningRoadmap from "./LearningRoadmap";
import PracticeProblems from "./PracticeProblems"; 
import Dashboard from "./Dashboard";
import Profile from "./Profile";
import InterviewChatbot from "./InterviewChatbot";
import Summarization from "./Summarization";
import SkillsInput from "./SkillsInput";
import GapAnalysis from "./GapAnalysis"; 
import NetworkBackground from "./NetworkBackground"; // Your background component

import "./App.css";

function App() {
  const [session, setSession] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);

  const [marketContext, setMarketContext] = useState({
    stream: "", 
    skills: [], 
    topGaps: [], 
    roadmapSteps: [], 
    practiceData: [], 
    loading: false
  });

  const updateMarketData = (newData) => {
    setMarketContext((prev) => ({ ...prev, ...newData }));
  };

  useEffect(() => {
    // Check initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoadingAuth(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loadingAuth) return <div className="loader-full-screen">Checking session...</div>;

  return (
    <>
      {/* 1. PLACED BACKGROUND HERE AT THE ROOT LEVEL */}
      {/* Note: NetworkBackground already contains the overlay div, so we just drop this here! */}
      <NetworkBackground />

      <div className="app-container">
        {!session ? (
          <Auth />
        ) : (
          <>
            <Sidebar />
            <main className="main-content">
              <Topbar />
              
              {/* SHARP & COMPACT AI ENGINE WRAPPER */}
              <div className="agent-engine-wrapper">
                <div className="agent-status-bar-compact">
                  <div className="agent-info">
                    <span className="pulse-dot">●</span>
                    <span className="agent-label">Llama 3.3 Agent:</span>
                    <span className="agent-status-text">
                      {marketContext.loading ? (
                        <span className="analyzing-text">Analyzing 2026 Market Trends...</span>
                      ) : (
                        marketContext.stream ? (
                          <span className="monitoring-text">Monitoring {marketContext.stream}</span>
                        ) : (
                          "Awaiting Selection..."
                        )
                      )}
                    </span>
                  </div>
                  {marketContext.loading && <div className="spinner-mini"></div>}
                </div>
              </div>

              <div className="scroll-view">
                <Routes>
                  <Route path="/" element={<Dashboard context={marketContext} />} />
                  <Route path="/skills" element={<SkillsInput onUpdate={updateMarketData} />} /> 
                  <Route path="/gap" element={<GapAnalysis context={marketContext} onUpdate={updateMarketData} />} /> 
                  <Route path="/roadmap" element={<LearningRoadmap context={marketContext} />} />
                  <Route path="/practice" element={<PracticeProblems context={marketContext} />} />
                  <Route path="/profile" element={<Profile session={session} />} />
                  <Route path="/chatbot" element={<InterviewChatbot />} />
                  <Route path="/summary" element={<Summarization />} />
                  <Route path="*" element={<Navigate to="/" />} />
                </Routes>
              </div>
            </main>
          </>
        )}
      </div>
    </>
  );
}

export default App;