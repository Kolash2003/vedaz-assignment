import { messageService } from '../services/messageService.js';

export class MessageController {
  getHistory(req, res, next) {
    try {
      const history = messageService.getHistory();
      res.json(history);
    } catch (err) {
      next(err);
    }
  }
}

export const messageController = new MessageController();
