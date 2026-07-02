import fs from 'fs';
import path from 'path';

const HISTORY_FILE = path.resolve('messages.json');

export class MessageRepository {
  constructor() {
    this.messages = [];
    this.loadHistory();
  }

  loadHistory() {
    try {
      if (fs.existsSync(HISTORY_FILE)) {
        const data = fs.readFileSync(HISTORY_FILE, 'utf8');
        this.messages = JSON.parse(data);
      }
    } catch (e) {
      this.messages = [];
    }
  }

  saveHistory() {
    try {
      fs.writeFileSync(HISTORY_FILE, JSON.stringify(this.messages.slice(-100), null, 2));
    } catch (e) {
    }
  }

  getAll() {
    return this.messages;
  }

  add(message) {
    this.messages.push(message);
    if (this.messages.length > 100) {
      this.messages.shift();
    }
    this.saveHistory();
    return message;
  }
}

export const messageRepository = new MessageRepository();
