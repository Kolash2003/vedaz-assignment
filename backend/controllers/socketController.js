import { userService } from '../services/userService.js';
import { messageService } from '../services/messageService.js';

export const handleSocketConnection = (io, socket) => {
  socket.on('join', (userData) => {
    try {
      const user = userService.joinUser(socket.id, userData.username);
      
      socket.emit('init', {
        currentUser: user,
        history: messageService.getHistory()
      });

      io.emit('user-list', userService.getOnlineUsers());
      io.emit('system-message', {
        id: `sys-${Date.now()}`,
        text: `${user.username} joined the chat`,
        timestamp: new Date().toISOString(),
        type: 'join'
      });
    } catch (err) {
      socket.emit('error', { message: err.message });
    }
  });

  socket.on('message', (messageData) => {
    try {
      const user = userService.getUser(socket.id);
      if (!user) return;

      const newMessage = messageService.createMessage(user, messageData.text);
      io.emit('message', newMessage);
    } catch (err) {
      socket.emit('error', { message: err.message });
    }
  });

  socket.on('typing', () => {
    const user = userService.getUser(socket.id);
    if (user) {
      socket.broadcast.emit('typing', user);
    }
  });

  socket.on('stop-typing', () => {
    const user = userService.getUser(socket.id);
    if (user) {
      socket.broadcast.emit('stop-typing', user);
    }
  });

  socket.on('disconnect', () => {
    const user = userService.leaveUser(socket.id);
    if (user) {
      io.emit('user-list', userService.getOnlineUsers());
      io.emit('system-message', {
        id: `sys-${Date.now()}`,
        text: `${user.username} left the chat`,
        timestamp: new Date().toISOString(),
        type: 'leave'
      });
    }
  });
};
