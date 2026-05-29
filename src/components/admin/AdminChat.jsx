import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Send, User, Clock, XCircle, MessageCircle, ChevronLeft, ChevronRight, Bell, Volume2, VolumeX } from 'lucide-react';
import chatService from '../../services/chatService';
import toast from 'react-hot-toast';

const AdminChat = () => {
  const [sessions, setSessions] = useState([]);
  const [selectedSession, setSelectedSession] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [agentTyping, setAgentTyping] = useState({});
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [newMessageAlert, setNewMessageAlert] = useState(null);
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);
  const audioRef = useRef(null);

  // Create audio element for notification sound
  useEffect(() => {
    audioRef.current = new Audio('https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3');
  }, []);

  // Fetch all active chat sessions
  useEffect(() => {
    fetchSessions();
    
    // Connect to WebSocket for real-time updates
    chatService.connect('admin', null, null, handleNewSessionMessage);
    
    return () => {
      chatService.disconnect();
    };
  }, []);

  useEffect(() => {
    if (selectedSession) {
      fetchSessionMessages(selectedSession.sessionId);
    }
  }, [selectedSession]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const fetchSessions = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:8080/api/admin/chats', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSessions(response.data);
      if (response.data.length > 0 && !selectedSession) {
        setSelectedSession(response.data[0]);
      }
    } catch (error) {
      console.error('Error fetching sessions:', error);
      toast.error('Failed to load chat sessions');
    } finally {
      setLoading(false);
    }
  };

  const fetchSessionMessages = async (sessionId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`http://localhost:8080/api/admin/chats/${sessionId}/messages`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessages(response.data);
      
      // Update sessions list to reset unread count
      setSessions(prev => prev.map(s => 
        s.sessionId === sessionId ? { ...s, unreadCount: 0 } : s
      ));
    } catch (error) {
      console.error('Error fetching messages:', error);
      toast.error('Failed to load messages');
    }
  };

  const handleNewSessionMessage = (sessionInfo) => {
    // Play sound for new message if sound is enabled
    if (soundEnabled && audioRef.current) {
      audioRef.current.play().catch(e => console.log('Audio play failed:', e));
    }
    
    // Show browser notification
    if (Notification.permission === 'granted') {
      new Notification('New chat message', {
        body: `New message from ${sessionInfo.userName || 'Guest'}`,
        icon: '/vite.svg'
      });
    } else if (Notification.permission !== 'denied') {
      Notification.requestPermission();
    }
    
    // Update sessions list
    setSessions(prev => {
      const existing = prev.find(s => s.sessionId === sessionInfo.sessionId);
      if (existing) {
        return prev.map(s => 
          s.sessionId === sessionInfo.sessionId 
            ? { ...s, lastMessage: sessionInfo.lastMessage, lastMessageAt: sessionInfo.lastMessageAt, unreadCount: s.unreadCount + 1 }
            : s
        );
      } else {
        return [sessionInfo, ...prev];
      }
    });
    
    // Show alert for current selected session
    if (selectedSession && selectedSession.sessionId === sessionInfo.sessionId) {
      setNewMessageAlert(sessionInfo.sessionId);
      setTimeout(() => setNewMessageAlert(null), 3000);
    }
    
    // If this session is currently selected, refresh messages
    if (selectedSession && selectedSession.sessionId === sessionInfo.sessionId) {
      fetchSessionMessages(sessionInfo.sessionId);
    }
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim() || !selectedSession) return;
    
    // Add to UI immediately
    const tempMessage = {
      id: Date.now(),
      message: inputMessage,
      senderType: 'ADMIN',
      userName: 'Support Agent',
      timestamp: new Date().toISOString()
    };
    setMessages(prev => [...prev, tempMessage]);
    
    // Send via WebSocket
    chatService.adminReply(selectedSession.sessionId, inputMessage, 'Support Agent');
    setInputMessage('');
  };

  const handleInputChange = (e) => {
    setInputMessage(e.target.value);
    
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    chatService.adminTyping(selectedSession.sessionId, true);
    
    typingTimeoutRef.current = setTimeout(() => {
      chatService.adminTyping(selectedSession.sessionId, false);
    }, 1000);
  };

  const handleCloseSession = async () => {
    if (!selectedSession) return;
    
    if (window.confirm('Close this chat session?')) {
      try {
        const token = localStorage.getItem('token');
        await axios.post(`http://localhost:8080/api/admin/chats/${selectedSession.sessionId}/close`, {}, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Chat session closed');
        setSessions(prev => prev.filter(s => s.sessionId !== selectedSession.sessionId));
        setSelectedSession(sessions.length > 1 ? sessions[0] : null);
      } catch (error) {
        console.error('Error closing session:', error);
        toast.error('Failed to close session');
      }
    }
  };

  const formatTime = (timestamp) => {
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

  // Request notification permission on mount
  useEffect(() => {
    if (Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="flex h-[calc(100vh-200px)] bg-gray-100 rounded-lg overflow-hidden">
      {/* Sidebar - Chat Sessions */}
      <div className={`${sidebarOpen ? 'w-80' : 'w-16'} bg-white border-r transition-all duration-300 flex flex-col`}>
        <div className="p-4 border-b flex justify-between items-center">
          {sidebarOpen && (
            <div>
              <h2 className="font-semibold">Active Chats ({sessions.length})</h2>
              <p className="text-xs text-gray-500">Click to view conversation</p>
            </div>
          )}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="p-1 hover:bg-gray-100 rounded"
              title={soundEnabled ? 'Disable sound' : 'Enable sound'}
            >
              {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1 hover:bg-gray-100 rounded"
            >
              {sidebarOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
            </button>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {sessions.length === 0 ? (
            <div className="p-4 text-center text-gray-500">
              <MessageCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No active chats</p>
            </div>
          ) : (
            sessions.map((session) => (
              <button
                key={session.sessionId}
                onClick={() => setSelectedSession(session)}
                className={`w-full p-4 text-left hover:bg-gray-50 transition-colors border-b relative ${
                  selectedSession?.sessionId === session.sessionId ? 'bg-primary/5 border-l-4 border-l-primary' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <User size={18} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">
                      {session.userName || 'Guest User'}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {session.userEmail || 'No email'}
                    </p>
                    <p className="text-xs text-gray-400 mt-1 truncate">
                      {session.lastMessage}
                    </p>
                  </div>
                  {session.unreadCount > 0 && (
                    <span className="bg-primary text-white text-xs rounded-full min-w-[20px] h-5 px-1 flex items-center justify-center animate-pulse">
                      {session.unreadCount}
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <Clock size={12} />
                    {formatDate(session.lastMessageAt)}
                  </span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    session.status === 'ACTIVE' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {session.status}
                  </span>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
      
      {/* Chat Area */}
      {selectedSession ? (
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="p-4 border-b bg-white flex justify-between items-center">
            <div>
              <h3 className="font-semibold">{selectedSession.userName || 'Guest User'}</h3>
              <p className="text-xs text-gray-500">{selectedSession.userEmail || 'No email'}</p>
              {newMessageAlert === selectedSession.sessionId && (
                <p className="text-xs text-green-600 animate-pulse mt-1">New message received!</p>
              )}
            </div>
            <button
              onClick={handleCloseSession}
              className="text-red-500 hover:text-red-700 p-1 rounded"
            >
              <XCircle size={20} />
            </button>
          </div>
          
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.senderType === 'ADMIN' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[70%] rounded-lg px-3 py-2 ${
                    msg.senderType === 'ADMIN'
                      ? 'bg-primary text-white'
                      : msg.senderType === 'SYSTEM'
                      ? 'bg-gray-200 text-gray-600 text-center mx-auto'
                      : 'bg-white border text-gray-800'
                  }`}
                >
                  <p className="text-sm">{msg.message}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {msg.senderType === 'ADMIN' ? 'You' : msg.userName || 'Customer'} • {formatTime(msg.timestamp)}
                  </p>
                </div>
              </div>
            ))}
            
            {agentTyping[selectedSession.sessionId] && (
              <div className="flex justify-start">
                <div className="bg-white border rounded-lg px-3 py-2">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
          
          {/* Input */}
          <div className="p-4 border-t bg-white">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={handleInputChange}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Type your reply..."
                className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim()}
                className="bg-primary hover:bg-red-600 text-white p-2 rounded-lg disabled:opacity-50 transition-colors"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <MessageCircle size={48} className="text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Select a chat to start messaging</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminChat;