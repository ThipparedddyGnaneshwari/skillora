import React, { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom"; 
import "./SkillsInput.css";

function SkillsInput({ onUpdate, initialData }) {
  // FIX 1: Check localStorage first if initialData isn't provided by the parent
  const [skills, setSkills] = useState(() => {
    if (initialData?.skills) return initialData.skills;
    const savedSkills = localStorage.getItem('savedSkills');
    return savedSkills ? JSON.parse(savedSkills) : ["JavaScript", "React", "CSS"];
  });
  
  const [selectedRole, setSelectedRole] = useState(() => {
    if (initialData?.stream) return initialData.stream;
    const savedRole = localStorage.getItem('savedRole');
    return savedRole || "Full Stack Developer";
  });

  const [skill, setSkill] = useState("");
  const [availableRoles, setAvailableRoles] = useState([
    "Full Stack Developer", "Frontend Developer", "Backend Developer", 
    "Data Scientist", "DevOps Engineer", "Mobile App Developer", 
    "AI/ML Engineer", "Cybersecurity Analyst", "Cloud Architect", 
    "UI/UX Designer", "Product Manager", "Data Engineer",
    "Blockchain Developer", "QA Automation Engineer", "Embedded Systems Engineer",
    "Game Developer", "Systems Administrator", "Database Administrator"
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  // FIX 1 (Cont): Sync state changes to localStorage so they persist across navigation
  useEffect(() => {
    localStorage.setItem('savedSkills', JSON.stringify(skills));
  }, [skills]);

  useEffect(() => {
    localStorage.setItem('savedRole', selectedRole);
  }, [selectedRole]);

  useEffect(() => {
    if (initialData?.skills) setSkills(initialData.skills);
    if (initialData?.stream) {
      setSelectedRole(initialData.stream);
      if (!availableRoles.includes(initialData.stream)) {
        setAvailableRoles(prev => [initialData.stream, ...prev]);
      }
    }
  }, [initialData, availableRoles]);

  const filteredRoles = useMemo(() => {
    return availableRoles.filter(role => 
      role.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, availableRoles]);

  const addSkill = () => {
    if (skill.trim() !== "") {
      setSkills([...skills, skill]);
      setSkill("");
    }
  };

  const removeSkill = (index) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  const addNewRole = () => {
    const newRole = searchTerm.trim();
    if (newRole !== "" && !availableRoles.includes(newRole)) {
      setAvailableRoles([newRole, ...availableRoles]);
      setSelectedRole(newRole);
      setSearchTerm("");
    }
  };

  const handleDeleteRole = (roleToDelete) => {
    setAvailableRoles(prevRoles => prevRoles.filter(r => r !== roleToDelete));
    if (selectedRole === roleToDelete) {
      setSelectedRole("");
    }
  };

  const handleAnalyze = async () => {
    onUpdate({ loading: true });
    
    const apiKey = process.env.REACT_APP_GROQ_API_KEY;

    // FIX 2: Explicitly instructed the LLM to generate 6 to 8 steps in the roadmap
    const prompt = `
      STRICT REQUIREMENT: Perform a career gap analysis for the role: "${selectedRole}".
      Current Skills: ${skills.join(", ")}.

      You MUST return a JSON object exactly like this, but CUSTOMIZED for ${selectedRole}:
      {
        "stream": "${selectedRole}",
        "topGaps": [
          {
            "name": "Specific ${selectedRole} Skill", 
            "priority": "High", 
            "category": "Domain Knowledge", 
            "relevance": 95, 
            "url": "https://www.google.com/search?q=learn+${selectedRole.replace(/\s+/g, '+')}+skills"
          }
        ],
        "roadmapSteps": [
          // IMPORTANT: You MUST generate between 6 to 8 detailed roadmap steps here, progressing from basics to advanced.
          {
            "id": 1, 
            "title": "Mastering ${selectedRole} Core", 
            "desc": "Foundational step for ${selectedRole}", 
            "details": "Step-by-step technical guide for ${selectedRole}", 
            "time": "3 Weeks"
          }
        ],
        "practiceData": [
          {
            "category": "${selectedRole} Technical Challenge", 
            "icon": "🚀", 
            "problems": [{"id": 101, "title": "Real-world ${selectedRole} Project", "diff": "H", "url": "https://github.com"}]
          }
        ]
      }
      DO NOT return Full Stack Developer data unless that is the selected role.
      Ensure the roadmapSteps array contains at least 6 items.`;

    try {
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [{ role: "user", content: prompt }],
          response_format: { type: "json_object" },
          temperature: 0.9 
        })
      });

      const data = await response.json();
      const result = JSON.parse(data.choices[0].message.content);

      onUpdate({ 
        stream: result.stream || selectedRole,
        topGaps: result.topGaps,
        roadmapSteps: result.roadmapSteps,
        practiceData: result.practiceData, 
        skills: skills, 
        loading: false 
      });
      
      navigate("/gap");
    } catch (error) {
      console.error("Analysis Error:", error);
      onUpdate({ loading: false });
    }
  };

  return (
    <div className="skills-container">
      <h1>Skills Input Form</h1>
      <p>Analyze your current skill set against industry requirements.</p>

      <div className="skills-box">
        <h3>Your Current Skills</h3>
        <div className="skill-input">
          <input 
            type="text" 
            value={skill} 
            onChange={(e) => setSkill(e.target.value)} 
            placeholder="Add skill..." 
            onKeyPress={(e) => e.key === 'Enter' && addSkill()}
          />
          <button onClick={addSkill}>+ Add</button>
        </div>
        <div className="skill-tags">
          {skills.map((s, i) => (
            <span key={i} className="tag">
              {s} <button onClick={() => removeSkill(i)}>×</button>
            </span>
          ))}
        </div>
      </div>

      <div className="role-box">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
          <h3 style={{ margin: 0 }}>Target Role</h3>
          
          <div style={{ display: 'flex', gap: '8px' }}>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <svg 
                style={{ position: 'absolute', left: '14px', width: '20px', height: '20px', fill: '#9aa0a6', pointerEvents: 'none' }} 
                focusable="false" 
                xmlns="http://www.w3.org/2000/svg" 
                viewBox="0 0 24 24"
              >
                <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"></path>
              </svg>
              <input 
                type="text" 
                placeholder="Search or add role..." 
                className="google-search-input" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addNewRole()}
              />
            </div>

            <button 
              onClick={addNewRole}
              style={{
                padding: '8px 16px',
                backgroundColor: '#2563EB',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              + Add
            </button>
          </div>
        </div>
        
        <div className="roles-scroll-container">
          <div className="roles">
            {filteredRoles.length > 0 ? (
              filteredRoles.map(r => (
                <div 
                  key={r} 
                  className={`role ${selectedRole === r ? "active-role" : ""}`} 
                  onClick={() => setSelectedRole(r)}
                  onDoubleClick={() => handleDeleteRole(r)}
                  title="Double-click to remove this role"
                  style={{ userSelect: 'none' }}
                >
                  <h4>{r}</h4>
                  <div className={`radio-circle ${selectedRole === r ? "filled" : ""}`}></div>
                </div>
              ))
            ) : (
              <div style={{ padding: '20px', color: '#64748b' }}>
                Role not found. Click <b>+ Add</b> to create "{searchTerm}".
              </div>
            )}
          </div>
        </div>
      </div>

      <button className="analyze-btn" onClick={handleAnalyze}>Analyze Skills →</button>
    </div>
  );
}

export default SkillsInput;