import React from 'react';
import { MessageSquare } from 'lucide-react';

function MessageList({ messages, currentUser, typers, getInitials, formatTime, messagesEndRef }) {
  return (
    <div className="messages-area">
      {messages.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon-wrapper">
            <MessageSquare size={36} />
          </div>
          <div>
            <h3>No messages yet</h3>
            <p>Be the first one to say hello!</p>
          </div>
        </div>
      ) : (
        messages.map((msg) => {
          if (msg.type === 'join' || msg.type === 'leave') {
            return (
              <div key={msg.id} className="system-message">
                {msg.text}
              </div>
            );
          }

          const isOutgoing = msg.sender.id === currentUser?.id;
          return (
            <div 
              key={msg.id} 
              className={`message-wrapper ${isOutgoing ? 'outgoing' : 'incoming'}`}
            >
              {!isOutgoing && (
                <div 
                  className="avatar" 
                  style={{ backgroundColor: msg.sender.color, width: 32, height: 32, fontSize: 12 }}
                >
                  {getInitials(msg.sender.username)}
                </div>
              )}
              <div className="message-content-container">
                {!isOutgoing && (
                  <span className="message-sender-name">{msg.sender.username}</span>
                )}
                <div className="message-bubble">
                  <div>{msg.text}</div>
                  <div className="message-timestamp">
                    {formatTime(msg.timestamp)}
                  </div>
                </div>
              </div>
            </div>
          );
        })
      )}

      {typers.length > 0 && (
        <div className="message-wrapper incoming">
          <div 
            className="avatar" 
            style={{ backgroundColor: typers[0].color, width: 32, height: 32, fontSize: 12 }}
          >
            {getInitials(typers[0].username)}
          </div>
          <div className="message-content-container">
            <span className="message-sender-name">{typers[0].username}</span>
            <div className="message-bubble">
              <div className="typing-dots">
                <span className="typing-dot" />
                <span className="typing-dot" />
                <span className="typing-dot" />
              </div>
            </div>
          </div>
        </div>
      )}
      <div ref={messagesEndRef} />
    </div>
  );
}

export default MessageList;
