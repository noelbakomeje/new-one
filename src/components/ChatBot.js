import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, Send, X, Minimize2, Maximize2, Bot, User } from 'lucide-react';

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your AI assistant. I can help you learn more about BAKOMEJE N NOEL's skills, projects, and experience. How can I help you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const predefinedResponses = {
    greeting: [
      "Hello! Welcome to BAKOMEJE N NOEL's portfolio! I'm here to help you explore his skills, projects, and experience.",
      "Hi there! Feel free to ask me about BAKOMEJE's background, technical skills, or any of his projects."
    ],
    skills: [
      "BAKOMEJE N NOEL is a Full Stack Developer with expertise in React, Node.js, JavaScript, TypeScript, MySQL, PostgreSQL, MongoDB, and modern web technologies.",
      "His technical stack includes Frontend (React, Vue, TailwindCSS), Backend (Node.js, Express, Python), Databases (MySQL, PostgreSQL, MongoDB), and Cloud services (AWS)."
    ],
    projects: [
      "BAKOMEJE has worked on various projects including E-Commerce platforms, Task Management apps, Weather dashboards, Blog CMS, and Social Media Analytics tools.",
      "You can explore his projects in the Projects section. Each project includes descriptions, tech stacks, and links to GitHub repositories and live demos."
    ],
    experience: [
      "BAKOMEJE N NOEL has worked as a Senior Full Stack Developer at Tech Innovations Inc. and Full Stack Developer at Digital Solutions Ltd., with experience in microservices, CI/CD, and team leadership.",
      "He holds a Bachelor's degree in Computer Science from University of Technology and is AWS Certified Solutions Architect."
    ],
    contact: [
      "You can contact BAKOMEJE N NOEL via email at noelbakomeje@gmail.com, phone at +250785960208 / +250795159818, or through the contact form.",
      "He's based in KIGALI, RWANDA and is always open to discussing new opportunities and collaborations."
    ],
    default: [
      "I can help you learn about BAKOMEJE's skills, projects, experience, or contact information. What would you like to know?",
      "Feel free to ask about his technical background, view his projects, or get in touch with him directly.",
      "You can explore the portfolio sections using the navigation menu, or ask me specific questions!"
    ]
  };

  const getBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return predefinedResponses.greeting[Math.floor(Math.random() * predefinedResponses.greeting.length)];
    } else if (message.includes('skill') || message.includes('technology') || message.includes('tech')) {
      return predefinedResponses.skills[Math.floor(Math.random() * predefinedResponses.skills.length)];
    } else if (message.includes('project') || message.includes('work') || message.includes('portfolio')) {
      return predefinedResponses.projects[Math.floor(Math.random() * predefinedResponses.projects.length)];
    } else if (message.includes('experience') || message.includes('background') || message.includes('education')) {
      return predefinedResponses.experience[Math.floor(Math.random() * predefinedResponses.experience.length)];
    } else if (message.includes('contact') || message.includes('email') || message.includes('phone') || message.includes('reach')) {
      return predefinedResponses.contact[Math.floor(Math.random() * predefinedResponses.contact.length)];
    } else {
      return predefinedResponses.default[Math.floor(Math.random() * predefinedResponses.default.length)];
    }
  };

  const handleSendMessage = async () => {
    if (inputMessage.trim() === '') return;

    const userMessageObj = {
      id: messages.length + 1,
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages([...messages, userMessageObj]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate bot typing delay
    setTimeout(() => {
      const botResponse = getBotResponse(inputMessage);
      const botMessageObj = {
        id: messages.length + 2,
        text: botResponse,
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessageObj]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <>
      {/* Chat Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-accent-50 to-accent-100 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-all duration-300 z-50 group"
        >
          <MessageCircle size={24} className="group-hover:scale-110 transition-transform duration-300" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className={`fixed bottom-6 right-6 w-80 md:w-96 bg-primary-50 rounded-2xl shadow-2xl border border-primary-300/30 z-50 transition-all duration-300 ${
          isMinimized ? 'h-14' : 'h-[500px]'
        }`}>
          {/* Header */}
          <div className="glass-effect rounded-t-2xl p-4 border-b border-primary-300/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-accent-50 to-accent-100 rounded-full flex items-center justify-center">
                  <Bot size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-accent-50">AI Assistant</h3>
                  <p className="text-xs text-gray-400">Always here to help</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="text-gray-400 hover:text-accent-50 transition-colors duration-200"
                >
                  {isMinimized ? <Maximize2 size={18} /> : <Minimize2 size={18} />}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-accent-50 transition-colors duration-200"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Messages Area */}
          {!isMinimized && (
            <>
              <div className="flex-1 overflow-y-auto p-4 space-y-4 h-[350px]">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
                  >
                    <div className={`flex items-start space-x-2 max-w-[80%] ${
                      message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                    }`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        message.sender === 'user' 
                          ? 'bg-gradient-to-r from-accent-50 to-accent-100' 
                          : 'bg-gradient-to-r from-purple-500 to-purple-600'
                      }`}>
                        {message.sender === 'user' ? (
                          <User size={16} className="text-white" />
                        ) : (
                          <Bot size={16} className="text-white" />
                        )}
                      </div>
                      <div>
                        <div className={`rounded-2xl px-4 py-2 ${
                          message.sender === 'user'
                            ? 'bg-gradient-to-r from-accent-50 to-accent-100 text-white'
                            : 'glass-effect text-gray-200'
                        }`}>
                          <p className="text-sm leading-relaxed">{message.text}</p>
                        </div>
                        <p className="text-xs text-gray-500 mt-1 px-1">
                          {formatTime(message.timestamp)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex justify-start animate-fade-in">
                    <div className="flex items-start space-x-2 max-w-[80%]">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                        <Bot size={16} className="text-white" />
                      </div>
                      <div className="glass-effect rounded-2xl px-4 py-2">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-4 border-t border-primary-300/30">
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your message..."
                    className="flex-1 px-4 py-2 rounded-full bg-primary-100/50 border border-primary-300/30 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent-50 focus:border-transparent transition-all duration-200"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={inputMessage.trim() === '' || isTyping}
                    className="w-10 h-10 rounded-full bg-gradient-to-r from-accent-50 to-accent-100 flex items-center justify-center text-white disabled:opacity-50 disabled:cursor-not-allowed hover:scale-110 transition-all duration-200"
                  >
                    <Send size={18} />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
};

export default ChatBot;
