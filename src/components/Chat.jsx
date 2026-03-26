import React, { useState, useEffect, useRef } from 'react';
import { useSocket } from '../context/SocketContext';
import { FaComments, FaTimes, FaPaperPlane, FaThumbsUp, FaSmile } from 'react-icons/fa';

function Chat() {
  const { socket } = useSocket();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [botTyping, setBotTyping] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [isMinimized, setIsMinimized] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (socket) {
      // Listen for chat messages
      socket.on('chatMessage', (msg) => {
        setMessages(prev => [...prev, msg]);
        scrollToBottom();
      });

      // Listen for bot messages
      socket.on('botMessage', (msg) => {
        setMessages(prev => [...prev, msg]);
        scrollToBottom();
      });

      // Listen for typing indicators
      socket.on('botTyping', (data) => {
        setBotTyping(data.isTyping);
      });

      // Listen for user typing
      socket.on('userTyping', (data) => {
        // Handle other users typing (for future multi-user support)
      });

      // Listen for suggestions
      socket.on('botSuggestions', (data) => {
        setSuggestions(data.suggestions);
        setTimeout(() => setSuggestions([]), 10000); // Clear suggestions after 10 seconds
      });

      // Listen for system messages
      socket.on('systemMessage', (msg) => {
        setMessages(prev => [...prev, { ...msg, type: 'system' }]);
        scrollToBottom();
      });

      // Listen for errors
      socket.on('errorMessage', (msg) => {
        setMessages(prev => [...prev, { ...msg, type: 'error' }]);
        scrollToBottom();
      });

      // Request chat history on connect
      socket.emit('getChatHistory');
      socket.on('chatHistory', (history) => {
        setMessages(history);
        scrollToBottom();
      });
    }
  }, [socket]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleTyping = (e) => {
    const value = e.target.value;
    setInput(value);
    
    if (socket && value.trim()) {
      socket.emit('userTyping', { isTyping: true, userName: 'User' });
    } else if (socket) {
      socket.emit('userTyping', { isTyping: false, userName: 'User' });
    }
  };

  const sendMessage = () => {
    if (socket && input.trim()) {
      const messageData = {
        text: input.trim(),
        user: 'User',
        timestamp: new Date()
      };
      
      socket.emit('chatMessage', messageData);
      setInput('');
      setSuggestions([]);
      
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setInput(suggestion);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleReaction = (messageId, reaction) => {
    if (socket) {
      socket.emit('messageReaction', { messageId, reaction });
    }
  };

  const endChat = () => {
    if (socket) {
      socket.emit('endChat');
    }
    setIsOpen(false);
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen && inputRef.current) {
      setTimeout(() => inputRef.current.focus(), 300);
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className={`chat-widget ${isOpen ? 'open' : 'closed'} ${isMinimized ? 'minimized' : ''}`}>
      {/* Chat Toggle Button */}
      {!isOpen && (
        <button 
          className="chat-toggle-btn"
          onClick={toggleChat}
          aria-label="Open chat"
        >
          <FaComments size={24} />
          <span className="chat-badge">1</span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="chat-window">
          {/* Chat Header */}
          <div className="chat-header">
            <div className="chat-header-info">
              <div className="chat-status-indicator online"></div>
              <div>
                <h4>LeatherCraft Assistant</h4>
                <p className="chat-status-text">Online - We're here to help!</p>
              </div>
            </div>
            <div className="chat-header-actions">
              <button 
                className="chat-minimize-btn"
                onClick={() => setIsMinimized(!isMinimized)}
                aria-label="Minimize"
              >
                −
              </button>
              <button 
                className="chat-close-btn"
                onClick={() => {
                  endChat();
                  setIsOpen(false);
                }}
                aria-label="Close chat"
              >
                <FaTimes size={16} />
              </button>
            </div>
          </div>

          {/* Chat Body */}
          {!isMinimized && (
            <>
              <div className="chat-body">
                <div className="messages-container">
                  {messages.map((msg, index) => (
                    <div 
                      key={index} 
                      className={`message ${msg.isBot ? 'bot-message' : 'user-message'} ${msg.type || ''}`}
                    >
                      {msg.isWelcome && (
                        <div className="welcome-message">
                          <div className="welcome-icon">�</div>
                          <div className="welcome-text">{msg.text}</div>
                        </div>
                      )}
                      
                      {!msg.isWelcome && !msg.type && (
                        <>
                          <div className="message-avatar">
                            {msg.isBot ? '🤖' : '👤'}
                          </div>
                          <div className="message-content">
                            <div className="message-text">{msg.text}</div>
                            <div className="message-time">
                              {formatTime(msg.timestamp)}
                            </div>
                            {!msg.isBot && (
                              <div className="message-reactions">
                                <button 
                                  onClick={() => handleReaction(msg._id || index, '👍')}
                                  className="reaction-btn"
                                >
                                  <FaThumbsUp size={12} />
                                </button>
                              </div>
                            )}
                          </div>
                        </>
                      )}

                      {msg.type === 'system' && (
                        <div className="system-message">{msg.text}</div>
                      )}

                      {msg.type === 'error' && (
                        <div className="error-message">{msg.text}</div>
                      )}
                    </div>
                  ))}

                  {/* Bot Typing Indicator */}
                  {botTyping && (
                    <div className="message bot-message">
                      <div className="message-avatar">🤖</div>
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

                {/* Suggestions */}
                {suggestions.length > 0 && (
                  <div className="suggestions-container">
                    <div className="suggestions-label">Quick replies:</div>
                    <div className="suggestions-list">
                      {suggestions.map((suggestion, index) => (
                        <button
                          key={index}
                          onClick={() => handleSuggestionClick(suggestion)}
                          className="suggestion-btn"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Input */}
              <div className="chat-input-container">
                <div className="input-wrapper">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={handleTyping}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your message..."
                    className="chat-input"
                    disabled={botTyping}
                  />
                  <button
                    onClick={sendMessage}
                    disabled={!input.trim() || botTyping}
                    className="send-btn"
                    aria-label="Send message"
                  >
                    <FaPaperPlane size={16} />
                  </button>
                </div>
                <div className="input-footer">
                  <span className="input-hint">Press Enter to send, Shift+Enter for new line</span>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default Chat;