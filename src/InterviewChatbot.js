import React, { useState, useEffect, useRef } from 'react';
import { supabase } from './supabaseClient';
import './InterviewChatbot.css';

const InterviewChatbot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  
  // Scores state: These control the real-time bars below
  const [scores, setScores] = useState({
    communication: 60,
    technical: 50,
    logic: 55
  });

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // LOAD HISTORY: Pulls only 'chat' type messages
  const loadSession = async () => {
    const { data, error } = await supabase
      .from('chat_messages')
      .select('*')
      .eq('type', 'chat') 
      .order('created_at', { ascending: true });

    if (data && data.length > 0) {
      setMessages(data.map(m => ({
        id: m.id,
        text: m.content,
        sender: m.role === 'user' ? 'user' : 'ai'
      })));
    } else {
      setMessages([{
        id: 1,
        text: "Hello! Welcome to your AI Interview Prep. I'm Skillora's AI Coach. Let's dive in! Can you tell me about a complex Full Stack project you've built recently?",
        sender: 'ai'
      }]);
    }
  };

  useEffect(() => {
    loadSession();
  }, []);

  // RESET/REPEAT FUNCTIONALITY
  const handleResetChat = async () => {
    const confirmReset = window.confirm("Reset your interview session? This will clear this chat but keep your PDF summaries safe.");
    
    if (confirmReset) {
      setIsTyping(true);
      try {
        const { error } = await supabase
          .from('chat_messages')
          .delete()
          .eq('type', 'chat');

        if (error) throw error;

        setMessages([{
          id: Date.now(),
          text: "Session Reset. Hello! Ready to start over? Tell me about a recent technical challenge you solved.",
          sender: 'ai'
        }]);
        setScores({ communication: 60, technical: 50, logic: 55 });
      } catch (err) {
        console.error("Error resetting chat:", err);
      } finally {
        setIsTyping(false);
      }
    }
  };

  const handleSend = async () => {
    if (input.trim() === "" || isTyping) return;

    const userMsg = { id: Date.now(), text: input, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Persist user message
    await supabase.from('chat_messages').insert([
      { role: 'user', content: input, type: 'chat' }
    ]);

    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.REACT_APP_GROQ_API_KEY}` 
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            { 
              role: "system", 
              content: `You are a Senior Technical Interviewer for Skillora. 
              Conduct a professional interview. At the end of EVERY response, you MUST provide an updated cumulative score for the session based on the candidate's performance so far.
              Format your score exactly like this: [SCORE:comm,tech,logic] where values are 0-100.
              Example: "That's an insightful answer about React hooks. [SCORE:85,75,80]"` 
            },
            ...messages.map(m => ({ role: m.sender === 'user' ? 'user' : 'assistant', content: m.text })),
            { role: "user", content: input }
          ]
        })
      });

      const data = await response.json();
      const aiFullText = data.choices[0].message.content;

      // REAL-TIME GRAPH UPDATE LOGIC
      const scoreMatch = aiFullText.match(/\[SCORE:(\d+),(\d+),(\d+)\]/);
      if (scoreMatch) {
        setScores({
          communication: parseInt(scoreMatch[1]),
          technical: parseInt(scoreMatch[2]),
          logic: parseInt(scoreMatch[3])
        });
      }

      const cleanText = aiFullText.replace(/\[SCORE:.*?\]/, '');
      const aiMsg = { id: Date.now() + 1, text: cleanText, sender: 'ai' };

      // Persist AI response
      await supabase.from('chat_messages').insert([
        { role: 'assistant', content: cleanText, type: 'chat' }
      ]);
      
      setMessages(prev => [...prev, aiMsg]);

    } catch (error) {
      console.error("AI Error:", error);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="chatbot-container">
      <div className="chat-window">
        <div className="messages-list">
          {messages.map((msg) => (
            <div key={msg.id} className={`message-bubble ${msg.sender}`}>
              {msg.text}
            </div>
          ))}
          {isTyping && (
            <div className="message-bubble ai typing-indicator">
              AI Coach is evaluating<span>.</span><span>.</span><span>.</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="input-area">
          <div className="input-row">
            <input 
              type="text" 
              placeholder="Type your response here..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            />
            <button className="reset-btn" onClick={handleResetChat} title="Reset Session">
              <span className="reset-icon">🔄</span>
            </button>
            <button className="send-btn" onClick={handleSend} disabled={isTyping}>
              <span className="send-icon">➤</span>
            </button>
          </div>
          <div className="action-buttons">
            <button className="action-btn">🎙 Record Answer</button>
            <button className="action-btn">🔊 Hear Question</button>
          </div>
        </div>
      </div>

      <div className="bottom-sections-grid">
        <div className="section-card">
          <h3 className="section-title">Interview Tips</h3>
          <div className="tips-vertical-list">
            {[
              { id: 1, text: "Think out loud and explain your reasoning" },
              { id: 2, text: "Ask clarifying questions before diving in" },
              { id: 3, text: "Structure your answer using the STAR method" }
            ].map(tip => (
              <div key={tip.id} className="tip-item-card">
                <div className="tip-icon-circle">{tip.id}</div>
                <p>{tip.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="section-card">
          <h3 className="section-title">Live Session Progress</h3>
          <div className="progress-container">
            {/* Communication Bar */}
            <div className="progress-card-item">
              <div className="progress-header">
                <span className="label">Communication</span>
                <span className="value">{(scores.communication / 10).toFixed(1)}/10</span>
              </div>
              <div className="bar-background">
                <div className="bar-fill blue" style={{ width: `${scores.communication}%` }}></div>
              </div>
            </div>

            {/* Technical Bar */}
            <div className="progress-card-item">
              <div className="progress-header">
                <span className="label">Technical Depth</span>
                <span className="value">{(scores.technical / 10).toFixed(1)}/10</span>
              </div>
              <div className="bar-background">
                <div className="bar-fill purple" style={{ width: `${scores.technical}%` }}></div>
              </div>
            </div>

            {/* Logic Bar */}
            <div className="progress-card-item">
              <div className="progress-header">
                <span className="label">Problem Solving</span>
                <span className="value">{(scores.logic / 10).toFixed(1)}/10</span>
              </div>
              <div className="bar-background">
                <div className="bar-fill green" style={{ width: `${scores.logic}%` }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InterviewChatbot;