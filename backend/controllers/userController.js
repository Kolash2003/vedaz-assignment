import { userService } from '../services/userService.js';

export class UserController {
  getUsers(req, res, next) {
    try {
      const users = userService.getOnlineUsers();
      res.json(users);
    } catch (err) {
      next(err);
    }
  }
}

export const userController = new UserController();
