import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { Send, X, Minimize2, MessageCircle, ChevronDown } from 'lucide-react';
import axios from 'axios';
import chatService from '../services/chatService';

const CustomerChatWidget = () => {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [sessionId, setSessionId] = useState(null);
  const [agentTyping, setAgentTyping] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);
  const [lastMessageId, setLastMessageId] = useState(null);
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);
  const chatContainerRef = useRef(null);
  const audioRef = useRef(null);

  // Create audio element for notification sound
  useEffect(() => {
    audioRef.current = new Audio('https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3');
  }, []);

  // Load existing session
  useEffect(() => {
    const initializeChat = async () => {
      setIsLoading(true);
      try {
        let existingSessionId = null;
        const savedSessionId = localStorage.getItem('chat_session_id');
        
        if (user?.email) {
          try {
            const checkResponse = await axios.get(`http://localhost:8080/api/chat/user-session?email=${user.email}`);
            if (checkResponse.data.sessionId) {
              existingSessionId = checkResponse.data.sessionId;
            }
          } catch (error) {
            console.log('No existing session found for user');
          }
        } else if (savedSessionId) {
          existingSessionId = savedSessionId;
        }
        
        if (existingSessionId) {
          setSessionId(existingSessionId);
          localStorage.setItem('chat_session_id', existingSessionId);
          
          const historyResponse = await axios.get(`http://localhost:8080/api/chat/history/${existingSessionId}`);
          setMessages(historyResponse.data);
          
          // Calculate unread messages (admin messages that came after last user view)
          const lastViewTime = localStorage.getItem(`last_chat_view_${existingSessionId}`);
          let unread = 0;
          
          if (lastViewTime) {
            unread = historyResponse.data.filter(msg => 
              msg.senderType === 'ADMIN' && new Date(msg.timestamp) > new Date(lastViewTime)
            ).length;
          } else {
            // First time, count all admin messages as unread
            unread = historyResponse.data.filter(msg => msg.senderType === 'ADMIN').length;
          }
          
          setUnreadCount(unread);
          
          chatService.connect(
            existingSessionId,
            handleNewMessage,
            handleTypingIndicator,
            null
          );
        } else {
          const sessionData = {
            userId: user?.id || null,
            name: user?.name || 'Guest User',
            email: user?.email || `guest_${Date.now()}@temp.com`
          };
          
          const response = await axios.post('http://localhost:8080/api/chat/session', sessionData);
          const newSessionId = response.data.sessionId;
          setSessionId(newSessionId);
          localStorage.setItem('chat_session_id', newSessionId);
          
          const historyResponse = await axios.get(`http://localhost:8080/api/chat/history/${newSessionId}`);
          setMessages(historyResponse.data);
          setUnreadCount(0);
          
          chatService.connect(
            newSessionId,
            handleNewMessage,
            handleTypingIndicator,
            null
          );
        }
      } catch (error) {
        console.error('Failed to initialize chat:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    initializeChat();
    
    return () => {
      chatService.disconnect();
    };
  }, [user]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (isOpen && !isMinimized) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isMinimized]);

  // Mark messages as read when chat is opened
  useEffect(() => {
    if (isOpen && !isMinimized && unreadCount > 0) {
      // Mark all messages as read
      setUnreadCount(0);
      // Save the current time as last view time
      if (sessionId) {
        localStorage.setItem(`last_chat_view_${sessionId}`, new Date().toISOString());
      }
    }
  }, [isOpen, isMinimized, sessionId]);

  const handleNewMessage = (message) => {
    setMessages(prev => [...prev, message]);
    
    // Only increment unread count for admin messages when chat is NOT open
    if (message.senderType === 'ADMIN') {
      // Check if chat is open and focused
      const isChatOpen = isOpen && !isMinimized;
      
      if (!isChatOpen) {
        // Increment unread count
        setUnreadCount(prev => prev + 1);
        
        // Play notification sound
        if (audioRef.current) {
          audioRef.current.play().catch(e => console.log('Audio play failed:', e));
        }
        
        // Show browser notification if permitted
        if (Notification.permission === 'granted') {
          new Notification('New message from Support', {
            body: message.message.length > 50 ? message.message.substring(0, 50) + '...' : message.message,
            icon: '/vite.svg'
          });
        } else if (Notification.permission !== 'denied') {
          Notification.requestPermission();
        }
      }
    }
  };

  const handleTypingIndicator = (data) => {
    setAgentTyping(data.typing);
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;
    
    const messageText = inputMessage;
    setInputMessage('');
    
    chatService.sendMessage(messageText, user?.name || 'Guest User', user?.email);
  };

  const handleInputChange = (e) => {
    setInputMessage(e.target.value);
    
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    chatService.sendTypingIndicator(true);
    
    typingTimeoutRef.current = setTimeout(() => {
      chatService.sendTypingIndicator(false);
    }, 1000);
  };

  const handleOpenChat = () => {
    setIsOpen(true);
    setIsMinimized(false);
  };

  const handleMinimize = () => {
    setIsMinimized(true);
  };

  const handleClose = () => {
    setIsOpen(false);
    setIsMinimized(false);
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return '';
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const today = new Date();
    if (date.toDateString() === today.toDateString()) {
      return formatTime(timestamp);
    }
    return date.toLocaleDateString();
  };

  if (isLoading) {
    return null;
  }

  // Chat button (closed state) - Show badge only when there are unread messages
  if (!isOpen) {
    return (
      <button
        onClick={handleOpenChat}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 bg-primary hover:bg-red-600 text-white p-3 sm:p-4 rounded-full shadow-lg transition-all duration-300 z-50 group"
      >
        <div className="relative">
          <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 group-hover:scale-110 transition-transform" />
          {unreadCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full min-w-[20px] h-5 px-1.5 flex items-center justify-center animate-pulse shadow-lg">
              {unreadCount > 99 ? '99+' : unreadCount}
            </span>
          )}
        </div>
      </button>
    );
  }

  // Minimized state - Show badge only when there are unread messages
  if (isMinimized) {
    return (
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 z-50">
        <button
          onClick={() => setIsMinimized(false)}
          className="bg-primary hover:bg-red-600 text-white px-4 py-3 rounded-xl shadow-lg flex items-center gap-2 transition-all duration-300"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="text-sm font-medium">Chat with us</span>
          {unreadCount > 0 && (
            <span className="bg-red-500 text-white text-xs font-bold rounded-full min-w-[20px] h-5 px-1.5 flex items-center justify-center ml-2">
              {unreadCount}
            </span>
          )}
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>
    );
  }

  // Open chat window
  return (
    <div className="fixed bottom-0 right-0 sm:bottom-4 sm:right-4 z-50 w-full sm:w-96 md:w-[400px] h-[100dvh] sm:h-[600px] bg-white shadow-xl sm:rounded-xl flex flex-col overflow-hidden animate-slideUp border-t sm:border">
      
      {/* Header */}
      <div className="bg-primary text-white p-4 flex justify-between items-center">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <MessageCircle className="w-5 h-5" />
            <h3 className="font-semibold text-base sm:text-lg">Customer Support</h3>
          </div>
          <p className="text-xs opacity-90 mt-1">
            {agentTyping ? 'Agent is typing...' : 'We usually reply within minutes'}
          </p>
        </div>
        <div className="flex gap-2">
          {unreadCount > 0 && (
            <span className="bg-yellow-400 text-pink-600 text-xs font-bold rounded-full px-2 py-0.5">
              {unreadCount} new
            </span>
          )}
          <button
            onClick={handleMinimize}
            className="hover:bg-white/20 p-1.5 rounded-lg transition-colors"
          >
            <Minimize2 className="w-4 h-4" />
          </button>
          <button
            onClick={handleClose}
            className="hover:bg-white/20 p-1.5 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      {/* Messages Area */}
      <div 
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50"
        style={{ 
          height: 'calc(100% - 120px)',
          overscrollBehavior: 'contain'
        }}
      >
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
            <MessageCircle className="w-12 h-12 mb-3 opacity-50" />
            <p className="text-sm">No messages yet</p>
            <p className="text-xs mt-1">Start a conversation with us!</p>
          </div>
        ) : (
          <>
            {messages.map((msg, idx) => {
              // Check if this is an unread admin message
              const isUnread = msg.senderType === 'ADMIN' && 
                (!localStorage.getItem(`last_chat_view_${sessionId}`) || 
                 new Date(msg.timestamp) > new Date(localStorage.getItem(`last_chat_view_${sessionId}`)));
              
              return (
                <div
                  key={msg.id || idx}
                  className={`flex ${msg.senderType === 'USER' ? 'justify-end' : 'justify-start'} animate-fadeIn`}
                >
                  <div
                    className={`max-w-[85%] sm:max-w-[80%] rounded-lg px-3 py-2 ${
                      msg.senderType === 'USER'
                        ? 'bg-primary text-white rounded-br-none'
                        : msg.senderType === 'SYSTEM'
                        ? 'bg-gray-200 text-gray-600 text-xs text-center mx-auto w-full'
                        : isUnread
                        ? 'bg-blue-100 border border-blue-300 text-gray-800 rounded-bl-none'
                        : 'bg-white border text-gray-800 rounded-bl-none'
                    }`}
                  >
                    <p className="text-sm break-words">{msg.message}</p>
                    <p className={`text-xs mt-1 ${
                      msg.senderType === 'USER' ? 'text-white/70' : 'text-gray-400'
                    }`}>
                      {msg.senderType === 'ADMIN' ? 'Support Agent' : 'You'} • {formatDate(msg.timestamp)}
                    </p>
                  </div>
                </div>
              );
            })}
            
            {/* Agent typing indicator */}
            {agentTyping && (
              <div className="flex justify-start animate-fadeIn">
                <div className="bg-white border rounded-lg px-3 py-2 rounded-bl-none">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
        
        <div ref={messagesEndRef} />
      </div>
      
      {/* Input Area */}
      <div className="p-3 sm:p-4 border-t bg-white">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputMessage}
            onChange={handleInputChange}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Type your message..."
            className="flex-1 px-3 py-2 sm:px-4 sm:py-2.5 text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all"
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputMessage.trim()}
            className="bg-primary hover:bg-red-600 text-white p-2 sm:p-2.5 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        <p className="text-xs text-gray-400 text-center mt-2 hidden sm:block">
          Our support team is here to help 24/7
        </p>
      </div>
    </div>
  );
};

export default CustomerChatWidget;