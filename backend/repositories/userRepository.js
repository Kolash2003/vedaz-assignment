export class UserRepository {
  constructor() {
    this.users = new Map();
  }

  add(socketId, user) {
    this.users.set(socketId, user);
    return user;
  }

  remove(socketId) {
    const user = this.users.get(socketId);
    this.users.delete(socketId);
    return user;
  }

  get(socketId) {
    return this.users.get(socketId);
  }

  getAll() {
    return Array.from(this.users.values());
  }
}

export const userRepository = new UserRepository();
