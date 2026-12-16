import React, { useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import { motion, AnimatePresence } from 'framer-motion'; 
import './Summarization.css';

pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`;

const Summarization = () => {
  const [file, setFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [notes, setNotes] = useState(null);
  const [stack, setStack] = useState([]);

  const handleFileUpload = (e) => {
    const uploadedFile = e.target.files[0];
    if (uploadedFile) {
      setFile(uploadedFile);
      setNotes(null);
      setStack([]);
    }
  };

  const extractFullText = async (arrayBuffer) => {
    const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
    let fullText = "";
    for (let i = 1; i <= Math.min(pdf.numPages, 15); i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      fullText += content.items.map(s => s.str).join(" ") + "\n";
    }
    return fullText;
  };

  const sendToBack = (id) => {
    setStack((prev) => {
      const cardIndex = prev.findIndex((c) => c.id === id);
      if (cardIndex === -1) return prev;
      const newStack = [...prev];
      const [movedCard] = newStack.splice(cardIndex, 1);
      return [movedCard, ...newStack]; 
    });
  };

  const handleGenerateNotes = async () => {
    if (!file) return;
    setIsProcessing(true);
    try {
      const buffer = await file.arrayBuffer();
      const payload = await extractFullText(buffer);
      
      const turboPrompt = `
        Act as a professional study architect. Return ONLY a JSON object:
        {
          "title": "Title", "overview": "Summary",
          "keyInsights": ["Insight 1", "Insight 2", "Insight 3"],
          "chapters": [{ "title": "Ch Name", "subtopics": [{ "id": "1.1", "topic": "Name", "explanation": "Context" }] }],
          "keyTerms": ["Term: Def"]
        }
      `;

      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.REACT_APP_GROQ_API_KEY}`
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [{ role: "user", content: `${turboPrompt}\n\nCONTENT:\n${payload.substring(0, 25000)}` }],
          response_format: { type: "json_object" }
        })
      });

      const data = await response.json();
      const parsed = JSON.parse(data.choices[0].message.content);
      setNotes(parsed);
      const chapters = parsed.chapters?.map((ch, i) => ({ id: i, content: ch })) || [];
      setStack(chapters.reverse());
    } catch (error) { console.error(error); } finally { setIsProcessing(false); }
  };

  return (
    <div className="summary-container">
      <div className="upload-header">
        <div className="brand">
          <span className="brand-icon">⚡</span>
          <div>
            <h3>Turbo Notes</h3>
            <p>{file ? file.name : "Ready to analyze"}</p>
          </div>
        </div>
        <div className="actions">
          <input type="file" accept=".pdf" onChange={handleFileUpload} id="fileInput" hidden />
          <button className="btn-sec" onClick={() => document.getElementById('fileInput').click()}>
            {file ? "Change" : "Select PDF"}
          </button>
          <button 
            className={`btn-pri ${(!file || isProcessing) ? 'disabled' : ''}`}
            onClick={handleGenerateNotes}
            disabled={!file || isProcessing}
          >
            {isProcessing ? "Processing..." : "Generate Deck"}
          </button>
        </div>
      </div>

      {notes && (
        <div className="main-content-flow">
          <div className="intro-hero">
             <span className="pill-badge">MASTER SUMMARY</span>
             <h1>{notes.title}</h1>
             <p>{notes.overview}</p>
          </div>

          <div className="insights-grid">
            {notes.keyInsights?.map((insight, i) => (
              <div key={i} className="insight-box">
                <span className="bulb">💡</span>
                <p>{insight}</p>
              </div>
            ))}
          </div>

          {/* Centered Deck Wrapper */}
          <div className="deck-wrapper-center">
            <div className="deck-container">
              <AnimatePresence>
                {stack.map((card, index) => {
                  const isTop = index === stack.length - 1;
                  const visualPos = stack.length - 1 - index;
                  return (
                    <motion.div
                      key={card.id}
                      className={`study-card border-grad-${(card.id % 4) + 1}`}
                      onClick={() => isTop && sendToBack(card.id)}
                      drag={isTop ? "x" : false}
                      dragConstraints={{ left: 0, right: 0 }}
                      onDragEnd={(_, info) => {
                        if (Math.abs(info.offset.x) > 120) sendToBack(card.id);
                      }}
                      animate={{
                        y: visualPos * -18,
                        scale: 1 - visualPos * 0.05,
                        zIndex: index,
                        opacity: 1 - visualPos * 0.2,
                      }}
                      whileHover={isTop ? { y: -25 } : {}}
                      transition={{ type: 'spring', stiffness: 250, damping: 22 }}
                    >
                      <div className="card-header-meta">
                         <span className="chapter-label">CHAPTER {card.id + 1}</span>
                      </div>
                      <h2 className="card-title">{card.content?.title}</h2>
                      <div className="card-scroll-body">
                        {card.content?.subtopics?.map((sub, idx) => (
                          <div key={idx} className="subtopic-row">
                            <span className="sub-num">{sub.id}</span>
                            <div className="sub-info">
                              <strong>{sub.topic}</strong>
                              <p>{sub.explanation}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="flip-hint">Click or Swipe to flip</div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>

          <div className="vocab-section">
            <h3>Vocabulary & Key Terms</h3>
            <div className="vocab-list">
              {notes.keyTerms?.map((term, i) => (
                <div key={i} className="vocab-tag">{term}</div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Summarization;