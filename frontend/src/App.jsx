import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import LoginCard from './components/LoginCard';
import Sidebar from './components/Sidebar';
import ChatHeader from './components/ChatHeader';
import MessageList from './components/MessageList';
import MessageInput from './components/MessageInput';
import './App.css';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';
const socket = io(SOCKET_URL, { autoConnect: false });

function App() {
  const [username, setUsername] = useState('');
  const [isJoined, setIsJoined] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [typers, setTypers] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);
  const isTypingRef = useRef(false);

  const getInitials = (name) => {
    if (!name) return '?';
    return name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  };

  const formatTime = (isoString) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch (e) {
      return '';
    }
  };

  useEffect(() => {
    const handleConnect = () => setIsConnected(true);
    const handleDisconnect = () => {
      setIsConnected(false);
      setIsJoined(false);
      setCurrentUser(null);
    };

    socket.on('connect', handleConnect);
    socket.on('disconnect', handleDisconnect);

    return () => {
      socket.off('connect', handleConnect);
      socket.off('disconnect', handleDisconnect);
    };
  }, []);

  useEffect(() => {
    if (!isJoined) return;

    const handleInit = (data) => {
      setCurrentUser(data.currentUser);
      setMessages(data.history);
    };

    const handleUserList = (userList) => {
      setUsers(userList);
    };

    const handleMessage = (msg) => {
      setMessages((prev) => [...prev, msg]);
    };

    const handleSystemMessage = (sysMsg) => {
      setMessages((prev) => [...prev, sysMsg]);
    };

    const handleTyping = (user) => {
      setTypers((prev) => {
        if (prev.some(t => t.id === user.id)) return prev;
        return [...prev, user];
      });
    };

    const handleStopTyping = (user) => {
      setTypers((prev) => prev.filter(t => t.id !== user.id));
    };

    socket.on('init', handleInit);
    socket.on('user-list', handleUserList);
    socket.on('message', handleMessage);
    socket.on('system-message', handleSystemMessage);
    socket.on('typing', handleTyping);
    socket.on('stop-typing', handleStopTyping);

    return () => {
      socket.off('init', handleInit);
      socket.off('user-list', handleUserList);
      socket.off('message', handleMessage);
      socket.off('system-message', handleSystemMessage);
      socket.off('typing', handleTyping);
      socket.off('stop-typing', handleStopTyping);
    };
  }, [isJoined]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typers]);

  const handleJoin = (e) => {
    e.preventDefault();
    if (!username.trim()) return;

    socket.connect();
    socket.emit('join', { username: username.trim() });
    setIsJoined(true);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    socket.emit('message', { text: inputText.trim() });
    setInputText('');

    if (isTypingRef.current) {
      isTypingRef.current = false;
      socket.emit('stop-typing');
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    }
  };

  const handleInputChange = (e) => {
    setInputText(e.target.value);

    if (!isTypingRef.current) {
      isTypingRef.current = true;
      socket.emit('typing');
    }

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      isTypingRef.current = false;
      socket.emit('stop-typing');
    }, 2000);
  };

  const handleLogout = () => {
    socket.disconnect();
  };

  if (!isJoined) {
    return (
      <LoginCard 
        username={username} 
        setUsername={setUsername} 
        onJoin={handleJoin} 
      />
    );
  }

  return (
    <div className="app-container">
      {isSidebarOpen && (
        <div 
          className="sidebar-backdrop" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <Sidebar 
        users={users} 
        currentUser={currentUser} 
        getInitials={getInitials} 
        onLogout={handleLogout} 
        isOpen={isSidebarOpen} 
      />

      <div className="chat-main">
        <ChatHeader 
          isConnected={isConnected} 
          isSidebarOpen={isSidebarOpen} 
          setIsSidebarOpen={setIsSidebarOpen} 
        />

        <MessageList 
          messages={messages} 
          currentUser={currentUser} 
          typers={typers} 
          getInitials={getInitials} 
          formatTime={formatTime} 
          messagesEndRef={messagesEndRef} 
        />

        <div className="typing-indicator-container">
          {typers.length > 1 && (
            <div className="typing-indicator-text">
              <span>Several people are typing</span>
              <div className="typing-dots">
                <span className="typing-dot" />
                <span className="typing-dot" />
                <span className="typing-dot" />
              </div>
            </div>
          )}
          {typers.length === 1 && (
            <div className="typing-indicator-text">
              <span>{typers[0].username} is typing</span>
              <div className="typing-dots">
                <span className="typing-dot" />
                <span className="typing-dot" />
                <span className="typing-dot" />
              </div>
            </div>
          )}
        </div>

        <MessageInput 
          inputText={inputText} 
          onInputChange={handleInputChange} 
          onSubmit={handleSendMessage} 
        />
      </div>
    </div>
  );
}

export default App;
