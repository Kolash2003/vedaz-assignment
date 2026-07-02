import React from 'react';
import { MessageSquare, Sparkles } from 'lucide-react';

function LoginCard({ username, setUsername, onJoin }) {
  return (
    <div className="login-screen">
      <div className="login-card">
        <div className="brand-header">
          <div className="logo-glow">
            <MessageSquare size={32} />
          </div>
          <h1 className="brand-name">Vedaz Chat</h1>
          <p className="brand-desc">Real-time collaborative chat environment</p>
        </div>
        <form onSubmit={onJoin} className="login-form">
          <div className="input-group">
            <label className="input-label">Username</label>
            <input
              type="text"
              className="styled-input"
              placeholder="Enter your username..."
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              maxLength={20}
              required
              autoFocus
            />
          </div>
          <button type="submit" className="styled-button">
            <Sparkles size={18} />
            Join Chatroom
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginCard;
