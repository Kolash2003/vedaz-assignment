import { userRepository } from '../repositories/userRepository.js';
import { getRandomColor } from '../utils/colors.js';
import { AppError } from '../errors/AppError.js';

export class UserService {
  joinUser(socketId, username) {
    if (!username || typeof username !== 'string' || !username.trim()) {
      throw new AppError('Invalid username', 400);
    }
    const sanitizedUsername = username.trim();
    const user = {
      id: socketId,
      username: sanitizedUsername,
      color: getRandomColor(),
      joinedAt: new Date().toISOString()
    };
    return userRepository.add(socketId, user);
  }

  leaveUser(socketId) {
    return userRepository.remove(socketId);
  }

  getUser(socketId) {
    return userRepository.get(socketId);
  }

  getOnlineUsers() {
    return userRepository.getAll();
  }
}

export const userService = new UserService();
