import React from 'react';
import { Users } from 'lucide-react';

function ChatHeader({ isConnected, isSidebarOpen, setIsSidebarOpen }) {
  return (
    <div className="chat-header">
      <div className="header-title-area">
        <div className="header-title-details">
          <span className="header-app-name">Lobby Chatroom</span>
          <div className="header-status">
            <span className={`status-dot ${isConnected ? 'connected' : 'disconnected'}`} />
            <span>{isConnected ? 'Connected' : 'Disconnected'}</span>
          </div>
        </div>
      </div>
      <div className="header-actions">
        <button 
          className="icon-btn" 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          <Users size={20} />
        </button>
      </div>
    </div>
  );
}

export default ChatHeader;
