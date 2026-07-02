import React from 'react';
import { Send } from 'lucide-react';

function MessageInput({ inputText, onInputChange, onSubmit }) {
  return (
    <div className="input-container">
      <form onSubmit={onSubmit} className="input-form">
        <div className="chat-input-wrapper">
          <input
            type="text"
            className="chat-input"
            placeholder="Type a message..."
            value={inputText}
            onChange={onInputChange}
            required
          />
        </div>
        <button 
          type="submit" 
          className="send-btn" 
          disabled={!inputText.trim()}
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}

export default MessageInput;
