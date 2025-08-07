import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiSend, 
  FiTrash2, 
  FiUser, 
  FiCpu, 
  FiAlertCircle,
  FiZap,
  FiActivity,
  FiSearch
} from 'react-icons/fi';
import './App.css';

const mockHistory = [
  { id: 1, title: 'Chat with Scira', date: '2024-06-01' },
  { id: 2, title: 'Chain Mode Test', date: '2024-06-02' },
  { id: 3, title: 'DeepSeek Research', date: '2024-06-03' },
];

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedModel, setSelectedModel] = useState('chain'); // 'scira', 'deepseek', 'chain'
  const messagesEndRef = useRef(null);
  const [selectedHistory, setSelectedHistory] = useState(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: input,
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:5000/chain', { 
        input,
        model: selectedModel 
      });
      
      const aiMessage = {
        id: Date.now() + 1,
        type: 'ai',
        content: res.data.output,
        model: selectedModel,
        timestamp: new Date().toLocaleTimeString()
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (err) {
      const errorMessage = {
        id: Date.now() + 1,
        type: 'error',
        content: 'Something went wrong. Please try again.',
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
  };

  const getModelDisplayName = (model) => {
    switch (model) {
      case 'scira': return 'Scira';
      case 'deepseek': return 'DeepSeek';
      case 'chain': return 'Scira + DeepSeek Chain';
      default: return model;
    }
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar-header">
          <span className="sidebar-title">History</span>
        </div>
        <ul className="history-list">
          {mockHistory.map((item) => (
            <li
              key={item.id}
              className={`history-item${selectedHistory === item.id ? ' selected' : ''}`}
              onClick={() => setSelectedHistory(item.id)}
            >
              <div className="history-title">{item.title}</div>
              <div className="history-date">{item.date}</div>
            </li>
          ))}
        </ul>
      </aside>
      <div className="background-animation">
        <div className="gradient-bg"></div>
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
      </div>

      <div className="container">
        <motion.header 
          className="header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="logo">
            <motion.div 
              className="logo-icon"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <FiZap size={40} />
            </motion.div>
            <h1>Nexus AI</h1>
            <span className="subtitle">Scira + DeepSeek Integration</span>
          </div>
          
          <div className="model-selector">
            <label>Select Model:</label>
            <select 
              value={selectedModel} 
              onChange={(e) => setSelectedModel(e.target.value)}
              className="model-select"
            >
              <option value="chain">🔗 Chain (Scira + DeepSeek)</option>
              <option value="scira">🧠 Scira Only</option>
              <option value="deepseek">🔍 DeepSeek Only</option>
            </select>
          </div>
        </motion.header>

        <div className="chat-container">
          <div className="messages">
            {messages.length === 0 && (
              <motion.div 
                className="welcome-message"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
              >
                <motion.div 
                  className="welcome-icon"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <FiZap size={60} />
                </motion.div>
                <h2>Welcome to Nexus AI</h2>
                <p>Choose your preferred AI model and start a conversation!</p>
                <div className="model-info">
                  <motion.div 
                    className="model-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    whileHover={{ y: -5, scale: 1.02 }}
                  >
                    <h3><FiZap size={20} /> Chain Mode</h3>
                    <p>Combines Scira and DeepSeek for enhanced responses</p>
                  </motion.div>
                  <motion.div 
                    className="model-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    whileHover={{ y: -5, scale: 1.02 }}
                  >
                    <h3><FiActivity size={20} /> Scira</h3>
                    <p>Specialized in creative and analytical tasks</p>
                  </motion.div>
                  <motion.div 
                    className="model-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    whileHover={{ y: -5, scale: 1.02 }}
                  >
                    <h3><FiSearch size={20} /> DeepSeek</h3>
                    <p>Expert in research and detailed analysis</p>
                  </motion.div>
                </div>
              </motion.div>
            )}

            <AnimatePresence>
              {messages.map((message) => (
                <motion.div 
                  key={message.id} 
                  className={`message ${message.type}`}
                  initial={{ opacity: 0, x: message.type === 'user' ? 50 : -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: message.type === 'user' ? 50 : -50 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="message-header">
                    <span className="message-type">
                      {message.type === 'user' ? (
                        <>
                          <FiUser size={14} /> You
                        </>
                      ) : message.type === 'ai' ? (
                        <>
                          <FiCpu size={14} /> AI
                        </>
                      ) : (
                        <>
                          <FiAlertCircle size={14} /> Error
                        </>
                      )}
                    </span>
                    {message.model && (
                      <span className="model-badge">
                        {getModelDisplayName(message.model)}
                      </span>
                    )}
                    <span className="timestamp">{message.timestamp}</span>
                  </div>
                  <div className="message-content">
                    {message.content}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {loading && (
              <div className="message ai loading">
                <div className="message-header">
                  <span className="message-type">🤖 AI</span>
                  <span className="model-badge">
                    {getModelDisplayName(selectedModel)}
                  </span>
                </div>
                <div className="message-content">
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSubmit} className="input-container">
            <div className="input-wrapper">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything"
                rows="1"
                className="message-input"
                disabled={loading}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    if (input.trim() && !loading) handleSubmit(e);
                  }
                }}
                style={{ resize: 'none' }}
              />
              <motion.button 
                type="submit" 
                disabled={loading || !input.trim()} 
                className="send-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {loading ? (
                  <div className="spinner"></div>
                ) : (
                  <FiSend size={20} />
                )}
              </motion.button>
            </div>
            <div className="input-footer">
              <span className="model-indicator">
                Using: {getModelDisplayName(selectedModel)}
              </span>
              <span className="char-count">
                {input.length}/2000
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
