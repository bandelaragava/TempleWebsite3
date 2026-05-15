import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Send, Bot, Sparkles, AlertCircle } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import './ProblemSolver.css';

const ProblemSolver = () => {
  const { siteContent } = useSite();
  const problems = siteContent.aiGuide?.problems || [];
  
  const [selected, setSelected] = useState(null);
  const [chat, setChat] = useState([]);
  const [input, setInput] = useState('');

  const handleSelect = (problem) => {
    setSelected(problem);
    const newMessage = {
      type: 'bot',
      text: `I understand you are facing ${problem.label}. Lord Shiva is the ultimate healer. Here is a spiritual remedy for you:`,
      remedy: problem.remedy
    };
    setChat([newMessage]);
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { type: 'user', text: input };
    setChat([...chat, userMsg]);
    
    // Simulate AI thinking
    setTimeout(() => {
      const botMsg = { 
        type: 'bot', 
        text: "Mahadev hears your prayers. I suggest you perform Bilva Archana and chant 'Om Namah Shivaya' to find peace." 
      };
      setChat(prev => [...prev, botMsg]);
    }, 1000);
    setInput('');
  };

  return (
    <section id="problem-solver" className="problem-solver section-padding">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="gold-text">AI Shiva <span className="white-text">Guide</span></h2>
          <p>{siteContent.aiGuide.intro || "Seek spiritual remedies for life's challenges through divine wisdom"}</p>
        </div>

        <div className="solver-container glass-morphism">
          <div className="problem-sidebar">
            <h3>What is troubling you?</h3>
            <div className="problem-list">
              {problems.map(p => (
                <button 
                  key={p.id} 
                  className={`problem-btn ${selected?.id === p.id ? 'active' : ''}`}
                  onClick={() => handleSelect(p)}
                >
                  <span className="p-icon">{p.icon || '🕉️'}</span>
                  <span className="p-label">{p.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="chat-window">
            <div className="chat-header">
              <Bot size={20} />
              <span>Spiritual Assistant</span>
            </div>
            
            <div className="chat-messages">
              {chat.length === 0 && (
                <div className="chat-placeholder">
                  <Sparkles size={40} />
                  <p>Select a concern or type your problem below to receive guidance.</p>
                </div>
              )}
              {chat.map((msg, i) => (
                <div key={i} className={`message ${msg.type}`}>
                  <div className="message-content">
                    {msg.text}
                    {msg.remedy && (
                      <div className="remedy-box">
                        <AlertCircle size={16} />
                        <p>{msg.remedy}</p>
                        <Link to="/seva" className="btn-secondary sm">Book This Seva</Link>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="chat-input-area">
              <input 
                type="text" 
                placeholder="Type your concern here... (e.g. 'I feel stressed')" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              />
              <button className="send-btn" onClick={handleSend}><Send size={20} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolver;
