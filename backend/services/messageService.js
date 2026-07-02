import { messageRepository } from '../repositories/messageRepository.js';
import { AppError } from '../errors/AppError.js';

export class MessageService {
  createMessage(sender, text) {
    if (!text || typeof text !== 'string' || !text.trim()) {
      throw new AppError('Message content cannot be empty', 400);
    }
    const newMessage = {
      id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      text: text.trim(),
      sender,
      timestamp: new Date().toISOString()
    };
    return messageRepository.add(newMessage);
  }

  getHistory() {
    return messageRepository.getAll();
  }
}

export const messageService = new MessageService();
