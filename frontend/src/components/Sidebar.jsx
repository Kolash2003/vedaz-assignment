import React from 'react';
import { LogOut } from 'lucide-react';

function Sidebar({ users, currentUser, getInitials, onLogout, isOpen }) {
  return (
    <div className={`chat-sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <span className="sidebar-title">Online Members</span>
        <span className="user-count-badge">{users.length}</span>
      </div>
      <div className="users-list">
        {users.map((user) => (
          <div 
            key={user.id} 
            className={`user-item ${user.id === currentUser?.id ? 'self' : ''}`}
          >
            <div 
              className="avatar" 
              style={{ backgroundColor: user.color }}
            >
              {getInitials(user.username)}
              <div className="status-indicator" />
            </div>
            <div className="user-info-text">
              <span className="user-name">
                {user.username} {user.id === currentUser?.id && '(You)'}
              </span>
              <span className="user-role-label">Active now</span>
            </div>
          </div>
        ))}
      </div>
      <div className="sidebar-footer">
        {currentUser && (
          <div className="current-user-card">
            <div className="current-user-details">
              <div 
                className="avatar" 
                style={{ backgroundColor: currentUser.color }}
              >
                {getInitials(currentUser.username)}
              </div>
              <div className="user-info-text">
                <span className="user-name">{currentUser.username}</span>
                <span className="user-role-label">Online</span>
              </div>
            </div>
            <button 
              onClick={onLogout} 
              className="logout-button" 
              title="Leave Chat"
            >
              <LogOut size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Sidebar;
